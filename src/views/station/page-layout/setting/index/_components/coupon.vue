<template>
    <form-box ref="formBox" class="home-coupon" :form="form" :rules="rules">
        <div class="_cols1">
            <a-form-model-item prop="jsonData.couponList">
                <a-button type="primary" class="btn" @click="handleSelectCoupon">
                    <a-icon type="plus" />
                    选择优惠券
                </a-button>
                <a-table
                    :columns="columns"
                    row-key="id"
                    size="middle"
                    :scroll="{ y: 300 }"
                    :data-source="form.jsonData ? form.jsonData.couponList : []"
                    :pagination="false"
                    bordered
                >
                    <div
                        slot="imageList"
                        slot-scope="text, obj"
                        class="image-box flex-left">
                        <image-upload
                            is-small
                            :src="obj.imageUrlMin"
                            :option="fileOption"
                            @upload="handleUpload($event,'imageUrlMin', obj)"
                        />
                        <image-upload
                            is-small
                            :src="obj.imageUrl"
                            :option="fileOption"
                            @upload="handleUpload($event,'imageUrl', obj)"
                        />
                        <image-upload
                            is-small
                            :src="obj.imageUrlMax"
                            :option="fileOption"
                            @upload="handleUpload($event,'imageUrlMax', obj)"
                        />
                    </div>
                    <template slot="action" slot-scope="text, record">
                        <a class="_link" @click="handleDelete(record)">删除</a>
                    </template>
                </a-table>
            </a-form-model-item>
        </div>
        <land-page v-model="form"/>
        <div class="_cols1">
            <a-form-model-item label="展示起止时间" prop="showStartTime">
                <a-range-picker
                    class="fill"
                    @change="handleChangeDate($event)"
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
        <select-coupon
            @select="handleCoupon"
            select-type="checkbox"
            ref="selectCoupon" />
    </form-box>
</template>

<script>
import moment from 'moment';
import calendar from 'lib/util/calendar';
import { home_valid } from '../valid';
import selectCoupon from 'common/components/select-coupon.vue';
import imageUpload from 'common/components/image-upload/index.vue';
import { getJSON } from 'common/util/utils';
import { isString, isObject } from 'lib/util/dataType';
import convertData from '../convert';
import LandPage from "./page.vue";

export default {
    name: 'home-coupon',
    components: { selectCoupon, imageUpload, LandPage },
    props: {
        defaultForm: Object,
        activeId: String
    },
    watch: {
        defaultForm(v) {
            let jsonData = this.form.jsonData || { couponList: [] };
            if (isString(v.jsonData)) {
                jsonData = getJSON(v.jsonData);
            }
            this.initData(jsonData);
        },
        form: {
            deep: true,
            handler(v) {
                this.$emit('change', v);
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
                showEndTime: '',
                showStartTime: '',
                startShowPeriod: '00:00:00',
                endShowPeriod: '23:59:59',
                activityPeriod: 1,
                repeatDay: [],
                dateValue: [],
                jsonData: {
                    couponList: []
                }
            },
            rules: {
                ...home_valid,
                showStartTime: [{ required: true, message: '请选择展示时段' }],
                endStartTime: [{ required: true, message: '请选择展示时段' }],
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
                jsonData: {
                    couponList: [{
                        required: true,
                        validator: (rules, value, callback) => {
                            const len = value?.length || 0;
                            if (len === 0) {
                                return callback('请选择优惠券');
                            }
                            if (len === 1) {
                                if (!value[0].imageUrlMax) {
                                    return callback('请上传第1张优惠券大图');
                                }

                            } else if (len === 2 || len === 4) {
                                const index = value.findIndex(r => !r.imageUrl);
                                if (index > -1) {
                                    return callback(`请上传第${index + 1}张优惠券中图`);
                                }
                            }

                            if (len > 4) {
                                const mod = len % 3;
                                if (mod === 1) {
                                    const index1 = value.slice(0, len - 1).findIndex(r => !r.imageUrlMin);
                                    if (index1 > -1) {
                                        return callback(`请上传第${index1 + 1}张优惠券小图`);
                                    }

                                    const index2 = value.slice(len - 1).findIndex(r => !r.imageUrlMax);
                                    if (index2 > -1) {
                                        return callback(`请上传第${len}张优惠券大图`);
                                    }
                                } else if (mod === 2) {
                                    const index1 = value.slice(0, len - 2).findIndex(r => !r.imageUrlMin);
                                    if (index1 > -1) {
                                        return callback(`请上传第${index1 + 1}张优惠券小图`);
                                    }

                                    const index2 = value.slice(len - 2).findIndex(r => !r.imageUrl);
                                    if (index2 > -1) {
                                        return callback(`请上传第${len + index2 - 1}张优惠券中图`);
                                    }
                                }
                            }

                            const index = value.findIndex(r => !r.imageUrlMin);
                            if (index > -1) {
                                return callback(`请上传第${index + 1}张优惠券小图`);
                            }

                            callback();
                        }
                    }]
                }
            }
        };
    },
    mounted() {
        this.initData();
    },
    computed: {
        columns() {
            return [
                { title: '优惠券ID', dataIndex: 'id', width: 80 },
                { title: '优惠券名称', dataIndex: 'name' },
                { title: '名称备注', dataIndex: 'remark' },
                {
                    title: '类型',
                    dataIndex: 'type',
                    width: 80,
                    customRender(val) {
                        const map = {
                            1: '满减券',
                            2: '折扣券',
                            3: '代金券'
                        };
                        return map[val] || val;
                    }
                },
                {
                    title: '优惠内容',
                    dataIndex: 'discountNum',
                    customRender(val, obj) {
                        return `满${obj.thresholdPrice}元减${val}元`;
                    }
                },
                {
                    title: '券样式(小/中/大)',
                    dataIndex: 'imageList',
                    scopedSlots: { customRender: 'imageList' },
                    width: 200
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    fixed: 'right',
                    scopedSlots: { customRender: 'action' },
                    width: 60
                }
            ];
        }
    },
    methods: {
        initData() {
            if (this.defaultForm) {
                this.form = convertData(this.activeId, this.defaultForm);
            }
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
        },
        // 选择优惠券
        handleSelectCoupon() {
            this.$refs.selectCoupon.show(this.form.jsonData?.couponList || []);
        },
        // 优惠券回调
        handleCoupon(opt) {
            const couponList = this.form.jsonData.couponList;
            opt.rows.forEach(item => {
                const oldCoupon = couponList.find(coupon => coupon.id === item.id);
                if (oldCoupon) {
                    item.imageUrlMin = oldCoupon.imageUrlMin;
                    item.imageUrl = oldCoupon.imageUrl;
                    item.imageUrlMax = oldCoupon.imageUrlMax;
                }
            });
            if (isObject(this.form.jsonData)) {
                this.form.jsonData.couponList = opt.rows;
            } else {
                this.form.jsonData = { couponList: opt.rows };
            }
        },
        // 删除表格优惠券
        handleDelete(obj) {
            this.form.jsonData.couponList = this.form.jsonData?.couponList.filter(r => r.id !== obj.id);
        },
        /********
         * 上传回调
         */
        handleUpload(opt, key, obj) {
            const url = opt.fileList[0]?.url || '';
            const couponList = this.form.jsonData.couponList.find(item => item.id === obj.id) || {};
            if (couponList) {
                if (opt.type === 'clear') {
                    this.$set(couponList, key, '');
                } else if (url) {
                    this.$set(couponList, key, url || null);
                }
            }

        }
    }
};
</script>

<style lang="scss" scoped>
::v-deep ._cols1 .ant-form-item .ant-col {
    width: 100%;
}
</style>
