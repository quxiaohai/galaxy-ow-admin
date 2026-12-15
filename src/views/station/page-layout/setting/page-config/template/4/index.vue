<template>
    <div class="template-4-box template-box">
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
                    <a-form-model-item label="标题内容" prop="title">
                        <a-input
                            allow-clear
                            v-model="form.title"
                            :max-length="20"
                            placeholder="请输入标题(限制20字)"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="描述内容" prop="content">
                        <a-textarea
                            allow-clear
                            v-model="form.content"
                            :max-length="40"
                            :auto-size="{ minRows: 2, maxRows: 2 }"
                            placeholder="请输入内容(限制40字)"
                        ></a-textarea>
                    </a-form-model-item>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        标题显示位置
                        <span class="dark">（{{ form.titleStyle.align === 'left' ? '居左' : '居中' }}对齐）</span>
                    </div>
                    <div class="action">
                        <a-radio-group v-model="form.titleStyle.align">
                            <a-radio-button value="left">
                                <a-icon type="align-left" />
                            </a-radio-button>
                            <a-radio-button value="center">
                                <a-icon type="align-center" />
                            </a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        内容显示位置
                        <span class="dark">（{{ form.contentStyle.align === 'left' ? '居左' : '居中' }}对齐）</span>
                    </div>
                    <div class="action">
                        <a-radio-group v-model="form.contentStyle.align">
                            <a-radio-button value="left">
                                <a-icon type="align-left" />
                            </a-radio-button>
                            <a-radio-button value="center">
                                <a-icon type="align-center" />
                            </a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        标题文字大小&nbsp;
                        <span class="dark">（{{ form.titleStyle.size }}号）</span>
                    </div>
                    <div class="action">
                        <a-radio-group v-model="form.titleStyle.size">
                            <a-radio-button :value="18">
                                <div style="font-size: 16px">A</div>
                            </a-radio-button>
                            <a-radio-button :value="16">
                                <div style="font-size: 16px; transform: scale(0.8)">A</div>
                            </a-radio-button>
                            <a-radio-button :value="14">
                                <div style="font-size: 16px; transform: scale(0.6)">A</div>
                            </a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        内容文字大小&nbsp;
                        <span class="dark">（{{ form.contentStyle.size }}号）</span>
                    </div>
                    <div class="action">
                        <a-radio-group v-model="form.contentStyle.size">
                            <a-radio-button :value="16">
                                <div style="font-size: 16px">A</div>
                            </a-radio-button>
                            <a-radio-button :value="14">
                                <div style="font-size: 16px; transform: scale(0.8)">A</div>
                            </a-radio-button>
                            <a-radio-button :value="12">
                                <div style="font-size: 16px; transform: scale(0.6)">A</div>
                            </a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        标题文字粗细
                        <span class="dark">（{{ form.titleStyle.weight === 'bold' ? '加粗' : '不加粗' }}）</span>
                    </div>
                    <div class="action">
                        <a-radio-group v-model="form.titleStyle.weight">
                            <a-radio-button value="400">
                                <span style="font-size: 16px">B</span>
                            </a-radio-button>
                            <a-radio-button value="bold">
                                <span style="font-size: 16px; font-weight: bold">B</span>
                            </a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        内容文字粗细
                        <span class="dark">（{{ form.contentStyle.weight === 'bold' ? '加粗' : '不加粗' }}）</span>
                    </div>
                    <div class="action">
                        <a-radio-group v-model="form.contentStyle.weight">
                            <a-radio-button value="400">
                                <span style="font-size: 16px">B</span>
                            </a-radio-button>
                            <a-radio-button value="bold">
                                <span style="font-size: 16px; font-weight: bold">B</span>
                            </a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        标题文字颜色
                        <span class="dark">（{{ form.titleStyle.color }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div
                                class="color-box"
                                :style="{backgroundColor: form.titleStyle.color}"></div>
                            <color-picker
                                slot="overlay"
                                color-type="hex"
                                v-model="form.titleStyle.color" />
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        内容文字颜色
                        <span class="dark">（{{ form.contentStyle.color }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div
                                class="color-box"
                                :style="{backgroundColor: form.contentStyle.color}"></div>
                            <color-picker
                                slot="overlay"
                                color-type="hex"
                                v-model="form.contentStyle.color" />
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        左右两边padding
                    </div>
                    <div class="action">
                        <a-input-number
                            style="width: 100px"
                            allow-clear
                            v-model="form.padding"
                            :min="1"
                            :max="100"
                        />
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
import { bannerInfo } from '../../_components/form-data';
import { bind, unbind } from 'lib/comp/bus';
import colorPicker from 'common/plugin/color-picker/components/Sketch';
import dataComparison from 'common/util/data-comparison';
import formMixin from 'common/mixins/form';

export default {
    name: 'template-4',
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
                title: [{ required: true, message: '请输入标题' }]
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
                this.current.children.push(clone(bannerInfo));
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
