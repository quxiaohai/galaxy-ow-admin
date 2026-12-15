<template>
    <div class="template-10-box template-box">
        <form-box v-if="form" ref="formBox" class="_small" :form="form" :rules="rules">
            <div class="scroll-view" ref="scrollView" :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="模块名称" prop="name">
                        <a-input allow-clear v-model="current.name" placeholder="最多30个字" :max-length="30"></a-input>
                    </a-form-model-item>
                </div>
                <show-time :current="form" @change="Object.assign(form, $event)"/>
                <div class="_cols1">
                    <a-form-model-item label="开始前文案" prop="startText">
                        <a-input
                            allow-clear
                            v-model="form.startText"
                            :max-length="10"
                            placeholder="请输入文案(限制10字)"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="结束前文案" prop="endText">
                        <a-input
                            allow-clear
                            v-model="form.endText"
                            :max-length="10"
                            placeholder="请输入文案(限制10字)"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        下滑是否吸顶
                        <span class="dark">（{{ form.fixed === 1 ? '吸顶' : '默认' }}）</span>
                    </div>
                    <div class="action">
                        <a-radio-group v-model="form.fixed">
                            <a-radio-button :value="1"> 是</a-radio-button>
                            <a-radio-button :value="0"> 否</a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        背景颜色
                        <span class="dark">（{{ form.backgroundColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.backgroundColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.backgroundColor"/>
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        是否背景色渐变<span v-if="form.backGradient && form.backgroundColorRgb" class="dark">
                            &nbsp;&nbsp;rgb({{ form.backgroundColorRgb.r }}, {{ form.backgroundColorRgb.g }},
                            {{ form.backgroundColorRgb.b }})
                        </span>
                    </div>
                    <div class="action">
                        <a-radio-group v-model="form.backGradient">
                            <a-radio-button :value="1"> 是</a-radio-button>
                            <a-radio-button :value="0"> 否</a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        文字颜色
                        <span class="dark">（{{ form.textColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.textColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.textColor"/>
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        数字颜色
                        <span class="dark">（{{ form.numColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.numColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.numColor"/>
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        数字背景颜色
                        <span class="dark">（{{ form.numBgColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.numBgColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.numBgColor"/>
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
import tinyColor from 'common/plugin/color-picker/js/tinycolor';
import formMixin from 'common/mixins/form';
import { showTimeData, showTimeRule } from '../../_components/form-data';
import showTime from '../../_components/show-time';

export default {
    name: 'template-10',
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
                startText: [{ required: true, message: '请输入开始前文案' }],
                endText: [{ required: true, message: '请输入结束前文案' }],
                ...showTimeRule.call(this)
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
        colorPicker,
        showTime
    },
    watch: {
        selected() {
            this.initData();
        },
        'form.backgroundColor'(v) {
            this.form.backgroundColorRgb = this.toRgb(v) || {};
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
                    ...showTimeData,
                    endText: '距结束',
                    startText: '距开始',
                    fixed: 0,
                    backgroundColor: '#DF2029',
                    backGradient: 0,
                    backgroundColorRgb: this.toRgb('#DF2029') || {},
                    textColor: '#FFFFFF',
                    numColor: '#D23A31',
                    numBgColor: '#FFFFFF'
                });
            }

            if (this.form.backgroundColor) {
                this.form.backgroundColorRgb = this.toRgb(this.form.backgroundColor) || {};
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
        },
        toRgb(color) {
            return tinyColor(color).toRgb() || {};
        }
    }
};
</script>
