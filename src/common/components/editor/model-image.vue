<template>
    <a-drawer title="图片设置" placement="right" width="800" :visible="visible" @close="handleClose">
        <form-box class="_drawer">
            <div class="_cols1">
                <a-form-model-item label="设置宽度">
                    <a-input
                        style="width: 120px"
                        v-model.number="form.width"
                        placeholder="请输入"></a-input>
                    <a-select style="width: 60px" v-model="form.unit">
                        <a-select-option value="%">%</a-select-option>
                        <a-select-option value="px">px</a-select-option>
                    </a-select>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="是否换行">
                    <a-radio-group :disabled="form.center === 1" v-model="form.lineBreak">
                        <a-radio :value="1">是</a-radio>
                        <a-radio :value="0">否</a-radio>
                    </a-radio-group>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="是否居中">
                    <a-radio-group v-model="form.center">
                        <a-radio :value="1">是</a-radio>
                        <a-radio :value="0">否</a-radio>
                    </a-radio-group>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="跳转位置">
                    <a-select
                        v-model="form.type">
                        <a-select-option v-for="(item, i) in map.typeList" :key="i" :value="item.value">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-model-item>
            </div>
            <div class="_cols1" v-if="form.type === 1">
                <a-form-model-item label="选择商品">
                    <a-button type="primary" style="margin-bottom: 20px" @click="handleSelect">选择商品</a-button>
                    <product-grid v-model="gridList"/>
                </a-form-model-item>
            </div>
            <div class="_cols1" v-else-if="form.type === 6">
                <a-form-model-item label="商品分类">
                    <a-select v-model="form.productTypeId" placeholder="请选择">
                        <a-select-option value="">请选择</a-select-option>
                        <a-select-option v-for="(item, i) in map.productTypeList" :key="i" :value="item.value">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-model-item>
            </div>
            <div class="_cols1" v-else-if="form.type === 2">
                <a-form-model-item label="以旧换新活动">
                    <a-select
                        v-model="form.tradeId" placeholder="请选择">
                        <a-select-option value="">请选择</a-select-option>
                        <a-select-option v-for="(item, i) in map.tradeList" :key="i" :value="item.value">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-model-item>
            </div>
            <div class="_cols1" v-else-if="form.type === 5">
                <a-form-model-item label="定制页面">
                    <a-select v-model="form.path" placeholder="请选择">
                        <a-select-option value="">请选择</a-select-option>
                        <a-select-option v-for="(item, i) in map.pageList" :key="i" :value="item.value">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-model-item>
            </div>
            <div class="_cols1" v-else-if="form.type === 7">
                <a-form-model-item label="自定义页面">
                    <a-select v-model="form.pageId" placeholder="请选择">
                        <a-select-option value="">请选择</a-select-option>
                        <a-select-option v-for="(item, i) in map.customList" :key="i" :value="item.value">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-model-item>
            </div>
            <div class="_cols1" v-else-if="form.type === 3">
                <a-form-model-item label="设置网址">
                    <a-input
                        allow-clear
                        v-model="form.link"
                        :max-length="120"
                        placeholder="请输入网址"
                    ></a-input>
                </a-form-model-item>
            </div>
            <template v-else-if="form.type === 4">
                <div class="_cols1">
                    <a-form-model-item label="小程序APPID">
                        <a-input
                            allow-clear
                            v-model="form.appId"
                            :max-length="30"
                            placeholder="请输入小程序APPID"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="小程序路径">
                        <a-input
                            allow-clear
                            v-model="form.appPath"
                            :max-length="100"
                            placeholder="不填默认首页"
                        ></a-input>
                    </a-form-model-item>
                </div>
            </template>
            <div class="btn-group flex-left">
                <a-button type="primary" @click="handleSubmit">设置</a-button>
                <a-button class="_reset" @click="handleClose">取消</a-button>
            </div>
        </form-box>
        <select-product @select="handleProduct" select-type="radio" ref="selectProduct"/>
    </a-drawer>
</template>

<script>
import productGrid from 'common/components/product-grid';
import selectProduct from 'common/components/select-product-sku';
import productConvert from 'common/util/product-convert';
import formMixin from 'common/mixins/form';
import query from 'lib/json/query';
import { APPLET_ID_MAP } from 'common/util/enum-map';

export default {
    name: 'model-image',
    components: {
        productGrid,
        selectProduct
    },
    mixins: [formMixin],
    data() {
        return {
            visible: false,
            gridList: [],
            map: {
                typeList: [
                    { label: '商品详情页', value: 1 },
                    { label: '以旧换新', value: 2 },
                    { label: '定制页面', value: 5 },
                    { label: '站外网址', value: 3 },
                    { label: '商品分类', value: 6 },
                    { label: '自定义页面', value: 7 },
                    { label: '跳转其它小程序', value: 4 },
                    { label: '无', value: 0 }
                ],
                tradeList: [],
                customList: [],
                pageList: [],
                productTypeList: []
            },
            form: {}
        };
    },
    watch: {
        'form.center'(v) {
            if (v === 1) {// 居中必换行
                this.form.lineBreak = 1;
            }
        }
    },
    mounted() {
        this.loadTradeList();
        this.loadPageList();
        this.loadCustomList();
        this.loadProductTypeList();
    },
    methods: {
        showDrawer(node) {
            this.visible = true;
            this._node = node;
            this.gridList = [];
            const sty = node.getAttribute('style').replace(/%/g, '%25');
            const obj = query.parse(sty, ';', ':');

            this.form = {
                width: obj.width ? parseFloat(obj.width) : '',
                unit: obj.width?.includes('%') ? '%' : 'px',
                lineBreak: obj.display?.trim() === 'block' ? 1 : 0,
                center: obj.margin?.includes('auto') ? 1 : 0,
                type: 0,
                tradeId: '',
                appId: '',
                appPath: '',
                pageId: '',
                productTypeId: '',
                url: '',
                link: '',
                path: ''
            };

            if (this.form.center === 1) {
                this.form.lineBreak = 1;
            }

            const parent = node.parentNode;
            if (parent?.tagName.toLocaleLowerCase() === 'a') {
                const str = parent.href?.split('?').slice(1).join('?') || '';
                const params = query.parse(str);

                if (params.type === 'trade') {// 以旧换新
                    this.form.type = 2;
                    this.form.tradeId = parseInt(params.tradeId) || '';
                } else if (params.type === 'detail') {// 详情
                    this.form.type = 1;
                    this.loadProductInfo(params.serialNumber, params.skuId);
                } else if (params.type === 'classify') {// 商品分类
                    this.form.type = 6;
                    this.form.productTypeId = parseInt(params.productTypeId) || '';
                } else if (params.type === 'inner') {// 定制页面
                    this.form.type = 5;
                    if (str.includes('%2F')) {
                        this.form.path = encodeURIComponent(params.path);
                    } else {
                        this.form.path = params.path;
                    }
                } else if (params.type === 'custom') {// 自定义页面
                    this.form.type = 7;
                    this.form.pageId = parseInt(params.pageId) || '';
                } else if (params.type === 'applet') {// 小程序
                    this.form.type = 4;
                    if (params.applet) {// 兼容旧的配置
                        this.form.appId = APPLET_ID_MAP[params.applet] || '';
                        this.form.appPath = '';
                    } else {
                        this.form.appId = params.appId;
                        this.form.appPath = params.appPath || '';
                    }
                } else {
                    this.form.type = 3;
                    this.form.link = parent.href;
                }
            }
        },
        // 加载以旧换新页面
        async loadTradeList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.tradeInList, {
                    params: {
                        pageSize: 1000,
                        pageNo: 1
                    }
                })
            );

            if (err) {
                return false;
            }

            this.map.tradeList = res.data.list.map(r => {
                return {
                    label: r.name,
                    value: r.id
                };
            });
        },
        // 加载定制页面
        async loadPageList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.getAllPage)
            );

            if (err) {
                return false;
            }

            this.map.pageList = res.data.map(r => {
                return {
                    label: r.name,
                    value: r.h5Path
                };
            });
        },
        // 加载自定义列表
        async loadCustomList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.customListAll)
            );

            if (err) {
                return false;
            }

            this.map.customList = res.data?.map(r => {
                return {
                    label: r.name,
                    value: r.id,
                    type: r.type
                };
            });
        },
        // 加载商品分类
        async loadProductTypeList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.listForProductList)
            );

            if (err) {
                return false;
            }

            this.map.productTypeList = res.data?.filter(r => r.type === 3)?.map(r => {
                return {
                    label: r.resourceName,
                    value: r.id
                };
            });
        },
        // 回调
        handleProduct(opt) {
            this.gridList = opt.rows;
        },
        // 选择商品
        handleSelect() {
            this.$refs.selectProduct.onShow(this.gridList);
        },
        handleClose() {
            this.visible = false;
        },
        // 加载商品详情
        async loadProductInfo(serialNumber, skuId) {

            if (!serialNumber) {
                return false;
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.listBySerialNumbers, {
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

            this.gridList = productConvert(list);
        },
        /**********
         * 提交表单
         */
        async handleSubmit() {
            // 设置宽度
            let arr = this._node.getAttribute('style')?.split(';')?.filter(r => !!r && r.indexOf('width') === -1 && r.indexOf('height') === -1) || [];
            if (!isNaN(this.form.width) && this.form.width > 0) {
                arr.push(`width: ${this.form.width + this.form.unit}`);
            }

            // 设置居中
            arr = arr.filter(r => !!r && r.indexOf('margin') === -1 && r.indexOf('display') === -1);
            if (this.form.center === 1) {
                arr.push('margin: 0 auto', 'display: block');
            }

            // 设置换行
            arr = arr.filter(r => !!r && r.indexOf('display') === -1);
            if (this.form.lineBreak === 1) {
                arr.push('display: block');
            }

            this._node.setAttribute('style', arr.join(';'));

            const setImageLink = (url, isUrl) => {
                const node = this._node;
                const parent = node.parentNode;
                if (parent?.tagName.toLocaleLowerCase() === 'a') {
                    if (url) {
                        const link = isUrl ? url : `/proxy?${url}`;
                        parent.href = link;
                        parent.setAttribute('data-mce-href', link);
                    } else {
                        parent.parentNode?.replaceChild(node, parent);
                    }
                } else if (url) {
                    const a = document.createElement('a');
                    if (isUrl) {
                        a.href = url;
                        a.innerHTML = node.outerHTML;
                    } else {
                        a.className = '__applet__';
                        a.href = `/proxy?${url}`;
                        a.innerHTML = node.outerHTML + '<i class="__applet__icon__ iconfont icon-applet"></i>';
                    }

                    node.parentNode.replaceChild(a, node);
                }
            };

            // 设置详情
            if (this.form.type === 0) {
                setImageLink(null);
            } else if (this.form.type === 1) {
                if (this.gridList.length > 0) {
                    const obj = this.gridList[0];
                    setImageLink(`type=detail&serialNumber=${obj.product.serialNumber}&skuId=${obj.id}`);
                } else {
                    setImageLink(null);
                }
            } else if (this.form.type === 2) {// 设置以旧换新
                if (this.form.tradeId !== '') {
                    setImageLink(`type=trade&tradeId=${this.form.tradeId}`);
                } else {
                    setImageLink(null);
                }
            } else if (this.form.type === 4) {// 设置其它小程序
                if (this.form.appId !== '') {
                    setImageLink(`type=applet&appId=${this.form.appId}&appPath=${this.form.appPath}`);
                } else {
                    setImageLink(null);
                }
            } else if (this.form.type === 5) {// 设置定制页面
                if (this.form.path !== '') {
                    setImageLink(`type=inner&path=${this.form.path}`);
                } else {
                    setImageLink(null);
                }
            } else if (this.form.type === 6) {// 设置商品分类
                if (this.form.productTypeId !== '') {
                    setImageLink(`type=classify&productTypeId=${this.form.productTypeId}`);
                } else {
                    setImageLink(null);
                }
            } else if (this.form.type === 7) {// 设置自定义页面
                if (this.form.pageId !== '') {
                    const pageType = this.map.customList.find(r => r.value === this.form.pageId)?.type;
                    setImageLink(`type=custom&pageId=${this.form.pageId}&pageType=${pageType}`);
                } else {
                    setImageLink(null);
                }
            } else if (this.form.type === 3) {// 设置自定义页面
                if (this.form.link !== '') {
                    setImageLink(this.form.link, true);
                } else {
                    setImageLink(null);
                }
            }

            this.$emit('change');

            this.handleClose();
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.btn-group {
    padding-left: 100px;
}
</style>
