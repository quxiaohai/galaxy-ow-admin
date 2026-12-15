<template>
    <div>
        <div class="_cols1">
            <a-form-model-item label="落地页" prop="pageType">
                <a-select v-model="form.pageType" @change="handleChange">
                    <a-select-option
                        v-for="item in map.typeList"
                        :key="item.value"
                        :value="item.value">
                        {{ item.label }}
                    </a-select-option>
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
                ></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols1" v-else-if="form.pageType === 3">
            <a-form-model-item label="选择商品" ref="pageUrl"
                               prop="productSerialNumber">
                <a-button type="primary" class="btn" @click="handleSelect">选择商品</a-button>
                <product-grid v-model="form.gridList"
                              @change="handleProductChange" />
            </a-form-model-item>
        </div>
        <div class="_cols1" v-else-if="form.pageType === 4">
            <a-form-model-item label="自定义页面" ref="pageUrl" prop="customPageId">
                <a-select
                    @change="handleChangeCustomType($event)"
                    v-model="form.customPageId"
                    placeholder="请选择">
                    <a-select-option value="">请选择</a-select-option>
                    <a-select-option v-for="(item, i) in map.customList" :key="i"
                                     :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1" v-else-if="form.pageType === 5">
            <a-form-model-item label="以旧换新活动" ref="pageUrl" prop="activityId">
                <a-select
                    v-model="form.activityId"
                    placeholder="请选择">
                    <a-select-option value="">请选择</a-select-option>
                    <a-select-option v-for="(item, i) in map.tradeList" :key="i"
                                     :value="item.value">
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
                    <a-select-option v-for="(item, i) in map.productTypeList" :key="i"
                                     :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between" v-else-if="form.pageType === 7">
            <a-form-model-item label="小程序APPID" ref="pageUrl" prop="appletId">
                <a-input
                    allow-clear
                    v-model="form.appletId"
                    :max-length="30"
                    placeholder="请输入小程序APPID"
                ></a-input>
            </a-form-model-item>
            <a-form-model-item label="小程序路径">
                <a-input
                    allow-clear
                    v-model="form.appletPath"
                    :max-length="100"
                    placeholder="不填默认首页"
                ></a-input>
            </a-form-model-item>
        </div>
        <select-product @select="handleProduct" select-type="radio" ref="selectProduct" />
    </div>
</template>

<script>
import selectProduct from 'common/components/select-product-sku.vue';
import productGrid from 'common/components/product-grid.vue';
import productConvert from 'common/util/product-convert';

const _landMap = {
    productMap: {}
};

export default {
    name: 'land-page',
    components: { productGrid, selectProduct },
    props: {
        landForm: Object
    },
    inject: ['pageConfig'],
    model: {
        prop: 'landForm',
        event: 'change'
    },
    watch: {
        form: {
            deep: true,
            handler(v) {
                const keys = Object.keys(this.landForm) || [];
                keys.forEach((key) => {
                    if (key !== 'pageType' && key !== 'pageUrl') {
                        v[key] = this.landForm[key];
                    }
                });
                this.$emit('change', v);
            }
        },
        landForm(v) {
            this.form = Object.assign(this.form, v);
            if (this.form.pageType === 3) {
                if (!this.form.jsonData || !this.form.jsonData.productList || !this.form.jsonData.productList.length) {
                    this.form.jsonData = {
                        ...(this.landForm.jsonData || {}),
                        couponList: [],
                        productList: []
                    };
                    this.loadProductInfo(this.form.productSerialNumber, this.form.productSku);
                } else {
                    this.form.gridList = this.form.jsonData.productList;
                }
            }
        }
    },
    data() {
        return {
            form: {
                pageType: 1,
                pageUrl: '',
                productSerialNumber: '',
                productSku: '',
                customPageId: '',
                activityId: '',
                productTypeId: '',
                appletId: '',
                appletPath: '',
                activityIds: [],
                gridList: [],
                jsonData: {
                    ...(this.landForm.jsonData || {}),
                    couponList: [],
                    productList: []
                },
                ...this.landForm
            }
        };
    },
    mounted() {
        this.$emit('change', { ...this.form });
    },
    computed: {
        map() {
            return this.pageConfig.map;
        }
    },
    methods: {
        handleChange() {
            this.$nextTick(() => {
                const pageType = this.form.pageType;
                if (pageType === 0 && this.form) {
                    this.form.pageUrl = '';
                }
                const pageUrl = this.$refs.pageUrl;
                pageUrl && pageUrl?.onFieldChange();
            });
        },
        // 选择商品
        handleSelect() {
            this.$refs.selectProduct.onShow(this.form.gridList);
        },
        // 商品回调
        handleProduct(opt) {
            this.form.gridList = opt.rows;
            this.form.jsonData.productList = opt.rows;
            this.form.productSerialNumber = opt.rows[0]?.product?.serialNumber || '';
            this.form.productSku = opt.rows[0]?.id || '';
            this.$refs.pageUrl?.onFieldChange();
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
        },
        // 加载商品详情
        async loadProductInfo(serialNumber, skuId) {

            if (_landMap.productMap[serialNumber + '-' + skuId]) {
                this.form.gridList = _landMap.productMap[serialNumber + '-' + skuId];
                return false;
            }

            if (!serialNumber || this.form?.gridList?.length > 0) {
                return false;
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.lock.get(this.$api.listBySerialNumbers, {
                    params: {
                        serialNumbers: serialNumber
                    }
                })
            );

            if (err) {
                return false;
            }

            const list = res.data?.map(item => {
                item.skuList = item.skuList.filter(r => r.id === parseInt(skuId));
                return item;
            });

            this.form.gridList = productConvert(list);
            this.form.jsonData.productList = productConvert(list);
            _landMap.productMap[serialNumber + '-' + skuId] = this.form.gridList;
        }
    }
};
</script>

<style lang="scss" scoped>
::v-deep .m-form-box {
    padding: 0;
}

::v-deep ._cols1 .ant-form-item .ant-col {
    width: 100%;
}
</style>
