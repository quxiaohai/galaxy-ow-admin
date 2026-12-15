<template>
    <div class="module-name template-box">
        <form-box
            v-if="current"
            ref="formBox"
            class="_small"
            :form="current"
            :rules="rules">
            <div class="scroll-view" ref="scrollView" :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="模块名称" prop="name">
                        <a-input
                            allow-clear
                            v-model="current.name"
                            placeholder="最多30个字"
                            :max-length="30"
                        ></a-input>
                    </a-form-model-item>
                </div>
            </div>
        </form-box>
    </div>
</template>

<script>
import { bind, unbind } from 'lib/comp/bus';
import clone from 'lib/json/clone';

export default {
    name: 'module-name',
    data() {
        return {
            rules: {
                name: [{
                    required: true,
                    validator: (rules, value, callback) => {
                        if (!this.current.name) {
                            callback('请输入模块名称');
                        } else {
                            callback();
                        }
                    }
                }]
            }
        };
    },
    mounted() {
        bind('PAGE.CONFIG.SAVE', this.handleSubmit);
        bind('CHANGE.MENU.BEFORE', this.handleComparison);
        bind('CHANGE.MODULE.BEFORE', this.handleComparison);
        this.initChange();
    },
    beforeDestroy() {
        unbind('PAGE.CONFIG.SAVE', this.handleSubmit);
        unbind('CHANGE.MENU.BEFORE', this.handleComparison);
        unbind('CHANGE.MODULE.BEFORE', this.handleComparison);
    },
    watch: {
        selected() {
            this.initChange();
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
            return this.$store.getters.getPageConfigSelect;
        },
        selected() {
            return this.$store.state.pageConfig.selected;
        }
    },
    methods: {
        // 初始化数据变更
        initChange() {
            if (this.current.status === 'change' && !this.current.change) {
                this._cache_name = this.current.name;
            }
        },
        // 对比
        handleComparison({ oldId }) {
            if (
                this.current.id === oldId
                && this.current.status === 'change'
                && !this.current.change
                && this._cache_name !== this.current.name) {
                this.current.change = true;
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

.module-name {
    background-color: $c1;
    flex: 1;
    position: relative;

    .scroll-view {
        overflow: auto;
    }

    ::v-deep .ant-form {
        padding-top: 0 !important;
    }

    ._cols, ._cols1, ._cols2, ._cols3 {
        width: auto;

        &.top {
            padding-top: 8px;
        }

        ::v-deep .ant-form-item .ant-col {
            width: 320px;

            &.ant-form-item-label {
                width: 90px !important;
            }
        }
    }

    .fill {
        width: 100% !important;
    }
}
</style>
