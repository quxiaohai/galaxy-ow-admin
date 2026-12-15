<template>
    <div class="product-list-page flex-between-top" v-if="initPage">
        <device-preview />
        <div class="page-content flex-top" :class="`theme-${pageInfo.themeType}`" :style="boxStyle">
            <module-menu ref="menu" :style="boxStyle" />
            <div class="content-box">
                <div class="banner-box flex-between">
                    <a-button icon="mobile" />
                    <div class="btn-group">
                        <a-button @click="handlePreview">预览</a-button>
                        <a-button @click="handleSave" type="primary">保存</a-button>
                    </div>
                </div>
                <component v-if="moduleName" ref="component" :is="moduleName" />
                <div :style="emptyStyle" class="empty-data flex-center" v-else>
                    <a-empty />
                </div>
            </div>
        </div>
        <a-modal :width="375" :title="pageName" v-model="visible" :footer="null" :mask="false">
            <iframe :src="h5Url" style="width: 375px; height: 600px; border: 0 none"></iframe>
        </a-modal>
    </div>
</template>

<script>
import devicePreview from './device';
import moduleMenu from './_components/module-menu';
import sectionList from './_components/section-list';
import template1 from './template/1';
import template2 from './template/2';
import template3 from './template/3';
import template4 from './template/4';
import template5 from './template/5';
import template6 from './template/6';
import template7 from './template/7';
import template8 from './template/8';
import template9 from './template/9';
import template10 from './template/10';
import template11 from './template/11';
import template12 from './template/12';
import template13 from './template/13';
import template14 from './template/14';
import template15 from './template/15';
import template16 from './template/16';
import template17 from './template/17';
import template18 from './template/18';
import template19 from './template/19';
import template20 from './template/20';
import template21 from './template/21';
import template22 from './template/22';
import template23 from './template/23';
import template24 from './template/24';
import template25 from './template/25';
import template26 from './template/26';
import template27 from './template/27';
import template28 from './template/28';
import template29 from './template/29';
import { fire } from 'lib/comp/bus';
import { getJSON } from 'common/util/utils';
import { PRODUCT_PAGE_CONFIG } from 'common/util/constant';
import { PAGE_CONFIG_SECTIONS } from 'common/util/enum-map';
import storage from 'lib/util/storage';
import clone from 'lib/json/clone';
import { isArray, isObject, isString } from 'lib/util/dataType';

export default {
    name: 'page-layout-setting-page-config',
    components: {
        devicePreview,
        moduleMenu,
        sectionList,
        template1,
        template2,
        template3,
        template4,
        template5,
        template6,
        template7,
        template8,
        template9,
        template10,
        template11,
        template12,
        template13,
        template14,
        template15,
        template16,
        template17,
        template18,
        template19,
        template20,
        template21,
        template22,
        template23,
        template24,
        template25,
        template26,
        template27,
        template28,
        template29
    },
    provide() {
        return {
            pageConfig: this
        };
    },
    data() {
        return {
            pageId: this.$route.params.id,
            isInit: false,
            visible: false,
            initPage: true,
            h5Url: null,
            isChangeTrim: false,
            map: {
                typeList: [
                    { label: '无', value: 0 },
                    { label: '定制页面', value: 1 },
                    { label: '站外网址', value: 2 },
                    { label: '商品详情页', value: 3 },
                    { label: '自定义页面', value: 4 },
                    { label: '以旧换新', value: 5 },
                    { label: '商品分类', value: 6 },
                    { label: '跳转其它小程序', value: 7 }
                ],
                customList: [],
                pageList: [],
                tradeList: [],
                productTypeList: []
            },
            // 原始数据
            originalData: [],
            // 原始缓存数据
            originalCacheData: [],
            pageName: '星途',
            pageKey: ''
        };
    },
    activated() {
        this.initPage = true;
        const obj = storage.session.get(PRODUCT_PAGE_CONFIG) || {};
        if (this.isInit && obj[this.pageId]) {
            const data = obj[this.pageId];
            this.pageInfo.sections = data.sections;
            this.pageInfo.selected = data.selected;
            this.pageInfo.blockSelected = data.blockSelected;
            this.pageInfo.pageType = data.pageType;
            this.originalData = data.originalData;
        }
    },
    deactivated() {
        const obj = storage.session.get(PRODUCT_PAGE_CONFIG) || {};
        obj[this.pageId] = {
            ...this.pageInfo,
            originalData: this.originalData
        };
        storage.session.set(PRODUCT_PAGE_CONFIG, obj);
        this.initPage = false;
    },
    mounted() {
        // this.loadPageList();
        // this.loadCustomList();
        // this.loadTradeList();
        // this.loadProductTypeList();
        this.loadResourceList();
        // this.initShowThemeType();
    },
    computed: {
        boxStyle() {
            const height = this.$store.state.screenHeight;
            return {
                height: height - 130 + 'px'
            };
        },
        emptyStyle() {
            const height = this.$store.state.screenHeight;
            return {
                height: height - 177 + 'px'
            };
        },
        pageInfo() {
            return this.$store.state.pageConfig;
        },
        moduleName() {
            const current = this.$store.getters.getPageConfigSelect;
            if (!current) {
                return null;
            }
            return 'template' + (current.type + 1);
        },
        screenWidth() {
            return this.$store.state.screenWidth;
        }
    },
    watch: {
        screenWidth() {
            this.initShowThemeType();
        }
    },
    methods: {
        initShowThemeType() {
            const width = document.getElementById('root-router-box').offsetWidth;
            if (width <= 1290) {
                this.pageInfo.themeType = 2;
            } else {
                this.pageInfo.themeType = 1;
            }
        },
        /*************
         * 格式化前后空格
         */
        formatFormData(current) {
            if (this.isChangeTrim) {
                return false;
            }
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                const formTrim = (obj) => {
                    if (isObject(obj)) {
                        Object.keys(obj).forEach((key) => {
                            if (isString(obj[key])) {
                                obj[key] = obj[key].trim();
                                this.isChangeTrim = true;
                            } else if (isObject(obj[key]) || isArray(obj[key])) {
                                formTrim(obj[key]);
                            }
                        });
                    } else if (isArray(obj)) {
                        obj.forEach((item) => {
                            formTrim(item);
                        });
                    }
                };

                formTrim(current);

                this.$nextTick(() => {
                    this.isChangeTrim = false;
                });
            }, 1000);
        },
        // 预览
        handlePreview() {
            this.visible = true;
            this.h5Url = `${process.env.ACTIVITY_URL}/pages/${this.pageKey}?v=${Date.now()}`;
        },
        // 加载定制页面
        async loadPageList() {
            const [res, err] = await this.$http.awaitTo(this.$http.get(this.$api.getAllPage));

            if (err) {
                return false;
            }

            this.map.pageList = res.data.map((r) => {
                return {
                    label: r.name,
                    value: r.h5Path
                };
            });
        },
        // 加载自定义列表
        async loadCustomList() {
            const [res, err] = await this.$http.awaitTo(this.$http.get(this.$api.customListAll));

            if (err) {
                return false;
            }

            this.map.customList = res.data?.map((r) => {
                return {
                    label: r.name,
                    value: r.id,
                    type: r.type
                };
            });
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

            this.map.tradeList = res.data.list.map((r) => {
                return {
                    label: r.name,
                    value: r.id
                };
            });
        },
        // 加载商品分类
        async loadProductTypeList() {
            const [res, err] = await this.$http.awaitTo(this.$http.get(this.$api.listForProductList));

            if (err) {
                return false;
            }

            this.map.productTypeList = res.data
                ?.filter((r) => r.type === 3)
                ?.map((r) => {
                    return {
                        label: r.resourceName,
                        value: r.id
                    };
                });
        },
        // 初始化数据
        async loadResourceList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.getTemplate, {
                    params: { id: this.$route.params.id }
                })
            );

            this.isInit = true;

            if (err) {
                return false;
            }

            this.pageInfo.sections = getJSON(res.data?.template, []);
            const sections = this.pageInfo.sections.filter((r) => !r.pid);
            this.pageInfo.selected = sections[0]?.id || 0;
            if (sections[0]?.block) {
                this.pageInfo.blockSelected = sections[0].children[0]?.id || 0;
            } else {
                this.pageInfo.blockSelected = 0;
            }
            this.pageInfo.pageType = res.data?.type;
            this.originalData = clone(this.pageInfo.sections);
            this.originalCacheData = clone(this.pageInfo.sections);
            this._page_data_ = clone(res.data);
        },
        // 保存数据
        async onSavePageData({ data, type, id, done }, isSave) {
            const dataMap = {};

            this.originalData.forEach((item) => {
                dataMap[item.id] = item;
                if (item.block) {
                    item.children.forEach((child) => {
                        dataMap[`${item.id}-${child.id}`] = child;
                    });
                }
            });

            const tabInfo = this.pageInfo.sections.find(
                (item) =>
                    item.id === (type === 0 ? data.pid : this.pageInfo.sections.find((item) => item.id === id)?.pid)
            );
            if (tabInfo?.status === 'add') {
                if (isSave) {
                    return this.$layer.fail(`请先保存${tabInfo.name}数据`);
                }
                return false;
            }

            const list = [];

            if (type === 0) {
                // 父模块
                this.pageInfo.sections.forEach((item) => {
                    const obj = dataMap[item.id];
                    if (item.id === data.id) {
                        // 当前更新数据
                        data.status = 'change';
                        data.change = false;
                        if (item.block) {
                            const map = {};
                            data.children.forEach((child) => {
                                map[child.id] = true;
                            });
                            data.children = obj.children.filter((child) => map[child.id]);
                        } else if (item.prop === 'tab') {
                            // 需要更新下排序数据
                            data.children.forEach((child) => {
                                child.order = child.order.filter((key) => dataMap[key]?.status === 'change');
                            });
                        }
                        list.push(data);
                    } else if (obj) {
                        // 判断有没有标签页, 有需要更新排序
                        if (obj.prop === 'tab') {
                            obj.selected = item.selected;
                            const order = item.children?.find((child) => child.id === item.selected)?.order || [];
                            const current = obj.children?.find((child) => child.id === item.selected);
                            if (current) {
                                const oldOrder = [...current.order];
                                data.pid && oldOrder.push(data.id);
                                current.order = order.filter((key) => oldOrder.includes(key));
                            }
                        }

                        list.push(obj);
                    }
                });
            } else if (type === 1) {
                // 子块
                this.pageInfo.sections.forEach((item) => {
                    const obj = dataMap[item.id];
                    if (item.id === id) {
                        // 当前更新数据
                        const newData = clone(item);
                        if (!newData.name) {
                            if (obj) {
                                newData.name = obj.name;
                            } else {
                                newData.name = PAGE_CONFIG_SECTIONS.find((item) => item.type === newData.type)?.name;
                            }
                        }

                        newData.children = [];
                        newData.status = 'change';
                        newData.change = false;
                        item.children.forEach((child) => {
                            const childObj = dataMap[`${item.id}-${child.id}`];
                            if (child.id === data.id) {
                                data.status = 'change';
                                data.change = false;
                                newData.children.push(data);
                            } else if (childObj) {
                                newData.children.push(child);
                            }
                        });

                        list.push(newData);
                    } else if (obj) {
                        // 判断有没有标签页. 有需更新排序
                        if (obj.prop === 'tab') {
                            obj.selected = item.selected;
                            const order = item.children?.find((child) => child.id === item.selected)?.order || [];
                            const current = obj.children?.find((child) => child.id === item.selected);
                            if (current) {
                                const pData = dataMap[id] || {};
                                const oldOrder = [...current.order];
                                pData.pid && oldOrder.push(pData.id);
                                current.order = order.filter((key) => oldOrder.includes(key));
                            }
                        }

                        list.push(obj);
                    }
                });
            }

            if (isSave) {
                this._page_data_.template = JSON.stringify(list);

                const [res, err] = await this.$http.awaitTo(
                    this.$http.put(this.$api.putTemplate, this._page_data_, {
                        wait: '保存中',
                        params: { id: this.$route.params.id }
                    })
                );

                if (err) {
                    return false;
                }
            }

            const sectionId = type === 0 ? data.id : id;
            const section = this.pageInfo.sections.find((item) => item.id === sectionId);
            if (section) {
                section.status = 'change';
                section.change = false;

                if (type === 1) {
                    const child = section.children.find((c) => c.id === data.id);
                    if (child) {
                        child.status = 'change';
                        child.change = false;
                    }
                }
            }

            done && done();
            this.originalData = list;
            if (isSave) {
                this.$layer.success('保存成功');
            }
        },
        // 如果没有模块，保存
        async onEmptySave() {
            this._page_data_.template = JSON.stringify([]);
            const [res, err] = await this.$http.awaitTo(
                this.$http.put(this.$api.putTemplate, this._page_data_, {
                    wait: '保存中',
                    params: { id: this.$route.params.id }
                })
            );

            if (err) {
                return false;
            }

            this.originalData = [];
            this.$layer.success('保存成功');
        },
        // 保存
        handleSave() {
            // 如果没有模块，保存
            if (this.pageInfo?.sections?.filter((r) => !r.pid).length === 0) {
                console.log('这也没有进来');
                return this.onEmptySave();
            }

            const dataMap = {};

            this.originalData.forEach((item) => {
                dataMap[item.id] = item;
            });

            this.pageInfo.sections.forEach((item) => {
                if (
                    (item.__verify__ && item.change) ||
                    (!item.change && item.status === 'change' && item.disabled !== dataMap[item.id]?.disabled)
                ) {
                    const option = {
                        type: 0,
                        data: item,
                        done: false
                    };
                    // 如果是有子模块，必需要先保存子模块数据
                    if (option.type === 0 && option.data?.status === 'add' && option.data?.block) {
                        return false;
                    }

                    this.onSavePageData(option, false);
                }

                if (item.block) {
                    item.children.forEach((child) => {
                        if (child.__verify__ && child.change) {
                            const option = {
                                type: 1,
                                data: child,
                                done: false,
                                id: item.id
                            };

                            this.onSavePageData(option, false);
                        }
                    });
                }
            });

            fire('PAGE.CONFIG.SAVE', {
                onSubmit: (option) => {
                    // 如果是有子模块，必需要先保存子模块数据
                    if (option.type === 0 && option.data?.status === 'add' && option.data?.block) {
                        return this.$layer.fail(`请先保存${option.data.children[0]?.blockName}数据`);
                    }

                    this.onSavePageData(option, true);
                }
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.product-list-page {
    min-width: 1080px;
    overflow-x: auto;

    .content-box {
        flex: 1;
        width: 100%;

        ::v-deep {
            .template-box {
                background-color: $c1;
                flex: 1;
                position: relative;

                .m-form-box {
                    padding-right: 0;
                    padding-left: 0;
                }

                .scroll-view {
                    overflow: auto;
                    padding: 0 16px;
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

                .ant-form {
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

                    .ant-time-picker {
                        width: calc(50% - 15px) !important;
                    }

                    .ant-calendar-picker {
                        width: 100% !important;
                    }

                    .ant-checkbox-wrapper + .ant-checkbox-wrapper {
                        margin-left: 0;
                    }

                    .ant-checkbox-wrapper {
                        margin-right: 8px;
                    }

                    .ant-form-item {
                        display: block;

                        .ant-select-selection-selected-value {
                            max-width: 290px;
                        }

                        .ant-col {
                            width: 100% !important;

                            &.ant-form-item-label {
                                width: 100% !important;
                                line-height: 24px;
                                font-weight: bold;

                                .ant-form-item-no-colon {
                                    padding-left: 0 !important;
                                }

                                .ant-form-item-required {
                                    &:before {
                                        left: auto;
                                        right: -4px;
                                    }
                                }
                            }

                            .ant-calendar-range-picker-input {
                                width: 48%;
                                font-size: 13px;

                                & + .ant-calendar-picker-icon {
                                    display: none;
                                }
                            }
                        }
                    }
                }

                .content-box {
                    ._cols,
                    ._cols1,
                    ._cols2,
                    ._cols3 {
                        .ant-form-item {
                            .ant-select-selection-selected-value {
                                max-width: 270px;
                            }
                        }
                    }
                }
            }
        }
    }

    .banner-box {
        border-bottom: 1px solid $white-light;
        height: 46px;
        padding: 0 12px;

        .btn-group {
            .ant-btn {
                margin-left: 10px;
            }
        }
    }

    .empty-data {
        background-color: $c1;
        flex: 1;
    }

    .page-content {
        width: 610px;
        background-color: $c1;
        border-left: 1px solid $white-simple;
    }
}

.ant-modal-root {
    ::v-deep .ant-modal-body {
        padding: 0;
    }
}
</style>
