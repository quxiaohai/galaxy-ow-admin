<template>
    <form-box ref="formBox" class="home-banner" :form="form" :rules="rules">
        <div class="_cols2 flex-between">
            <a-form-model-item
                label="素材"
                ref="imageUrl"
                prop="imageUrl">
                <image-upload
                    :type="activeId === 'index_1_1'||activeId === '1'? 'both' : 'img'"
                    @upload="handleUpload"
                    :src="form.imageUrl"
                    :option="fileOption"
                ></image-upload>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item
                label="图片文字颜色"
                prop="imageColour">
                <a-select placeholder="请选择" v-model="form.imageColour">
                    <a-select-option value="#000000">深色</a-select-option>
                    <a-select-option value="#FFFFFF">浅色</a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <land-page v-model="form"/>
        <div class="_cols1">
            <a-form-model-item label="展示起止时间" prop="showStartTime">
                <a-range-picker
                    class="fill"
                    @change="handleChangeDate"
                    v-model="form.dateValue"
                    :placeholder="['开始时间', '结束时间']"
                    show-time
                ></a-range-picker>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="设置周期" prop="activityPeriod">
                <a-radio-group v-model="form.activityPeriod">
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
                <a-select
                    mode="multiple"
                    class="fill"
                    v-model="form.repeatDay"
                    placeholder="请选择"
                >
                    <a-select-option v-for="i in 31" :key="i" :value="i">
                        {{ i }}号
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="展示时段" ref="startShowPeriod"
                               prop="startShowPeriod">
                <a-time-picker
                    value-format="HH:mm:ss"
                    v-model="form.startShowPeriod"
                    style="width: 165px"></a-time-picker>
                &nbsp;-&nbsp;
                <a-time-picker
                    @change="$refs.startShowPeriod.onFieldChange()"
                    value-format="HH:mm:ss"
                    v-model="form.endShowPeriod"
                    style="width: 165px"></a-time-picker>
            </a-form-model-item>
        </div>
    </form-box>
</template>

<script>
import imageUpload from 'common/components/image-upload/index.vue';
import moment from 'moment';
import LandPage from "./page.vue";
import calendar from 'lib/util/calendar';
import {home_valid} from '../valid'
import convertData from '../convert'

export default {
    name: 'home-banner',
    components: {imageUpload, LandPage},
    props: {
        defaultForm: Object,
        activeId: String
    },
    watch: {
        defaultForm() {
            this.initData();
        },
        form: {
            deep: true,
            handler(v) {
                this.$emit('change', v)
            }
        }
    },
    data() {
        return {
            // 上传限制
            fileOption: {
                max: 1
            },
            form: {
                imageUrl: '',
                imageColour: '#000000',
                showEndTime: '',
                showStartTime: '',
                startShowPeriod: '00:00:00',
                endShowPeriod: '23:59:59',
                activityPeriod: 1,
                repeatDay: [],
                dateValue: []
            },
            rules: {
                ...home_valid,
                imageUrl: [{required: true, message: '请上传图片'}],
                showStartTime: [{required: true, message: '请选择展示时段'}],
                endStartTime: [{required: true, message: '请选择展示时段'}],
                activityPeriod: [{required: true, message: '请选择周期'}],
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
                ]
            }
        }
    },
    mounted() {
        this.initData();
    },
    methods: {
        initData() {
            if (this.defaultForm) {
                this.form = convertData(this.activeId, this.defaultForm)
            }
        },
        /********
         * 上传回调
         */
        handleUpload(opt) {
            this.form.imageUrl = opt.fileList[0]?.url || '';
            this.$nextTick(() => {
                this.$refs.imageUrl.onFieldChange();
            });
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
}
</script>

<style lang="scss" scoped>
::v-deep ._cols1 .ant-form-item .ant-col {
    width: 100%;
}
</style>
