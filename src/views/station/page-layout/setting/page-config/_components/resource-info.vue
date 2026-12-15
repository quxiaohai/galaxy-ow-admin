<template>
    <div class="m-resource-info template-box">
        <form-box
            ref="formBox"
            class="_small"
            :form="form"
            :rules="rules">
            <div class="scroll-view"
                 @scroll="handleScroll"
                 ref="scrollView"
                 :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="模块名称" prop="name">
                        <a-input
                            allow-clear
                            v-model="form.name"
                            placeholder="最多30个字"
                            :max-length="30"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <template v-if="limit > 1">
                    <div class="_cols1">
                        <a-form-model-item label="展示起止时间" prop="showStartTime">
                            <a-range-picker
                                @change="handleChangeDate($event)"
                                v-model="form.dateValue"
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
                            <a-select
                                mode="multiple"
                                v-model="form.repeatDay"
                                placeholder="请选择">
                                <a-select-option v-for="i in 31" :key="i" :value="i">
                                    {{ i }}号
                                </a-select-option>
                            </a-select>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1">
                        <a-form-model-item label="展示时段" ref="startShowPeriod" prop="startShowPeriod">
                            <a-time-picker
                                value-format="HH:mm:ss"
                                v-model="form.startShowPeriod"></a-time-picker>
                            &nbsp;-&nbsp;
                            <a-time-picker
                                @change="$refs.startShowPeriod.onFieldChange()"
                                value-format="HH:mm:ss"
                                v-model="form.endShowPeriod"></a-time-picker>
                        </a-form-model-item>
                    </div>
                </template>

                <div class="title flex-left" v-if="remark">
                    <span class="desc">
                        {{ remark }}
                    </span>
                </div>
                <div class="content-box" v-for="(i, index) in boxList" :key="i">
                    <div class="order-no" v-if="limit > 1">{{ index + 1 }}/{{ limit }}</div>
                    <div class="_cols1">
                        <a-form-model-item
                            :label="fileTypeText"
                            :ref="`imageUrl${i}`"
                            :prop="`imageUrl${i}`">
                            <image-upload
                                :type="fileType"
                                :ref="`upload${i}`"
                                @upload="handleUpload($event, i)"
                                :src="form[`url${i}`]"
                                :option="fileOption">
                                <div class="upload-num" slot="text" slot-scope="data">
                                    {{ fileTypeText }}({{ data.file.num }}/1)
                                </div>
                            </image-upload>
                        </a-form-model-item>
                    </div>
                    <template v-if="isGifType(i)">
                        <div class="_cols1">
                            <a-form-model-item
                                label="GIF封面图片"
                                :ref="`gifPosterUrl${i}`"
                                :prop="`gifPosterUrl${i}`">
                                <image-upload
                                    type="img"
                                    :ref="`gifPosterUpload${i}`"
                                    @upload="handleGifPosterUpload($event, i)"
                                    :src="form[`gifPosterUrl${i}`]"
                                    :option="fileOption">
                                    <div class="upload-num" slot="text" slot-scope="data">
                                        图片({{ data.file.num }}/1)
                                    </div>
                                </image-upload>
                            </a-form-model-item>
                        </div>
                    </template>
                    <template v-if="isVideoType(i)">
                        <div class="_cols1">
                            <a-form-model-item label="视频自动播放">
                                <a-radio-group v-model="form[`videoAutoplay${i}`]">
                                    <a-radio :value="1">是</a-radio>
                                    <a-radio :value="0">否</a-radio>
                                </a-radio-group>
                            </a-form-model-item>
                        </div>
                        <div class="_cols1">
                            <a-form-model-item label="视频循环播放">
                                <a-radio-group v-model="form[`videoLoop${i}`]">
                                    <a-radio :value="1">是</a-radio>
                                    <a-radio :value="0">否</a-radio>
                                </a-radio-group>
                            </a-form-model-item>
                        </div>
                    </template>
                    <div class="_cols1">
                        <a-form-model-item label="落地页" :prop="`pageType${i}`">
                            <a-select v-model="form[`pageType${i}`]" @change="handleVerifyRule(i)">
                                <a-select-option
                                    v-for="item in map.typeList"
                                    :key="item.value"
                                    :value="item.value">
                                    {{ item.label }}
                                </a-select-option>
                            </a-select>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1" v-if="form[`pageType${i}`] === 1 || form[`pageType${i}`] === 2">
                        <a-form-model-item label="设置网址" :ref="`pageUrl${i}`" :prop="`pageUrl${i}`">
                            <a-select
                                v-model="form[`pageUrl${i}`]"
                                v-if="form[`pageType${i}`] === 1">
                                <a-select-option value="">请选择</a-select-option>
                                <a-select-option v-for="(item, i) in map.pageList" :key="i" :value="item.value">
                                    {{ item.label }}
                                </a-select-option>
                            </a-select>
                            <a-input
                                v-else-if="form[`pageType${i}`] === 2"
                                allow-clear
                                v-model="form[`pageUrl${i}`]"
                                :max-length="120"
                                placeholder="请输入网址"
                            ></a-input>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1" v-else-if="form[`pageType${i}`] === 3">
                        <a-form-model-item label="选择商品" :ref="`pageUrl${i}`" :prop="`productSerialNumber${i}`">
                            <a-button type="primary" class="btn" @click="handleSelect(i)">选择商品</a-button>
                            <product-show v-model="form[`gridList${i}`]" @change="handleProductChange($event, i)"/>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1" v-else-if="form[`pageType${i}`] === 4">
                        <a-form-model-item label="自定义页面" :ref="`pageUrl${i}`" :prop="`customPageId${i}`">
                            <a-select
                                @change="handleChangeCustomType($event, i)"
                                v-model="form[`customPageId${i}`]"
                                placeholder="请选择">
                                <a-select-option value="">请选择</a-select-option>
                                <a-select-option v-for="(item, i) in map.customList" :key="i" :value="item.value">
                                    {{ item.label }}
                                </a-select-option>
                            </a-select>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1" v-else-if="form[`pageType${i}`] === 5">
                        <a-form-model-item label="以旧换新活动" :ref="`pageUrl${i}`" :prop="`activityId${i}`">
                            <a-select
                                v-model="form[`activityId${i}`]"
                                placeholder="请选择">
                                <a-select-option value="">请选择</a-select-option>
                                <a-select-option v-for="(item, i) in map.tradeList" :key="i" :value="item.value">
                                    {{ item.label }}
                                </a-select-option>
                            </a-select>
                        </a-form-model-item>
                    </div>
                    <div class="_cols1" v-else-if="form[`pageType${i}`] === 6">
                        <a-form-model-item label="商品分类" :ref="`pageUrl${i}`" :prop="`productTypeId${i}`">
                            <a-select
                                v-model="form[`productTypeId${i}`]"
                                placeholder="请选择">
                                <a-select-option value="">请选择</a-select-option>
                                <a-select-option v-for="(item, i) in map.productTypeList" :key="i" :value="item.value">
                                    {{ item.label }}
                                </a-select-option>
                            </a-select>
                        </a-form-model-item>
                    </div>
                    <template v-else-if="form[`pageType${i}`] === 7">
                        <div class="_cols1">
                            <a-form-model-item label="小程序APPID" :ref="`pageUrl${i}`" :prop="`appletId${i}`">
                                <a-input
                                    allow-clear
                                    v-model="form[`appletId${i}`]"
                                    :max-length="30"
                                    placeholder="请输入小程序APPID"
                                ></a-input>
                            </a-form-model-item>
                        </div>
                        <div class="_cols1">
                            <a-form-model-item label="小程序路径">
                                <a-input
                                    allow-clear
                                    v-model="form[`appletPath${i}`]"
                                    :max-length="100"
                                    placeholder="不填默认首页"
                                ></a-input>
                            </a-form-model-item>
                        </div>
                        <div class="_cols1">
                            <a-form-model-item label="APP跳转地址">
                                <a-input
                                    allow-clear
                                    v-model="form[`pageUrl${i}`]"
                                    :max-length="120"
                                    placeholder="请输入地址"
                                ></a-input>
                            </a-form-model-item>
                        </div>
                    </template>
                    <template v-if="limit === 1">
                        <div class="_cols1">
                            <a-form-model-item label="展示起止时间" prop="showStartTime">
                                <a-range-picker
                                    @change="handleChangeDate($event)"
                                    v-model="form.dateValue"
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
                                <a-select
                                    mode="multiple"
                                    v-model="form.repeatDay"
                                    placeholder="请选择">
                                    <a-select-option v-for="i in 31" :key="i" :value="i">
                                        {{ i }}号
                                    </a-select-option>
                                </a-select>
                            </a-form-model-item>
                        </div>
                        <div class="_cols1">
                            <a-form-model-item label="展示时段" ref="startShowPeriod" prop="startShowPeriod">
                                <a-time-picker
                                    value-format="HH:mm:ss"
                                    v-model="form.startShowPeriod"></a-time-picker>
                                &nbsp;-&nbsp;
                                <a-time-picker
                                    @change="$refs.startShowPeriod.onFieldChange()"
                                    value-format="HH:mm:ss"
                                    v-model="form.endShowPeriod"></a-time-picker>
                            </a-form-model-item>
                        </div>
                    </template>
                </div>
            </div>
        </form-box>
        <select-product @select="handleProduct" select-type="radio" ref="selectProduct"/>
    </div>
</template>

<script>
import formMixin from 'common/mixins/form';
import moment from 'moment';
import imageUpload from 'common/components/image-upload';
import selectProduct from 'common/components/select-product-sku';
import productShow from './product-show';
import reflectMap from 'common/util/reflect-map';
import calendar from 'lib/util/calendar';
import { bind, unbind } from 'lib/comp/bus';
import clone from 'lib/json/clone';
import dataComparison from 'common/util/data-comparison';
import mediaFileType from 'common/util/media-file-type';
import { getFileType } from 'common/util/utils';

export default {
    name: 'resource-info',
    mixins: [formMixin],
    inject: ['pageConfig'],
    props: {
        // 限制数量
        limit: {
            type: Number,
            default: 1
        },
        remark: String,
        fileType: {
            type: String,
            default: 'both'
        },
        // 页面类型
        pageType: Number
    },
    components: {
        imageUpload,
        selectProduct,
        productShow
    },
    data() {
        return {
            boxList: [],
            form: {},
            rules: {},
            isInit: false,
            scrollTop: 0
        };
    },
    mounted() {
        this.loadImageInfo();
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
        form: {
            deep: true,
            handler() {
                !this.isInit && this.asyncData();
            }
        },
        selected() {
            this.isInit = true;
            this.initData(this.current.children || [], this.current.name);
        }
    },
    computed: {
        map() {
            return this.pageConfig.map;
        },
        fileTypeText() {
            if (this.fileType === 'img') {
                return '图片';
            } else if (this.fileType === 'video') {
                return '视频';
            }
            return '图片/视频';
        },
        fileOption() {
            return {
                imgSize: 10,
                videoSize: 20,
                poster: true
            };
        },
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
        handleScroll(ev) {
            this.scrollTop = ev.target.scrollTop;
        },
        // 清除重复日期数据
        handleClearDay() {
            this.form.repeatDay = [];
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
        // 同步数据
        asyncData() {
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                const data = this.getInitData();
                const imageList = [];
                this.boxList.forEach(i => {
                    const obj = {
                        activityPeriod: this.form.activityPeriod,
                        startShowPeriod: this.form.startShowPeriod,
                        endShowPeriod: this.form.endShowPeriod,
                        repeatDay: this.form.repeatDay,
                        showEndTime: this.form.showEndTime,
                        showStartTime: this.form.showStartTime
                    };
                    Object.keys(data).forEach(key => {
                        obj[key] = this.form[`${key}${i}`];
                    });
                    imageList.push(obj);
                });

                this.current.name = this.form.name;
                this.current.children = imageList;
            }, 200);
        },
        // 验证
        handleVerifyRule(i) {
            this.$nextTick(() => {
                const pageType = this.form[`pageType${i}`];
                if (pageType === 0 && this.form) {
                    this.form[`pageUrl${i}`] = '';
                }
                const pageUrl = this.$refs[`pageUrl${i}`];
                pageUrl && pageUrl[0]?.onFieldChange();
            });
        },
        /********
         * 上传回调
         */
        handleUpload(opt, i) {
            this.form[`imageUrl${i}`] = opt.fileList[0]?.url || '';
            this.$nextTick(() => {
                this.$refs[`imageUrl${i}`][0].onFieldChange();
            });
        },
        /********
         * 上传回调
         */
        handleGifPosterUpload(opt, i) {
            this.form[`gifPosterUrl${i}`] = opt.fileList[0]?.url || '';
            this.$nextTick(() => {
                this.$refs[`gifPosterUrl${i}`][0].onFieldChange();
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
        },
        // 是视频
        isVideoType(i) {
            return mediaFileType(this.form[`imageUrl${i}`] || '') === 'video';
        },
        // 是GIF图
        isGifType(i) {
            return this.pageType === 1 && getFileType(this.form[`imageUrl${i}`] || '') === 'gif';
        },
        // 验证规则
        getRules(i) {
            return {
                [`imageUrl${i}`]: [{ required: true, message: '请上传图片' }],
                [`gifPosterUrl${i}`]: [{ required: false, message: '请上传封面图片' }],
                [`pageType${i}`]: [{ required: true, message: '请选择落地页' }],
                [`pageUrl${i}`]: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            const type = this.form[`pageType${i}`];
                            if ((type === 1 || type === 2) && value === '') {
                                callback('请设置网址');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                [`customPageId${i}`]: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (this.form[`pageType${i}`] === 4 && value === '') {
                                callback('请选择自定义页面');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                [`activityId${i}`]: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (this.form[`pageType${i}`] === 5 && value === '') {
                                callback('请选择以旧换新活动');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                [`productSerialNumber${i}`]: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (this.form[`pageType${i}`] === 3 && value === '') {
                                callback('请选择商品');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                [`productTypeId${i}`]: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (this.form[`pageType${i}`] === 6 && value === '') {
                                callback('请选择商品分类');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                [`appletId${i}`]: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (this.form[`pageType${i}`] === 7 && value === '') {
                                callback('请输入小程序APPID');
                            } else {
                                callback();
                            }
                        }
                    }
                ]
            };
        },
        // 默认数据
        getInitData(data = {}) {
            return {
                customPageId: '',
                customPageType: '',
                activityId: '',
                productTypeId: '',
                appletId: '',
                appletPath: '',
                imageUrl: '',
                gifPosterUrl: '',
                pageType: 1,
                pageUrl: '',
                productSerialNumber: '',
                productSku: '',
                gridList: [],
                videoAutoplay: 0,
                videoLoop: 0,
                ...data
            };
        },
        // 获取表单数据
        getFormData(i, params) {
            const data = params || this.getInitData({
                url: null
            });
            const map = {};
            Object.keys(data).forEach(key => {
                map[`${key}${i}`] = data[key];
            });
            return map;
        },
        // 添加
        onAddBlock() {
            const max = Math.max(...this.boxList, 0) + 1;
            this.boxList.push(max);
            this.form = Object.assign({}, this.form, this.getFormData(max));
            this.rules = Object.assign({}, this.rules, this.getRules(max));
        },
        // 显示
        async initData(list, name) {
            this.isInit = true;
            let rules = {
                name: [
                    { required: true, message: '请输入资源位名称' }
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
            };
            // 先清除图片
            this.boxList.forEach(i => {
                this.$refs[`upload${i}`]?.[0]?.$refs.upload.clearFile();
                this.$refs[`gifPosterUpload${i}`]?.[0]?.$refs.upload.clearFile();
            });

            if (list.length === 0) {
                if (this.limit === 0) {
                    return false;
                }
                this.boxList = [0];
                this.form = Object.assign({
                    name,
                    activityPeriod: 1,
                    startShowPeriod: '00:00:00',
                    endShowPeriod: '23:59:59',
                    repeatDay: [],
                    showEndTime: '',
                    showStartTime: '',
                    dateValue: []
                }, this.getFormData(0));
                this.rules = Object.assign(rules, this.getRules(0));
                if (this.limit > 1) {
                    for (let i = 0; i < this.limit - 1; i++) {
                        this.onAddBlock();
                    }
                }
                this.asyncData();
            } else {
                const data = this.getInitData();
                const arr = [];
                let obj = {
                    name,
                    activityPeriod: list[0].activityPeriod,
                    startShowPeriod: list[0].startShowPeriod,
                    endShowPeriod: list[0].endShowPeriod,
                    repeatDay: list[0].repeatDay,
                    showEndTime: list[0].showEndTime,
                    showStartTime: list[0].showStartTime
                };
                obj.dateValue = obj.showStartTime ? [moment(obj.showStartTime), moment(obj.showEndTime)] : [];
                list.forEach((item, i) => {
                    const res = reflectMap(data, item);
                    res.url = item.imageUrl;
                    obj = Object.assign(obj, this.getFormData(i, res));
                    rules = Object.assign(rules, this.getRules(i));
                    arr.push(i);
                });

                this.form = obj;
                this.rules = rules;
                this.boxList = arr;
            }
            this.initChange();
            this.$nextTick(() => {
                this.$refs.formBox?.clearValidate();
            });

            setTimeout(() => {
                this.isInit = false;
            }, 500);
        },
        // 回调
        handleProduct(opt) {
            this.form[`gridList${this._curIndex}`] = opt.rows;
            this.form[`productSerialNumber${this._curIndex}`] = opt.rows[0]?.product?.serialNumber || '';
            this.form[`productSku${this._curIndex}`] = opt.rows[0]?.id || '';
            this.$refs[`pageUrl${this._curIndex}`]?.[0].onFieldChange();
        },
        // 选择商品
        handleSelect(i) {
            this._curIndex = i;
            this.$refs.selectProduct.onShow(this.form[`gridList${this._curIndex}`]);
        },
        // 删除表格数据
        handleProductChange(list, i) {
            this.form[`productSerialNumber${i}`] = list[0]?.product?.serialNumber || '';
            this.form[`productSku${i}`] = list[0]?.id || '';
            this.$refs[`pageUrl${i}`]?.[0].onFieldChange();
        },
        // 更新自定义类型
        handleChangeCustomType(val, i) {
            this.form[`customPageType${i}`] = this.map.customList.find(r => r.value === val)?.type || '';
        },
        // 加载详情
        async loadImageInfo() {
            this.initData(this.current.children || [], this.current.name);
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
@import 'common/style/static.scss';

.m-resource-info {

    .btn {
        margin-bottom: 12px;
    }

    .order-no {
        font-weight: bold;
        font-size: 14px;
        position: absolute;
        right: 12px;
        top: 8px;
    }

    .image-box {
        width: 100%;
        height: 40px;
        overflow: hidden;

        .img {
            height: 100%;
            cursor: pointer;
        }
    }

    .title {
        height: 48px;

        .desc {
            font-size: $fs14;
            color: $gray-light;
        }
    }

    .content-box {
        margin-bottom: 20px;
        position: relative;
        border: 1px solid $white-light;
        border-radius: 5px;
        padding: 12px;
    }
}
</style>
