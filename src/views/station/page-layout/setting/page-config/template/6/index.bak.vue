<template>
    <div class="template-6-box template-box">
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
                    <a-form-model-item label="专题名称" prop="title">
                        <a-input
                            allow-clear
                            v-model="form.title"
                            placeholder="最多10个字"
                            :max-length="10"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="查看更多" prop="more">
                        <a-radio-group v-model="form.more">
                            <a-radio :value="1">显示</a-radio>
                            <a-radio :value="0">隐藏</a-radio>
                        </a-radio-group>
                    </a-form-model-item>
                </div>
                <!--                <div class="_cols1">-->
                <!--                    <a-form-model-item label="取数维度" prop="type">-->
                <!--                        <a-radio-group v-model="form.type">-->
                <!--                            <a-radio :value="1">晒单活动ID</a-radio>-->
                <!--                            <a-radio :value="2">SKUID</a-radio>-->
                <!--                        </a-radio-group>-->
                <!--                    </a-form-model-item>-->
                <!--                </div>-->
                <div class="_cols1">
                    <a-form-model-item label="活动ID" prop="id">
                        <a-input
                            allow-clear
                            v-model="form.id"
                            placeholder="请输入活动ID"
                            :max-length="10"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <!--                <div class="_cols1" v-else-if="form.type === 2">-->
                <!--                    <a-form-model-item label="SKUID" prop="skuId">-->
                <!--                        <a-input-->
                <!--                            allow-clear-->
                <!--                            v-model="form.skuId"-->
                <!--                            placeholder="请输入SKUID"-->
                <!--                            :max-length="10"-->
                <!--                        ></a-input>-->
                <!--                    </a-form-model-item>-->
                <!--                </div>-->
                <div class="_cols1">
                    <a-form-model-item :label="`内容数限制（${form.count}条）`" prop="count">
                        <a-slider
                            :marks="{2: 2, 10: 10}"
                            v-model="form.count"
                            :min="2"
                            :max="10" />
                    </a-form-model-item>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        专题名称颜色
                        <span class="dark">（{{ form.titleColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div
                                class="color-box"
                                :style="{backgroundColor: form.titleColor}"></div>
                            <color-picker
                                slot="overlay"
                                color-type="hex"
                                v-model="form.titleColor" />
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        查看更多颜色
                        <span class="dark">（{{ form.moreColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div
                                class="color-box"
                                :style="{backgroundColor: form.moreColor}"></div>
                            <color-picker
                                slot="overlay"
                                color-type="hex"
                                v-model="form.moreColor" />
                        </a-dropdown>
                    </div>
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
import dataComparison from 'common/util/data-comparison';
import colorPicker from 'common/plugin/color-picker/components/Sketch';
import formMixin from 'common/mixins/form';

export default {
    name: 'template-6',
    mixins: [formMixin],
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
                skuId: [{ required: true, message: '请输入SKUID' }],
                id: [{ required: true, message: '请输入活动ID' }]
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
                    id: '',
                    skuId: '',
                    count: 2,
                    type: 1,
                    title: '专题名称',
                    more: 1,
                    backgroundColor: '#f5f5f7',
                    titleColor: '#000000',
                    moreColor: '#00000080'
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
