<template>
    <div class="template-16-box template-box">
        <form-box v-if="form" ref="formBox" class="_small" :form="form" :rules="rules">
            <div class="scroll-view" ref="scrollView" :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="模块名称" prop="name">
                        <a-input allow-clear v-model="current.name" placeholder="最多30个字" :max-length="30"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="标题" prop="title">
                        <a-input allow-clear v-model="form.title"></a-input>
                    </a-form-model-item>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        背景颜色
                        <span class="dark">（{{ form.backgroundColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.backgroundColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.backgroundColor" />
                        </a-dropdown>
                    </div>
                </div>
                <div class="title flex-between">
                    <span class="name">文章</span>
                    <span class="btn-plus" @click="handleSelect"><a-icon type="plus" />选择文章</span>
                </div>
                <div class="content-box" v-if="form.articleList.length > 0">
                    <div class="flex-left article-info" v-for="item in form.articleList" :key="item.id">
                        <div class="text-item flex-left">
                            <span class="name">ID</span>
                            <span class="text">{{ item.id }}</span>
                        </div>
                        <div class="text-item flex-left">
                            <span class="text">{{ item.title }}</span>
                        </div>
                    </div>
                </div>
                <a-form-model-item label=" " class="hide-required-mark" prop="articleList"></a-form-model-item>
            </div>
        </form-box>
        <select-article ref="selectArticle" select-type="checkbox" @select="handleArticle" />
    </div>
</template>

<script>
import clone from 'lib/json/clone';
import { bind, unbind } from 'lib/comp/bus';
import dataComparison from 'common/util/data-comparison';
import colorPicker from 'common/plugin/color-picker/components/Sketch';
import formMixin from 'common/mixins/form';
import SelectArticle from 'common/components/select-article.vue';

export default {
    name: 'template-16',
    mixins: [formMixin],
    data() {
        return {
            rules: {
                name: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (!this.current.name) {
                                callback('请输入模块名称');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                title: [{ required: true, message: '请输入标题' }],
                articleList: [{ required: true, message: '请选择文章' }]
            }
        };
    },
    mounted() {
        this.initData();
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
        selected() {
            this.initData();
        }
    },
    computed: {
        boxStyle() {
            const height = this.$store.state.screenHeight;
            return {
                height: height - 200 + 'px'
            };
        },
        current() {
            return this.$store.getters.getPageConfigSelect || {};
        },
        form() {
            return this.current.children?.[0];
        },
        selected() {
            return this.$store.state.pageConfig.selected;
        }
    },
    components: {
        SelectArticle,
        colorPicker
    },
    methods: {
        initData() {
            if (this.current.children.length === 0) {
                this.current.children.push({
                    backgroundColor: '#FFFFFF',
                    title: '品牌故事',
                    articleList: []
                });
            }

            this.$nextTick(() => {
                this.initChange();
            });
        },
        // 初始化数据变更
        initChange() {
            if (this.current.status === 'change' && !this.current.change) {
                this._cache_data = clone(this.form);
            }
        },
        handleComparison({ oldId }) {
            if (
                this.current.id === oldId &&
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
        // 回调
        handleArticle(opt) {
            this.form.articleList = opt.rows;
        },
        // 选择文章
        handleSelect() {
            const selected = this.form.articleList.map((r) => r.id);
            this.$refs.selectArticle.onShow(this.form.articleList, 'id', selected);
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
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit({ onSubmit }) {
            const res = await this.$refs.formBox.validate();

            if (res) {
                onSubmit({
                    data: clone(this.current),
                    type: 0,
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
@import 'common/style/static';

.template-16-box {
    .btn {
        margin-bottom: 12px;
    }

    .fill {
        width: 100% !important;
    }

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

        .article-info {
            padding-bottom: 20px;
        }

        .text-item {
            height: 26px;
            font-size: $fs14;

            .name {
                padding-left: 14px;
                color: $gray-dark;
            }

            .text {
                padding-left: 14px;
                color: $gray-light;
                word-break: break-word;
                max-width: 280px;
            }
        }
    }
}
</style>
