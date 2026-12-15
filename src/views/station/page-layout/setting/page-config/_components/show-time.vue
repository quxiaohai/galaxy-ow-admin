<template>
    <div>
        <div class="_cols1">
            <a-form-model-item label="展示起止时间" prop="showStartTime">
                <a-range-picker
                    class="fill date-picker"
                    @change="handleChangeDate($event)"
                    v-model="dateValue"
                    :placeholder="['开始时间', '结束时间']"
                    show-time
                    :allow-clear="false"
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
            <a-form-model-item label="重复日期" ref="repeatDay" prop="repeatDay">
                <a-checkbox-group @change="handleVerify('repeatDay')" v-model="form.repeatDay">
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
            <a-form-model-item label="重复日期" ref="repeatDay" prop="repeatDay">
                <a-select
                    mode="multiple"
                    @change="handleVerify('repeatDay')"
                    v-model="form.repeatDay"
                    placeholder="请选择">
                    <a-select-option v-for="i in 31" :key="i" :value="i">
                        {{ i }}号
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1" v-if="form.activityPeriod > 0">
            <a-form-model-item label="展示时段" ref="startShowPeriod" prop="startShowPeriod">
                <a-time-picker
                    value-format="HH:mm:ss"
                    v-model="form.startShowPeriod"></a-time-picker>
                &nbsp;-&nbsp;
                <a-time-picker
                    value-format="HH:mm:ss"
                    v-model="form.endShowPeriod"></a-time-picker>
            </a-form-model-item>
        </div>
    </div>
</template>

<script>
import moment from 'moment';
import reflectMap from 'common/util/reflect-map';
import clone from 'lib/json/clone';
import dataComparison from 'common/util/data-comparison';
import { showTimeData } from './form-data';

export default {
    name: 'show-time',
    props: {
        current: Object
    },
    data() {
        return {
            form: {
                ...showTimeData

            },
            dateValue: []
        };
    },
    mounted() {
        this.initData(this.current);
    },
    watch: {
        form: {
            deep: true,
            handler() {
                clearTimeout(this._timer);
                this._timer = setTimeout(() => {
                    this.$emit('change', this.form);
                }, 200);
            }
        },
        'current.id'() {
            this.initData(this.current, true);
        }
    },
    methods: {
        // 显示
        async initData(info, isComparison) {
            const newData = reflectMap(clone(showTimeData), info);
            if (isComparison) {
                if (dataComparison(this.form, newData)) {
                    return false;
                }
            }
            this.dateValue = info.showStartTime ? [moment(info.showStartTime), moment(info.showEndTime)] : [];
            Object.assign(this.form, newData);
        },
        // 清除重复日期数据
        handleClearDay() {
            this.form.repeatDay = [];
            this.handleVerify('repeatDay');
        },
        // 验证
        handleVerify(field) {
            clearTimeout(this._verify);
            this._verify = setTimeout(() => {
                this.$refs[field]?.onFieldChange();
            }, 220);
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
