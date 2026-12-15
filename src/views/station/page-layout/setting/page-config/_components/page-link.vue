<template>
    <div>
        <div class="_cols1">
            <a-form-model-item label="落地页" prop="pageType">
                <a-select v-model="form.pageType" @change="handleVerifyRule">
                    <a-select-option
                        v-for="item in map.typeList"
                        :key="item.value"
                        :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                    <template v-if="extraList.length > 0">
                        <a-select-option v-for="item in extraList" :key="item.value" :value="item.value">
                            {{ item.label }}
                        </a-select-option>
                    </template>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1" v-if="form.pageType === 1 || form.pageType === 2">
            <a-form-model-item label="设置网址" ref="pageUrl" prop="pageUrl">
                <a-select
                    v-model="form.pageUrl"
                    v-if="form.pageType === 1">
                    <a-select-option value="">请选择</a-select-option>
                    <a-select-option v-for="(item, i) in map.pageList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
                <a-input
                    v-else-if="form.pageType === 2"
                    allow-clear
                    v-model="form.pageUrl"
                    :max-length="120"
                    placeholder="请输入网址"
                    @input="handleVerify('pageUrl')"
                ></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols1" v-else-if="form.pageType === 3 || form.pageType === 9">
            <a-form-model-item label="选择商品" ref="pageUrl" prop="productSerialNumber">
                <a-button type="primary" class="btn" @click="handleSelect">选择商品</a-button>
                <product-show v-model="form.gridList" @change="handleProductChange($event)"/>
            </a-form-model-item>
        </div>
        <div class="_cols1" v-else-if="form.pageType === 4">
            <a-form-model-item label="自定义页面" ref="pageUrl" prop="customPageId">
                <a-select
                    @change="handleChangeCustomType($event)"
                    v-model="form.customPageId"
                    placeholder="请选择">
                    <a-select-option value="">请选择</a-select-option>
                    <a-select-option v-for="(item, i) in map.customList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1" v-if="form.pageType === 5 || form.pageType === 9">
            <a-form-model-item label="以旧换新活动" ref="pageUrl" prop="activityId">
                <a-select
                    v-model="form.activityId"
                    placeholder="请选择">
                    <a-select-option value="">请选择</a-select-option>
                    <a-select-option v-for="(item, i) in map.tradeList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1" v-else-if="form.pageType === 6">
            <a-form-model-item label="商品分类" ref="pageUrl" prop="productTypeId">
                <a-select
                    v-model="form.productTypeId"
                    placeholder="请选择">
                    <a-select-option value="">请选择</a-select-option>
                    <a-select-option v-for="(item, i) in map.productTypeList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <template v-else-if="form.pageType === 7">
            <div class="_cols1">
                <a-form-model-item label="小程序APPID" ref="pageUrl" prop="appletId">
                    <a-input
                        allow-clear
                        v-model="form.appletId"
                        :max-length="30"
                        @input="handleVerify('pageUrl')"
                        placeholder="请输入小程序APPID"
                    ></a-input>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="小程序路径">
                    <a-input
                        allow-clear
                        v-model="form.appletPath"
                        :max-length="100"
                        placeholder="不填默认首页"
                    ></a-input>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="APP跳转地址">
                    <a-input
                        allow-clear
                        v-model="form.pageUrl"
                        :max-length="120"
                        placeholder="请输入地址"
                    ></a-input>
                </a-form-model-item>
            </div>
        </template>
        <select-product @select="handleProduct" select-type="radio" ref="selectProduct"/>
    </div>
</template>

<script>
import selectProduct from 'common/components/select-product-sku';
import productShow from './product-show';
import reflectMap from 'common/util/reflect-map';
import { pageLinkData } from './form-data';
import dataComparison from 'common/util/data-comparison';
import clone from 'lib/json/clone';
import Template6 from 'views/station/page-layout/setting/page-config.backup/template/6/index.vue';

export default {
    name: 'page-link',
    inject: ['pageConfig'],
    props: {
        current: Object,
        extraList: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    components: {
        Template6,
        selectProduct,
        productShow
    },
    data() {
        return {
            form: {
                ...pageLinkData
            }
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
    computed: {
        map() {
            return this.pageConfig.map;
        }
    },
    methods: {
        // 显示
        async initData(info, isComparison) {
            const newData = reflectMap(clone(pageLinkData), info);
            if (isComparison) {
                if (dataComparison(this.form, newData)) {
                    return false;
                }
            }
            Object.assign(this.form, newData);
        },
        handleVerify(field) {
            clearTimeout(this._verify);
            this._verify = setTimeout(() => {
                this.$refs[field]?.onFieldChange();
            }, 220);
        },
        // 验证
        handleVerifyRule() {
            this.$nextTick(() => {
                const pageType = this.form.pageType;
                if (pageType === 0 && this.form) {
                    this.form.pageUrl = '';
                }
                this.handleVerify('pageUrl');
            });
        },
        // 回调
        handleProduct(opt) {
            this.form.gridList = opt.rows;
            this.form.productSerialNumber = opt.rows[0]?.product?.serialNumber || '';
            this.form.productSku = opt.rows[0]?.id || '';
            this.$refs.pageUrl?.onFieldChange();
        },
        // 选择商品
        handleSelect() {
            this.$refs.selectProduct.onShow(this.form.gridList);
        },
        // 删除表格数据
        handleProductChange(list) {
            this.form.productSerialNumber = list[0]?.product?.serialNumber || '';
            this.form.productSku = list[0]?.id || '';
            this.$refs.pageUrl?.onFieldChange();
        },
        // 更新自定义类型
        handleChangeCustomType(val) {
            this.form.customPageType = this.map.customList.find(r => r.value === val)?.type || '';
        }
    }
};
</script>
