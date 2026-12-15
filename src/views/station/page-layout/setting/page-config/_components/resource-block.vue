<template>
    <div class="m-resource-info template-box">
        <form-box
            ref="formBox"
            class="_small"
            :form="form"
            :rules="rules">
            <div class="scroll-view"
                 ref="scrollView"
                 :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="名称" prop="blockName">
                        <a-input
                            allow-clear
                            v-model="form.blockName"
                            placeholder="最多30个字"
                            :max-length="30"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <div class="content-box">
                    <div class="_cols1">
                        <a-form-model-item
                            :label="fileTypeText"
                            ref="imageUrl"
                            prop="imageUrl">
                            <image-upload
                                :type="fileType"
                                ref="upload"
                                @upload="handleUpload($event)"
                                :src="form.url"
                                :option="fileOption">
                                <div class="upload-num" slot="text" slot-scope="data">
                                    {{ fileTypeText }}({{ data.file.num }}/1)
                                </div>
                            </image-upload>
                        </a-form-model-item>
                    </div>
                    <page-link :current="form" @change="Object.assign(form, $event)"/>
                    <show-time :current="form" @change="Object.assign(form, $event)"/>
                </div>
            </div>
        </form-box>
    </div>
</template>

<script>
import formMixin from 'common/mixins/form';
import imageUpload from 'common/components/image-upload';
import selectProduct from 'common/components/select-product-sku';
import productShow from './product-show';
import reflectMap from 'common/util/reflect-map';
import { bind, unbind } from 'lib/comp/bus';
import clone from 'lib/json/clone';
import dataComparison from 'common/util/data-comparison';
import { resourceData, pageLinkRule, showTimeRule } from './form-data';
import pageLink from './page-link';
import showTime from './show-time';

export default {
    name: 'resource-block',
    mixins: [formMixin],
    inject: ['pageConfig'],
    props: {
        remark: String,
        fileType: {
            type: String,
            default: 'both'
        }
    },
    components: {
        imageUpload,
        selectProduct,
        productShow,
        pageLink,
        showTime
    },
    data() {
        return {
            form: {
                ...resourceData
            },
            rules: {
                blockName: [
                    { required: true, message: '请输入名称' }
                ],
                imageUrl: [{ required: true, message: '请上传图片' }],
                iconText: [{ required: true, message: '请输入图标文案' }],
                ...pageLinkRule.call(this),
                ...showTimeRule.call(this)
            },
            isInit: false
        };
    },
    mounted() {
        this.initData(this.current);
        bind('PAGE.CONFIG.SAVE', this.handleSubmit);
        bind('CHANGE.MENU.BEFORE', this.handleComparison);
        bind('CHANGE.MODULE.BEFORE', this.handleComparison);
    },
    beforeDestroy() {
        unbind('PAGE.CONFIG.SAVE', this.handleSubmit);
        unbind('CHANGE.MENU.BEFORE', this.handleComparison);
        unbind('CHANGE.MODULE.BEFORE', this.handleComparison);
    },
    watch: {
        form: {
            deep: true,
            handler() {
                !this.isInit && this.asyncData();
            }
        }
    },
    computed: {
        fileTypeText() {
            if (this.fileType === 'img') {
                return '图片';
            } else if (this.fileType === 'video') {
                return '视频';
            }
            return '图片/视频';
        },
        fileOption() {
            return {
                imgSize: 5,
                videoSize: 20,
                poster: true
            };
        },
        boxStyle() {
            const height = this.$store.state.screenHeight;
            return {
                height: height - 200 + 'px'
            };
        },
        current() {
            return this.$store.getters.getPageConfigBlockSelect || {};
        },
        selected() {
            return this.$store.state.pageConfig.selected;
        }
    },
    methods: {
        onChangeBlock({ id, blockId }) {
            if (this.selected === id) {
                this.initData(this.current);
            }
        },
        // 初始化数据变更
        initChange() {
            if (this.current.status === 'change' && !this.current.change) {
                this._cache_data = clone(this.form);
            }
        },
        handleComparison({ oldBlockId }) {
            if (
                this.current.id === oldBlockId
                && this.current.status === 'change'
                && !this.current.change
                && this._cache_data) {
                this.current.change = !dataComparison(this.form, this._cache_data);
            }

            if (this.$refs.scrollView) {
                this.$refs.scrollView.scrollTop = 0;
            }
            this.formVerify(this.current);
        },
        /**********
         * 验证是否通过
         */
        async formVerify(data) {
            if (!data.change) {
                return false;
            }

            const res = await this.$refs.formBox.validate();
            if (res) {
                data.__verify__ = true;
            } else {
                data.__verify__ = false;
                this.$el.querySelectorAll('.ant-form-item-with-help')?.forEach(item => {
                    item.classList.remove('ant-form-item-with-help');
                });

                this.$el.querySelectorAll('.has-error')?.forEach(item => {
                    item.classList.remove('has-error');
                    item.querySelector('.ant-form-explain').style.display = 'none';
                });
            }
        },
        // 同步数据
        asyncData() {
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                Object.assign(this.current, this.form);
            }, 200);
        },
        /********
         * 上传回调
         */
        handleUpload(opt) {
            this.form.imageUrl = opt.fileList[0]?.url || '';
            this.$nextTick(() => {
                this.$refs.imageUrl.onFieldChange();
            });
        },
        // 显示
        async initData(info) {
            this.isInit = true;
            if (info && info.id !== this.form.id) {
                const obj = reflectMap(clone(resourceData), info);
                obj.url = info.imageUrl;
                this.$refs.upload?.$refs.upload?.clearFile();
                this.form = obj;
            }
            this.initChange();
            this.$nextTick(() => {
                this.$refs.formBox?.clearValidate();
            });

            setTimeout(() => {
                this.isInit = false;
            }, 500);
        },
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit({ onSubmit }) {
            const res = await this.$refs.formBox.validate();

            if (res) {
                onSubmit({
                    data: clone(this.form),
                    id: this.selected,
                    type: 1,
                    done: () => {
                        this.initChange();
                    }
                });
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static.scss';

.m-resource-info {
    background-color: $c1;
    flex: 1;
    position: relative;

    .btn {
        margin-bottom: 12px;
    }

    .order-no {
        font-weight: bold;
        font-size: 14px;
        position: absolute;
        right: 12px;
        top: 8px;
    }

    .image-box {
        width: 100%;
        height: 40px;
        overflow: hidden;

        .img {
            height: 100%;
            cursor: pointer;
        }
    }

    .title {
        height: 48px;

        .desc {
            font-size: $fs14;
            color: $gray-light;
        }
    }

    .content-box {
        margin-bottom: 20px;
        position: relative;
        border: 1px solid $white-light;
        border-radius: 5px;
        padding: 12px;
    }
}
</style>
