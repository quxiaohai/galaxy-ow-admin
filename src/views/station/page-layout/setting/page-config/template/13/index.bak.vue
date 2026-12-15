<template>
    <div class="template-13-box">
        <form-box v-if="form" ref="formBox" class="_small" :form="form" :rules="rules">
            <div class="scroll-view" ref="scrollView" :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="模块名称" prop="name">
                        <a-input allow-clear v-model="current.name" placeholder="最多30个字" :max-length="30"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="展示起止时间" prop="showStartTime">
                        <a-range-picker
                            class="fill date-picker"
                            @change="handleChangeDate($event)"
                            v-model="dateValue"
                            :placeholder="['开始时间', '结束时间']"
                            :allow-clear="false"
                            show-time
                        ></a-range-picker>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="设置周期" prop="activityPeriod">
                        <a-radio-group @change="handleClearDay" v-model="form.activityPeriod">
                            <a-radio :value="0">不重复</a-radio>
                            <a-radio :value="1">每天重复</a-radio>
                            <a-radio :value="2">每周重复</a-radio>
                            <a-radio :value="3">每月重复</a-radio>
                        </a-radio-group>
                    </a-form-model-item>
                </div>
                <div class="_cols1" v-if="form.activityPeriod === 2">
                    <a-form-model-item label="重复日期" prop="repeatDay">
                        <a-checkbox-group v-model="form.repeatDay">
                            <a-checkbox :value="2">周一</a-checkbox>
                            <a-checkbox :value="3">周二</a-checkbox>
                            <a-checkbox :value="4">周三</a-checkbox>
                            <a-checkbox :value="5">周四</a-checkbox>
                            <a-checkbox :value="6">周五</a-checkbox>
                            <a-checkbox :value="7">周六</a-checkbox>
                            <a-checkbox :value="1">周日</a-checkbox>
                        </a-checkbox-group>
                    </a-form-model-item>
                </div>
                <div class="_cols1" v-else-if="form.activityPeriod === 3">
                    <a-form-model-item label="重复日期" prop="repeatDay">
                        <a-select mode="multiple" class="fill" v-model="form.repeatDay" placeholder="请选择">
                            <a-select-option v-for="i in 31" :key="i" :value="i"> {{ i }}号 </a-select-option>
                        </a-select>
                    </a-form-model-item>
                </div>
                <div class="_cols1" v-if="form.activityPeriod > 0">
                    <a-form-model-item label="展示时段" ref="startShowPeriod" prop="startShowPeriod">
                        <a-time-picker
                            style="width: 125px"
                            value-format="HH:mm:ss"
                            v-model="form.startShowPeriod"
                        ></a-time-picker>
                        &nbsp;-&nbsp;
                        <a-time-picker
                            style="width: 125px"
                            @change="$refs.startShowPeriod.onFieldChange()"
                            value-format="HH:mm:ss"
                            v-model="form.endShowPeriod"
                        ></a-time-picker>
                    </a-form-model-item>
                </div>
                <div class="_cols1 top">
                    <a-form-model-item label="背景图片" ref="imageUrl" prop="backgroundImgUrl">
                        <image-upload
                            :type="fileType"
                            ref="upload"
                            @upload="handleUpload($event)"
                            :src="form.backgroundImgUrl"
                            :option="fileOption"
                        >
                            <div class="upload-num" slot="text" slot-scope="data">背景图片({{ data.file.num }}/1)</div>
                        </image-upload>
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
                <div class="_cols1 top">
                    <a-form-model-item label="模块标题" prop="title">
                        <a-input allow-clear v-model="form.title" placeholder="最多10个字" :max-length="10"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1 top">
                    <a-form-model-item label="显示查看更多" prop="showMore">
                        <a-radio-group v-model="form.showMore">
                            <a-radio :value="1">是</a-radio>
                            <a-radio :value="0">否</a-radio>
                        </a-radio-group>
                    </a-form-model-item>
                </div>
                <template v-if="form.showMore">
                    <div class="_cols1 top">
                        <a-form-model-item label="查看更多文案" prop="moreText">
                            <a-input
                                allow-clear
                                v-model="form.moreText"
                                placeholder="最多6个字"
                                :max-length="6"
                            ></a-input>
                        </a-form-model-item>
                    </div>
                    <div class="style-box flex-between">
                        <div class="name flex-left">
                            查看更多颜色
                            <span class="dark">({{ form.moreColor }})</span>
                        </div>
                        <div class="action">
                            <a-dropdown :trigger="['click']">
                                <div class="color-box" :style="{ backgroundColor: form.moreColor }"></div>
                                <color-picker slot="overlay" color-type="hex" v-model="form.moreColor" />
                            </a-dropdown>
                        </div>
                    </div>
                    <div class="_cols2">
                        <a-form-model-item label="" prop="landForm">
                            <page-link ref="moreLinkResource" v-model="form.landForm" />
                        </a-form-model-item>
                    </div>
                </template>
                <span class="btn-plus" @click="handleAddQA"><a-icon type="plus" />添加问答</span>
                <div class="question-box flex-center-col" v-for="(item, index) in form.questionList" :key="index">
                    <div class="_cols1 flex flex-center">
                        <div>
                            <a-form-model-item :label="`问题${index + 1}`">
                                <a-input allow-clear v-model="item.title" placeholder="请输入题目"></a-input>
                            </a-form-model-item>
                            <a-form-model-item :label="`问题${index + 1}答案`" class="mb-0">
                                <a-textarea allow-clear v-model="item.content" placeholder="请输入答案"></a-textarea>
                            </a-form-model-item>
                        </div>
                    </div>
                    <div class="delete-box flex-center">
                        <template v-if="index > 0">
                            <a class="_link" @click="handleMove(index, -1)">上移</a>
                            <a-divider type="vertical"></a-divider>
                        </template>
                        <template v-if="index < form.questionList.length - 1">
                            <a class="_link" @click="handleMove(index, 1)">下移</a>
                            <a-divider type="vertical"></a-divider>
                        </template>
                        <a-popconfirm title="确定要删除该问答吗?" @confirm="() => handleDeleteQA(index)">
                            <div class="del icon btn-plus"><a-icon type="delete" /></div>
                        </a-popconfirm>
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
import { isNumber } from 'lib/util/dataType';
import dataComparison from 'common/util/data-comparison';
import pageLink from '../../_components/page-link';
import imageUpload from 'common/components/image-upload';
import calendar from 'lib/util/calendar';
import moment from 'moment/moment';

export default {
    name: 'template-13',
    components: {
        colorPicker,
        pageLink,
        imageUpload
    },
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
                title: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (!this.form.title) {
                                callback('请输入模块标题');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                showMore: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (!this.form.showMore && !isNumber(this.form.showMore)) {
                                callback('请选择显示查看更多');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                landForm: [
                    {
                        required: true,
                        validator: async (rules, value, callback) => {
                            if (this.form.showMore && !this.form.landForm) {
                                callback('请选择查看更多链接');
                            } else if (!(await this.$refs.moreLinkResource?.$refs?.pageFormBox?.validate())) {
                                callback(' ');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                startShowPeriod: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            const end = this.form.endShowPeriod;
                            if (value === '' || !end) {
                                return callback('请选择展示时段');
                            } else if (calendar.getCompareTimeDay(value, end) <= 0) {
                                return callback('展示开始时间不能超过展示结束时间');
                            }

                            callback();
                        }
                    }
                ],
                activityPeriod: [{ required: true, message: '请选择周期' }],
                repeatDay: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (this.form.activityPeriod !== 1 && value.length === 0) {
                                callback('请选择重复日期');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                showStartTime: [{ required: true, message: '请选择展示时段' }],
                endStartTime: [{ required: true, message: '请选择展示时段' }]
            },
            fileType: 'img',
            fileOption: { imgSize: 7 },
            dateValue: []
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
    methods: {
        initData() {
            if (this.current.children.length === 0) {
                this.current.children.push({
                    backgroundColor: '#ffffff',
                    title: '常见问题解答',
                    showMore: 0,
                    moreText: '查看更多',
                    moreColor: '#0C43A5',
                    landForm: {},
                    questionList: [],
                    backgroundImgUrl: '',
                    activityPeriod: 0,
                    startShowPeriod: '00:00:00',
                    endShowPeriod: '23:59:59',
                    repeatDay: [],
                    showEndTime: '',
                    showStartTime: ''
                });
            }

            if (this.form.showStartTime) {
                this.dateValue = [moment(this.form.showStartTime), moment(this.form.showEndTime)];
            } else {
                this.dateValue = [];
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
        },
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit({ onSubmit }) {
            const res = await this.$refs.formBox.validate();
            if (res) {
                const errorTitleIndex = this.form.questionList.findIndex((item) => !item.title);
                if (errorTitleIndex !== -1) {
                    return this.$layer.fail(`请正确配置问题${errorTitleIndex + 1}问题`);
                }
                const errorContentIndex = this.form.questionList.findIndex((item) => !item.content);
                if (errorContentIndex !== -1) {
                    return this.$layer.fail(`请正确配置问题${errorContentIndex + 1}答案`);
                }
                onSubmit({
                    data: clone(this.current),
                    type: 0,
                    done: () => {
                        this.initChange();
                    }
                });
            }
        },
        handleAddQA() {
            this.form.questionList.push({
                title: '',
                content: ''
            });
        },
        handleDeleteQA(index) {
            this.form.questionList.splice(index, 1);
        },
        /********
         * 上传回调
         */
        handleUpload(opt) {
            this.form.backgroundImgUrl = opt.fileList[0]?.url || '';
            this.$nextTick(() => {
                this.$refs.imageUrl.onFieldChange();
            });
        },
        // 上移下移
        handleMove(index, type) {
            const list = this.form.questionList;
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
        // 清除重复日期数据
        handleClearDay() {
            this.form.repeatDay = [];
        },
        // 日期回调
        handleChangeDate(arr) {
            if (arr.length === 2) {
                this.form.showStartTime = moment(arr[0]).format('YYYY-MM-DD HH:mm:ss');
                this.form.showEndTime = moment(arr[1]).format('YYYY-MM-DD HH:mm:ss');
            } else {
                this.form.showStartTime = '';
                this.form.showEndTime = '';
            }
        }
    }
};
</script>
<style lang="scss" scoped>
@import 'common/style/static';

::v-deep .m-form-box {
    padding: 0 5px;
    box-sizing: border-box;
}

.template-13-box {
    background-color: $c1;
    flex: 1;
    position: relative;

    .scroll-view {
        overflow: auto;
    }

    .style-box {
        height: 48px;
        padding-right: 8px;

        .name {
            color: $gray-light;
            font-size: 14px;
        }

        .dark {
            color: $gray-dark;
        }

        .color-box {
            width: 40px;
            height: 26px;
            border-radius: 4px;
            border: 1px solid $white-dark;
            cursor: pointer;
        }
    }

    ::v-deep .ant-form {
        padding-top: 0 !important;
    }

    ._cols,
    ._cols1,
    ._cols2,
    ._cols3 {
        width: auto;

        &.top {
            padding-top: 8px;
        }

        ::v-deep .ant-form-item .ant-col {
            width: 300px;

            &.ant-form-item-label {
                width: 140px !important;
            }
        }
    }

    .question-box {
        ._cols1 {
            width: 300px;
            ::v-deep .ant-form-item .ant-col {
                width: 300px !important;

                &.ant-form-item-label {
                    width: 100px !important;
                }
            }
        }
    }

    .fill {
        width: 100% !important;
    }

    .question-box {
        box-sizing: border-box;
        margin: 10px 0;
        padding: 10px 0;
        border: 1px solid #d9d9d9;
        border-radius: 6px;
        .mb-0 {
            margin-bottom: 0;
        }
    }

    .delete-box {
        padding: 0 20px;
    }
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
</style>
