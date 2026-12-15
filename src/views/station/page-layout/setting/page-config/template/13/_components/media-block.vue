<template>
    <div class="m-faqs-block template-box">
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
                <div class="_cols1">
                    <div class="_cols1">
                        <a-form-model-item label="图标" ref="icon" prop="icon">
                            <image-upload
                                type="img"
                                ref="upload"
                                @upload="handleUpload($event, 'icon')"
                                :src="mediaIcon"
                                :option="fileOption"
                            >
                                <div class="upload-num" slot="text" slot-scope="data">图标({{ data.file.num }}/1)</div>
                            </image-upload>
                        </a-form-model-item>
                    </div>
                </div>
            </div>
        </form-box>
    </div>
</template>

<script>
import { bind, unbind } from 'lib/comp/bus';
import clone from 'lib/json/clone';
import dataComparison from 'common/util/data-comparison';
import formMixin from 'common/mixins/form';
import ImageUpload from 'common/components/image-upload/index.vue';

export default {
    name: 'faqs-block',
    components: { ImageUpload },
    mixins: [formMixin],
    data() {
        return {
            mediaIcon: '',
            rules: {
                blockName: [{ required: true, message: '请输入名称' }],
                icon: [{ required: true, message: '请上传图标' }]
            }
        };
    },
    mounted() {
        this.initData(this.form);
        bind('PAGE.CONFIG.SAVE', this.handleSubmit);
        bind('CHANGE.MENU.BEFORE', this.handleComparison);
        bind('CHANGE.MODULE.BEFORE', this.handleComparison);
    },
    beforeDestroy() {
        unbind('PAGE.CONFIG.SAVE', this.handleSubmit);
        unbind('CHANGE.MENU.BEFORE', this.handleComparison);
        unbind('CHANGE.MODULE.BEFORE', this.handleComparison);
    },
    computed: {
        boxStyle() {
            const height = this.$store.state.screenHeight;
            return {
                height: height - 200 + 'px'
            };
        },
        form() {
            return this.$store.getters.getPageConfigBlockSelect || {};
        },
        selected() {
            return this.$store.state.pageConfig.selected;
        },
        fileOption() {
            return {
                imgSize: 7,
                videoSize: 20,
                poster: true
            };
        }
    },
    methods: {
        onChangeBlock({ id, blockId }) {
            if (this.selected === id) {
                this.initData(this.form);
            }
        },
        // 初始化数据变更
        initChange() {
            this.mediaIcon = this.form.icon;
            this.$refs.upload?.$refs.upload?.clearFile();
            if (this.form.status === 'change' && !this.form.change) {
                this._cache_data = clone(this.form);
            }
        },
        handleComparison({ oldBlockId }) {
            if (this.form.id === oldBlockId && this.form.status === 'change' && !this.form.change && this._cache_data) {
                this.form.change = !dataComparison(this.form, this._cache_data);
            }

            if (this.$refs.scrollView) {
                this.$refs.scrollView.scrollTop = 0;
            }
            this.formVerify(this.form);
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
            this.initChange();
            this.$nextTick(() => {
                this.$refs.formBox?.clearValidate();
            });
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

.m-coupon-block {
    .title {
        height: 48px;

        .name {
            font-size: $fs14;
            color: $gray-dark;
            font-weight: bold;
        }

        .btn-plus {
            color: $blue;
            font-size: 14px;
            cursor: pointer;
            line-height: 32px;
            padding-left: 14px;

            .anticon {
                margin-right: 8px;
            }

            &:hover {
                text-decoration: underline;
            }
        }
    }

    .hide-required-mark {
        ::v-deep {
            .ant-form-item-label {
                line-height: 0;
            }

            .ant-form-item-required {
                &:before {
                    display: none;
                }
            }
        }
    }

    .content-box {
        margin-bottom: 20px;
        position: relative;
        border: 1px solid $white-light;
        border-radius: 5px;
        padding: 12px;

        ::v-deep .ant-form-item .ant-form-item-label {
            width: 100px !important;
        }

        .text-item {
            height: 36px;
            font-size: $fs14;

            .name {
                color: $gray-dark;
                width: 100px;
                box-sizing: border-box;
            }

            .text {
                color: $gray-light;
            }
        }
    }
}
</style>
