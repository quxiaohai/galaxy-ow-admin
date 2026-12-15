<template>
    <div class="template-8-box template-box">
        <form-box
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
                <div class="_cols1">
                    <a-form-model-item label="标题" prop="title">
                        <a-input
                            allow-clear
                            v-model="current.title"
                            placeholder="最多30个字"
                            :max-length="30"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        布局排版
                    </div>
                    <div class="action">
                        <a-radio-group v-model="current.layout">
                            <a-radio-button :value="1">
                                左右
                            </a-radio-button>
                            <a-radio-button :value="2">
                                上下
                            </a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        字体颜色
                        <span class="dark">（{{ current.color }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div
                                class="color-box"
                                :style="{backgroundColor: current.color}"></div>
                            <color-picker
                                slot="overlay"
                                color-type="hex"
                                v-model="current.color"/>
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        选中字体颜色
                        <span class="dark">（{{ current.activeColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div
                                class="color-box"
                                :style="{backgroundColor: current.activeColor}"></div>
                            <color-picker
                                slot="overlay"
                                color-type="hex"
                                v-model="current.activeColor"/>
                        </a-dropdown>
                    </div>
                </div>
                <div class="tab-banner flex-between">
                    <div class="name flex-left">
                        tab页<span class="desc">（最多添加8个）</span>
                    </div>
                    <span
                        @click="handleAddTab(current)"
                        class="tab-plus flex-left">
                        <a-icon type="plus"/>
                        添加tab页
                    </span>
                </div>
                <div
                    class="_cols1 tab-item"
                    v-for="(item, index) in current.children"
                    :key="item.id">
                    <a-form-model-item :prop="`tab${index}`">
                        <span slot="label"></span>
                        <a-input
                            allow-clear
                            v-model="item.name"
                            placeholder="最多15个字"
                            :max-length="15"
                        ></a-input>
                        <span class="btn-box flex-left">
                            <a-tooltip v-if="index > 0" placement="bottom" title="上移">
                                <a-icon
                                    @click="handleMove(index, -1)"
                                    class="btn-icon"
                                    type="arrow-up"/>
                            </a-tooltip>
                            <a-tooltip
                                v-if="index < current.children.length - 1"
                                placement="bottom"
                                title="下移">
                                <a-icon
                                    @click="handleMove(index, 1)"
                                    class="btn-icon"
                                    type="arrow-down"/>
                            </a-tooltip>
                            <a-popconfirm
                                v-if="current.children.length > 1"
                                @confirm="() => handleDelBox(item, index)">
                                <div style="width: 100px" slot="title">确定要删除吗?</div>
                                <a-tooltip placement="bottom" title="删除">
                                    <a-icon
                                        class="btn-icon del"
                                        type="delete"/>
                                </a-tooltip>
                            </a-popconfirm>
                        </span>
                    </a-form-model-item>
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
    name: 'template-8',
    data() {
        const rules = {};
        for (let i = 0; i < 8; i++) {
            rules[`tab${i}`] = [{
                required: true,
                validator: (rules, value, callback) => {
                    if (!this.current.children[i]?.name) {
                        callback('请输入标签名称');
                    } else {
                        callback();
                    }
                }
            }];
        }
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
                title: [{ required: true, message: '请输入标题' }],
                ...rules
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
        selected() {
            return this.$store.state.pageConfig.selected;
        }
    },
    methods: {
        initData() {
            this.$nextTick(() => {
                this.initChange();
            });
        },
        // 初始化数据变更
        initChange() {
            if (this.current.status === 'change' && !this.current.change) {
                this._cache_data = clone(this.current);
            }
        },
        handleComparison({ oldId }) {
            if (
                this.current.id === oldId
                && this.current.status === 'change'
                && !this.current.change
                && this._cache_data) {
                this.current.change = !dataComparison(this.current, this._cache_data);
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
        // 添加标签
        handleAddTab(item) {
            const len = item.children.length;
            if (len >= 8) {
                return this.$layer.warning('最多允许添加8个标签');
            }
            item.children.push({
                id: Date.now(),
                name: `标签${len + 1}`,
                order: []
            });
        },
        // 上移|下移
        handleMove(index, type) {
            const list = this.current.children;
            const current = list[index];
            list.splice(index, 1);
            switch (type) {
                case -1:
                    list.splice(index - 1, 0, current);
                    break;
                case 1:
                    list.splice(index + 1, 0, current);
                    break;
            }
        },
        handleDelBox(item, index) {
            this.current.children.splice(index, 1);
            const order = item.order || [];
            const pageInfo = this.$store.state.pageConfig;
            pageInfo.sections = pageInfo.sections.filter(item => !order.includes(item.id));
            if (this.current.selected === item.id) {
                this.current.selected = this.current.children[0]?.id;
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

.template-8-box {
    .btn-box {
        flex: 1;
        min-width: 100px;

        .btn-icon {
            color: $gray-dark;
            cursor: pointer;
            margin-left: 8px;
            font-size: $fs18;
            font-weight: bold;

            &:hover {
                color: $blue;
            }
        }
    }

    .tab-banner {
        border-bottom: 1px solid $white-gray;
        height: 36px;
        margin: 8px 0 14px;

        .name {
            font-size: $fs14;
            color: $c0;
            font-weight: bold;

            .desc {
                font-size: $fs12;
                color: $gray-light;
                font-weight: 400;
            }
        }

        .tab-plus {
            font-size: $fs14;
            color: $blue;
            cursor: pointer;

            .anticon {
                font-size: $fs12;
                margin: 0 4px 2px 0;
            }

            &:hover {
                text-decoration: underline;
            }
        }
    }


    ._cols, ._cols1, ._cols2, ._cols3 {
        &.tab-item {
            ::v-deep {
                .ant-form-item {
                    margin-bottom: 31px;

                    &.ant-form-item-with-help {
                        margin-bottom: 5px;
                        .ant-form-explain {
                            margin-top: 2px;
                            line-height: 1.8;
                        }
                    }
                }

                .ant-form-item .ant-col {
                    width: 100%;

                    .ant-form-item-children {
                        display: flex;
                    }

                    &.ant-form-item-label {
                        display: none;
                    }
                }
            }
        }
    }
}
</style>
