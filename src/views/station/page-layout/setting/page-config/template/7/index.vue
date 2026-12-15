<template>
    <div class="template-7-box template-box">
        <form-box
            v-if="form"
            ref="formBox"
            class="_small"
            :form="form"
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
                <div class="_cols1">
                    <a-form-model-item label="模块高度" prop="height">
                        <a-input-number
                            allow-clear
                            v-model="form.height"
                            :min="1"
                            :max="1000"
                            :precision="0"
                        ></a-input-number>
                    </a-form-model-item>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        背景颜色
                        <span class="dark">（{{ form.backgroundColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div
                                class="color-box"
                                :style="{backgroundColor: form.backgroundColor}"></div>
                            <color-picker
                                slot="overlay"
                                color-type="hex"
                                v-model="form.backgroundColor" />
                        </a-dropdown>
                    </div>
                </div>
            </div>
        </form-box>
    </div>
</template>

<script>
import clone from 'lib/json/clone';
import { bind, unbind } from 'lib/comp/bus';
import colorPicker from 'common/plugin/color-picker/components/Sketch';
import dataComparison from 'common/util/data-comparison';

export default {
    name: 'template-7',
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
                }],
                height: [{ required: true, message: '请输入高度' }]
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
    components: {
        colorPicker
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
    methods: {
        initData() {
            if (this.current.children.length === 0) {
                this.current.children.push({
                    height: 20,
                    backgroundColor: '#f5f5f7'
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
                this.current.id === oldId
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
