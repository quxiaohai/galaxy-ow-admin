<template>
    <div class="card-info template-box">
        <form-box ref="formBox" class="_small" :form="form" :rules="rules">
            <div class="scroll-view" ref="scrollView" :style="boxStyle">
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
                        <a-form-model-item :label="`Desktop${fileTypeText}`" ref="desktopImg" prop="desktopImg">
                            <image-upload
                                :type="fileType"
                                ref="desktopUpload"
                                @upload="handleUpload($event, 'desktopImg')"
                                :src="form.desktopImg"
                                :option="fileOption"
                            >
                                <div class="upload-num" slot="text" slot-scope="data">
                                    {{ fileTypeText }}({{ data.file.num }}/1)
                                </div>
                            </image-upload>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1">
                        <a-form-model-item :label="`Mobile${fileTypeText}`" ref="mobileImg" prop="mobileImg">
                            <image-upload
                                :type="fileType"
                                ref="mobileUpload"
                                @upload="handleUpload($event, 'mobileImg')"
                                :src="form.mobileImg"
                                :option="fileOption"
                            >
                                <div class="upload-num" slot="text" slot-scope="data">
                                    {{ fileTypeText }}({{ data.file.num }}/1)
                                </div>
                            </image-upload>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1">
                        <a-form-model-item label="标题" prop="title">
                            <a-textarea allow-clear v-model="form.title" placeholder="请输入标题"></a-textarea>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1">
                        <a-form-model-item label="描述" prop="text">
                            <a-textarea allow-clear v-model="form.text" placeholder="请输入描述"></a-textarea>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1">
                        <a-form-model-item label="按钮文案" prop="buttonText">
                            <a-input allow-clear v-model="form.buttonText" placeholder="请输入按钮文案"></a-input>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1">
                        <a-form-model-item label="按钮URL" prop="buttonUrl">
                            <a-input allow-clear v-model="form.buttonUrl" placeholder="请输入按钮URL"></a-input>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1">
                        <a-form-model-item label="图片跳转链接" prop="imageUrl">
                            <a-input allow-clear v-model="form.imageUrl" placeholder="请输入图片跳转链接"></a-input>
                        </a-form-model-item>
                    </div>
                </div>
            </div>
        </form-box>
    </div>
</template>

<script>
import formMixin from 'common/mixins/form';
import imageUpload from 'common/components/image-upload';
import reflectMap from 'common/util/reflect-map';
import { bind, unbind } from 'lib/comp/bus';
import clone from 'lib/json/clone';
import dataComparison from 'common/util/data-comparison';
import { cardSlideInfo } from '../../../_components/form-data';

export default {
    name: 'card-block',
    mixins: [formMixin],
    inject: ['pageConfig'],
    props: {
        fileType: {
            type: String,
            default: 'img'
        }
    },
    components: {
        imageUpload
    },
    data() {
        return {
            form: {
                ...cardSlideInfo
            },
            rules: {
                blockName: [{ required: true, message: '请输入名称' }],
                desktopImg: [{ required: true, message: '请上传图片' }],
                mobileImg: [{ required: true, message: '请上传图片' }]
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
                imgSize: 7,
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
                this.current.id === oldBlockId &&
                this.current.status === 'change' &&
                !this.current.change &&
                this._cache_data
            ) {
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
                this.$el.querySelectorAll('.ant-form-item-with-help')?.forEach((item) => {
                    item.classList.remove('ant-form-item-with-help');
                });

                this.$el.querySelectorAll('.has-error')?.forEach((item) => {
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
        handleUpload(opt, field) {
            this.form[field] = opt.fileList[0]?.url || '';
            this.$nextTick(() => {
                this.$refs[field].onFieldChange();
            });
        },
        // 显示
        async initData(info) {
            this.isInit = true;
            if (info && info.id !== this.form.id) {
                const obj = reflectMap(clone(cardSlideInfo), info);
                obj.desktopUrl = info.desktopImg;
                obj.mobileUrl = info.mobileImg;
                this.$refs.desktopUpload?.$refs.upload?.clearFile();
                this.$refs.mobileUpload?.$refs.upload?.clearFile();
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
</style>
