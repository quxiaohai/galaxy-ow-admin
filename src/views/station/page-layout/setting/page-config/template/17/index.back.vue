<template>
    <div class="template-17-box">
        <form-box ref="formBox" class="_small" :form="form" :rules="rules">
            <div class="scroll-view" ref="scrollView" :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="模块名称" prop="name">
                        <a-input allow-clear v-model="current.name" placeholder="最多30个字" :max-length="30"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1 top">
                    <a-form-model-item label="按钮显示价格" prop="showBtnPrize">
                        <a-radio-group v-model="form.showBtnPrize">
                            <a-radio :value="1">是</a-radio>
                            <a-radio :value="0">否</a-radio>
                        </a-radio-group>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="按钮文案" prop="btnText">
                        <a-input
                            allow-clear
                            v-model="form.btnText"
                            :max-length="10"
                            placeholder="请输入(限制10字)"
                        ></a-input>
                    </a-form-model-item>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        按钮文字颜色
                        <span class="dark">（{{ form.btnColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.btnColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.btnColor" />
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        按钮背景颜色
                        <span class="dark">（{{ form.bgColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.bgColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.bgColor" />
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        了解更多文案颜色
                        <span class="dark">（{{ form.moreColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.moreColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.moreColor" />
                        </a-dropdown>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        了解更多背景颜色
                        <span class="dark">（{{ form.moreBgColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.moreBgColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.moreBgColor" />
                        </a-dropdown>
                    </div>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="" ref="productList" prop="productList">
                        <a-button type="primary" class="btn" @click="handleSelect"> 选择商品 </a-button>
                        <a-table
                            class="table-box"
                            v-if="form"
                            :columns="productColumns"
                            row-key="id"
                            size="middle"
                            :data-source="form.productList"
                            :pagination="false"
                            bordered
                        >
                            <template slot="product" slot-scope="text, obj">
                                <div class="product-info flex-left">
                                    <div v-if="obj.thumbnailUrl" class="image-box">
                                        <media-show :url="obj.thumbnailUrl" class="img" />
                                    </div>
                                    <div>
                                        <div class="gray">ID: {{ obj.id }}</div>
                                        <div>{{ obj.internalName }}</div>
                                    </div>
                                </div>
                            </template>
                            <template slot="showMore" slot-scope="text, record">
                                <a-radio-group v-model="record.showMore">
                                    <a-radio :value="1">是</a-radio>
                                    <a-radio :value="0">否</a-radio>
                                </a-radio-group>
                            </template>
                            <template slot="moreText" slot-scope="text, record">
                                <div>
                                    <a-input
                                        v-model="record.moreText"
                                        allow-clear
                                        :max-length="4"
                                        placeholder="最多4个字符"
                                    ></a-input>
                                </div>
                            </template>
                            <template slot="moreLink" slot-scope="text, record">
                                <div class="moreLink">
                                    <page-link ref="resource" v-model="record.moreLink" />
                                </div>
                            </template>
                            <template slot="action" slot-scope="text, record, index">
                                <template v-if="index > 0">
                                    <a class="_link" @click="handleMove(record, index, -1)">上移</a>
                                    <a-divider type="vertical"></a-divider>
                                </template>
                                <template v-if="index < form.productList.length - 1">
                                    <a class="_link" @click="handleMove(record, index, 1)">下移</a>
                                    <a-divider type="vertical"></a-divider>
                                </template>
                                <a-popconfirm title="确定要删除吗?" @confirm="() => handleDelete(record)">
                                    <a class="_link">删除</a>
                                </a-popconfirm>
                            </template>
                        </a-table>
                    </a-form-model-item>
                </div>
            </div>
        </form-box>
        <select-product ref="selectProduct" @select="handleProduct" />
    </div>
</template>

<script>
import clone from 'lib/json/clone';
import { bind, unbind } from 'lib/comp/bus';
import colorPicker from 'common/plugin/color-picker/components/Sketch';
import dataComparison from 'common/util/data-comparison';
import selectProduct from 'common/components/select-product';
import { isArray } from 'lib/util/dataType';
import mediaShow from 'common/components/media-show';
import pageLink from '../../_components/page-link';

export default {
    name: 'template-17',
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
                showBtnPrize: [{ required: true, message: '请选择是否按钮显示价格' }],
                btnText: [{ required: true, message: '请输入按钮文案' }],
                btnColor: [{ required: true, message: '请输入按钮颜色' }],
                bgColor: [{ required: true, message: '请输入按钮背景颜色' }],
                moreColor: [{ required: true, message: '请输入了解更多文案颜色' }],
                moreBgColor: [{ required: true, message: '请输入了解更多背景颜色' }]
            },
            currentAddIndex: 0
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
        colorPicker,
        selectProduct,
        mediaShow,
        pageLink
    },
    watch: {
        selected() {
            this.initData();
        }
    },
    computed: {
        productColumns() {
            return [
                {
                    title: '商品信息',
                    dataIndex: 'id',
                    scopedSlots: { customRender: 'product' },
                    width: 120
                },
                {
                    title: '是否显示了解更多',
                    dataIndex: 'showMore',
                    scopedSlots: { customRender: 'showMore' },
                    width: 80
                },
                {
                    title: '了解更多文案',
                    dataIndex: 'moreText',
                    scopedSlots: { customRender: 'moreText' },
                    width: 120
                },
                {
                    title: '了解更多链接',
                    dataIndex: 'moreLink',
                    scopedSlots: { customRender: 'moreLink' },
                    width: 120
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    scopedSlots: { customRender: 'action' },
                    width: 120,
                    fixed: 'right'
                }
            ];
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
        },
        form() {
            return this.current.children?.[0] || {};
        }
    },
    methods: {
        initData() {
            if (this.current.children.length === 0) {
                this.current.children.push({
                    productList: [],
                    showBtnPrize: 0,
                    btnText: '立即购买',
                    btnColor: '#ffffff',
                    bgColor: '#0050D7',
                    moreColor: '#0C43A5',
                    moreBgColor: '#e3edff'
                });
            }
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
                this.current.id === oldId &&
                this.current.status === 'change' &&
                !this.current.change &&
                this._cache_data
            ) {
                this.current.change = !dataComparison(this.current, this._cache_data);
            }

            if (this.$refs.scrollView) {
                this.$refs.scrollView.scrollTop = 0;
            }
        },
        handleDelBox(item, index) {
            this.current.children.splice(index, 1);
            const order = item.order || [];
            const pageInfo = this.$store.state.pageConfig;
            pageInfo.sections = pageInfo.sections.filter((item) => !order.includes(item.id));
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
        },
        /// 获取所有不可选商品的列表
        getAllDisabledProductList() {
            const list = this.form.productList || [];
            let result = [];
            list.forEach((ps) => {
                if (isArray(ps)) result = [...result, ...ps];
            });
            console.error(result);
            return result;
        },
        /// 获取商品的图片地址
        getProductImg(product) {
            return product?.attachmentList?.[0]?.uri;
        },
        // 选择商品
        handleSelect() {
            const list = this.form.productList;
            if (this.isEdit) {
                this.$refs.selectProduct.onShow(list);
            } else {
                this.$refs.selectProduct.onShow(list, 'id', list);
            }
        },
        // 上移下移
        handleMove(obj, index, type) {
            const list = this.form.productList;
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
        handleDelete(obj) {
            this.form.productList = this.form.productList.filter((item) => item.id !== obj.id);
        },
        // 回调
        handleProduct(opt) {
            const rows = clone(opt.rows);
            const map = {},
                rowMap = {};
            const list = [];
            rows.forEach((item) => {
                rowMap[item.id] = true;
            });
            this.form.productList.forEach((item) => {
                map[item.id] = true;
                if (rowMap[item.id]) {
                    list.push(item);
                }
            });
            rows.forEach((item) => {
                item.discountedPrice = 0;
                if (!map[item.id]) {
                    list.push({
                        id: item.id,
                        thumbnailUrl: item.thumbnailUrl,
                        internalName: item.internalName,
                        productSerialNumber: item.serialNumber,
                        moreLink: item.moreLink,
                        showMore: item.showMore || 0,
                        moreText: item.moreText || '了解更多'
                    });
                }
            });

            this.form.productList = list;
            this.$refs.productList?.onFieldChange();
        },
        // 加载商品
        handleLoadProduct({ rows }) {
            rows = clone(rows);
            const map = {},
                rowMap = {};
            const list = [];
            rows.forEach((item) => {
                rowMap[item.id] = true;
            });
            this._current.productList.forEach((item) => {
                map[item.id] = true;
                if (rowMap[item.id]) {
                    list.push(item);
                }
            });
            rows.forEach((item) => {
                if (!map[item.id]) {
                    list.push({
                        thumbnailUrl: item.thumbnailUrl,
                        internalName: item.internalName,
                        productSerialNumber: item.serialNumber,
                        price: item.skuList?.[0]?.price || 0,
                        id: item.id,
                        showTag1: '',
                        showTag2: '',
                        showType: false,
                        sort: 0
                    });
                }
            });
            this._current.productList = list;
        }
    }
};
</script>
<style lang="scss" scoped>
@import 'common/style/static';

.template-17-box {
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
            width: 320px;

            &.ant-form-item-label {
                width: 100px !important;
            }
        }

        &.tab-item {
            ::v-deep {
                .ant-form-item-with-help {
                    margin-bottom: 6px;

                    .ant-form-explain {
                        margin-top: 2px;
                        line-height: 1.8;
                    }
                }

                .ant-form-item .ant-col {
                    width: 100%;

                    .ant-form-item-children {
                        display: flex;
                    }

                    &.ant-form-item-label {
                        width: 0 !important;
                    }
                }
            }
        }
    }

    .fill {
        width: 100% !important;
    }

    .table-box {
        width: 420px !important;
        ::v-deep .ant-table-scroll {
            overflow-x: auto;
        }
        .product-info {
            .image-box {
                min-width: 40px;
                height: 40px;
                overflow: hidden;
                margin-right: 8px;

                .img {
                    height: 100%;
                    cursor: pointer;
                }
            }

            .gray {
                font-size: $fs12;
                color: $gray-light;
            }
        }
    }
}
</style>
