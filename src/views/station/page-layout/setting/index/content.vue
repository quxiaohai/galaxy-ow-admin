<template>
    <form-box ref="formBox">
        <div class="desc">点击资源位进行配置</div>
        <div class="_cols2" v-if="showTheme">
            <home-theme
                ref="themeForm"
                :default-form="themeTemp.defaultList ? themeTemp.defaultList[0] : undefined"
                active-id="index_1_0"
            />
        </div>
        <div class="content station-home flex-top" slot="child">
            <div class="preview-menu">
                <template v-for="item in pageScrollList">
                    <home-preview
                        @click.native="handleTabChange(item)"
                        :key="item.value"
                        :default-map="resourceMap"
                        :option="previewData"
                        :active-id="activeId"
                        :current="item"
                    />
                </template>
            </div>
            <div class="form-content">
                <div class="title flex-between">
                    <div class="desc">
                        <span v-if="templateName === 'HomeMask'">最多同时生效5张素材，大小不超过1MB</span>
                        <span v-else-if="templateName === 'HomeCoupon'">最多设置6张优惠券，建议添加1-3张</span>
                        <span v-else-if="templateName === 'HomeBanner'">最多同时生效5张素材，大小不超过1MB</span>
                        <span v-else-if="templateName === 'HomeIcon' && activeId !== 'index_1_18'"
                        >最多同时设置4张图标，大小不超过100KB</span
                        >
                        <span v-else-if="activeId === 'index_1_18'">仅生效0或3张图标，大小不超过100KB</span>
                    </div>
                    <a-button
                        type="primary"
                        @click="handleAddBox(currentTemp.boxList)"
                        v-if="
                            templateName !== 'HomeCoupon' &&
                            templateName !== 'HomeTitle' &&
                            templateName !== 'HomeDynamic'
                        "
                    >
                        添加
                    </a-button>
                </div>
                <div class="content-box _drawer" v-for="(i, index) in currentTemp.boxList" :key="i">
                    <div class="btn-group flex-center">
                        <span class="_link" @click="handleTop(currentTemp.boxList, i, index)" v-if="index > 0"
                        >置顶</span
                        >
                        <span
                            class="_link"
                            @click="handleDelBox(currentTemp.boxList, i, index)"
                            v-if="currentTemp.boxList.length > 1"
                        >删除</span
                        >
                    </div>
                    <component
                        :active-id="activeId"
                        :is="templateName"
                        :default-form="currentTemp.defaultList ? currentTemp.defaultList[i] : undefined"
                        :ref="`content_${templateName}_${i}`"
                        @change="handleChangeData($event, index)"
                    />
                </div>
            </div>
        </div>
        <template slot="footer">
            <a-button type="primary" @click="handleSubmit">{{ type === 1 ? '提交' : '更新' }}</a-button>
            <a-button class="_reset" @click="handleClose">取消</a-button>
        </template>
    </form-box>
</template>

<script>
import formMixin from 'common/mixins/form';
import pageScroll from 'common/util/page-scroll';
import HomeBanner from './_components/banner.vue';
import HomeTitle from './_components/title.vue';
import HomeCoupon from './_components/coupon.vue';
import HomeIcon from './_components/icon.vue';
import HomeMask from './_components/mask.vue';
import clone from 'lib/json/clone';
import HomePreview from './home-preview.vue';
import HomeDynamic from './_components/dynamic.vue';
import HomeTheme from './_components/theme';

export default {
    name: 'Content',
    mixins: [formMixin],
    components: {
        HomePreview,
        HomeMask,
        HomeIcon,
        HomeCoupon,
        HomeTitle,
        HomeBanner,
        HomeDynamic,
        HomeTheme
    },
    provide() {
        return {
            pageConfig: this
        };
    },
    data() {
        return {
            type: 1, // 1新建，2更新
            templateName: 'HomeBanner',
            template: 'index_1',
            templateType: '',
            map: {
                templateList: [],
                typeList: [
                    { label: '定制页面', value: 1 },
                    { label: '站外网址', value: 2 },
                    { label: '商品详情页', value: 3 },
                    { label: '自定义页面', value: 4 },
                    { label: '以旧换新', value: 5 },
                    { label: '商品分类', value: 6 },
                    { label: '跳转其它小程序', value: 7 },
                    { label: '无', value: 0 }
                ],
                customList: [],
                pageList: [],
                tradeList: [],
                productTypeList: []
            },
            form: {},
            rules: {},
            activeId: this.$route.query.type === '1' ? '1' : 'index_1_1',
            resourceMap: {},
            previewData: {},
            previewList: [],
            homeInfo: {},
            pageList: [
                { label: '主题配置', value: 'index_1_0', template: 'HomeTheme', boxList: [0] },
                { label: '首页-1号运营位', value: '1', template: 'HomeBanner', boxList: [0] },
                { label: '首页-2号运营位', value: '2', template: 'HomeBanner', boxList: [0] },
                { label: '首屏banner', value: 'index_1_1', template: 'HomeBanner', boxList: [0] },
                // {label: '活动专区标题栏', value: 'index_1_2', template: 'HomeTitle', boxList: [0]},
                { label: '活动专区banner', value: 'index_1_3', template: 'HomeBanner', boxList: [0] },
                { label: '活动专区优惠券', value: 'index_1_4', template: 'HomeCoupon', boxList: [0] },
                { label: '活动专区图标', value: 'index_1_5', template: 'HomeIcon', boxList: [0] },
                { label: '最新动态标题栏', value: 'index_1_6', template: 'HomeTitle', boxList: [0] },
                { label: '最新动态平铺位', value: 'index_1_7', template: 'HomeDynamic', boxList: [0] },
                { label: '最新动态banner', value: 'index_1_8', template: 'HomeBanner', boxList: [0] },
                { label: '产品推荐标题栏', value: 'index_1_9', template: 'HomeTitle', boxList: [0] },
                { label: '产品推荐遮罩位', value: 'index_1_10', template: 'HomeMask', boxList: [0] },
                { label: '配件专区标题栏', value: 'index_1_11', template: 'HomeTitle', boxList: [0] },
                { label: '配件专区优惠券', value: 'index_1_12', template: 'HomeCoupon', boxList: [0] },
                { label: '配件专区图标', value: 'index_1_13', template: 'HomeIcon', boxList: [0] },
                { label: '周边专区标题栏', value: 'index_1_14', template: 'HomeTitle', boxList: [0] },
                { label: '周边专区横铺位', value: 'index_1_15', template: 'HomeBanner', boxList: [0] },
                { label: '服务专区标题栏', value: 'index_1_16', template: 'HomeTitle', boxList: [0] },
                { label: '服务专区banner', value: 'index_1_17', template: 'HomeBanner', boxList: [0] },
                { label: '服务专区图标', value: 'index_1_18', template: 'HomeIcon', boxList: [0] },
                { label: '品牌专区平铺位', value: 'index_1_19', template: 'HomeBanner', boxList: [0] }
            ]
        };
    },
    mounted() {
        this.loadTemplate();
        this.loadHomeInfo();
        this.templateType = this.$route.query.type;
        this.loadPageList();
        this.loadCustomList();
        this.loadTradeList();
        this.loadProductTypeList();
    },
    computed: {
        groupList() {
            if (this.templateType !== '1') {
                return this.pageList.filter(item => !['1', '2'].includes(item.value));
            }
            return this.pageList.filter(item => ['1', '2'].includes(item.value));
        },
        currentTemp() {
            return this.groupList.find(r => r.value === this.activeId) || {};
        },
        themeTemp() {
            return this.groupList.find(r => r.value === 'index_1_0') || {};
        },
        defaultDataList() {
            return this.currentTemp.defaultList || this.currentTemp.cacheList || [];
        },
        pageTopList() {
            return this.groupList.filter(item => ['index_1_0'].includes(item.value));
        },
        pageScrollList() {
            return this.groupList.filter(item => !['index_1_0'].includes(item.value));
        },
        showTheme() {
            return this.templateType !== '1';
        },
        pageInfo() {
            return this.$store.state.pageConfig;
        }
    },
    methods: {
        handleChangeData(v, i) {
            this.previewData = {
                index: i,
                key: this.activeId,
                value: clone(v),
                type: 'add'
            };
        },
        handleTabChange(obj) {
            if (obj.value === this.activeId) {
                return false;
            }
            this.$confirm({
                title: '提醒',
                content: '切换类型后，当前页面数据如果有变更且未进行更新，将不会保存在数据库',
                onOk: () => {
                    this.activeId = obj.value;
                    this.templateName = obj.template || 'HomeBanner';
                }
            });
        },
        // 置顶
        handleTop(obj, i, index) {
            obj.splice(index, 1);
            obj.unshift(i);
            this.previewData = {
                index: index,
                key: this.activeId,
                type: 'top'
            };
        },
        // 删除
        handleDelBox(obj, i, index) {
            obj.splice(index, 1);
            if (this.currentTemp.defaultList) {
                this.currentTemp.defaultList[i] = undefined;
            }
            this.previewData = {
                index,
                key: this.activeId,
                type: 'del'
            };
        },
        // 添加
        handleAddBox(obj) {
            const max = (obj.length || 0) + 1;
            obj.push(max);
            this.$nextTick(() => {
                const node = document.querySelector('#root-router-box');
                pageScroll.scrollTo.call(node, 0, node.scrollHeight, 500);
            });
        },
        // 显示
        async initData(obj) {
            this.type = obj ? 2 : 1;
            this.groupList.forEach(item => {
                const list = obj?.resourceMap?.[item.value] || [];
                list?.forEach((obj, i) => {
                    item.boxList[i] = i;
                    if (!item.defaultList) {
                        item.defaultList = [];
                    }
                    item.defaultList[i] = obj;
                });
            });

            this.resourceMap = obj.resourceMap;

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        handleClose() {
            const obj = this.$route;
            this.$router.push('/station/page-layout');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        // 加载详情
        async loadHomeInfo() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.homeInfo, {
                    params: { id: this.$route.params.id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.homeInfo = res.data;
            this.initData(res.data);
        },
        // 新建 | 更新
        async changeHome(form) {
            const [, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.homeResourceAdd, form, {
                    wait: '更新中'
                })
            );

            if (err) {
                return false;
            }

            this.$layer.success('更新成功');
            this.loadHomeInfo();
        },
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit() {
            const res = await this.$refs.formBox.validate();
            if (!res) {
                return false;
            }
            const theme = this.$refs.themeForm;
            const themeVerify = await theme?.$refs.formBox.validate();
            if (!themeVerify) {
                return this.$layer.toast('请选择首页主题');
            }
            const data = {};
            data[this.activeId] = [];
            let isVerify = true;

            const len = this.currentTemp.boxList.length;
            this.currentTemp.boxList.forEach((key, i) => {
                const child = this.$refs[`content_${this.templateName}_${key}`]?.[0];
                child?.$refs.formBox.validate().then(res => {
                    if (!res) {
                        isVerify = false;
                    }
                    const form = clone(child.form);
                    if (form.repeatDay) {
                        form.repeatDay = form.repeatDay.join(',');
                    }
                    if (form.jsonData) {
                        form.jsonData = JSON.stringify(form.jsonData);
                    }
                    data[this.activeId].push(clone(form));
                    if (isVerify && len === i + 1) {
                        // 组装theme数据
                        const themeForm = clone(theme.form);
                        if (themeForm.repeatDay) {
                            themeForm.repeatDay = themeForm.repeatDay.join(',');
                        }
                        if (themeForm.jsonData) {
                            themeForm.jsonData = JSON.stringify(themeForm.jsonData);
                        }
                        const themeData = { 'index_1_0': [clone(themeForm)] };
                        this.changeHome({
                            id: this.$route.params.id,
                            templateName: this.template,
                            resourceMap: { ...data, ...themeData }
                        });
                    }
                }).catch(res => {
                    console.log('err', res);
                });
            });
        },
        // 加载页面位置列表
        async loadTemplate() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.systemGetConf, { params: { type: 28 } })
            );
            if (err) {
                return;
            }

            const list = res?.data?.map(item => ({
                value: item.code,
                label: item.value
            })) || [];
            this.map.templateList = [...list];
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
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/_variable.scss';

.select {
    width: 400px;
}

.mr-20 {
    margin-right: 20px;
}

.station-home {
    background-color: $c1;
    position: relative;

    .preview-menu {
        width: 375px;
        border-radius: 8px;
        margin-right: 20px;
        overflow: auto;
        max-height: 667px;
        position: sticky;
        top: 20px;
        left: 0;
        box-shadow: 2px 2px 6px rgba($c0, 0.08);

        ::v-deep .menu-item {
            border-radius: 12px;
            font-size: 14px;
            font-weight: bold;
            cursor: pointer;
            line-height: 42px;
            width: 340px;
            margin: 0 auto 12px;
            background-color: $white-simple;
            text-indent: 28px;

            &.selected {
                background-color: rgba($blue, 0.8);
                color: $c1;
            }
        }
    }

    .title {
        height: 48px;
    }

    .form-content {
        flex: 1;
    }

    .content-box {
        border: 1px solid $white;
        border-radius: 5px;
        padding: 20px;
        margin-bottom: 20px;
        position: relative;

        ::v-deep .m-form-box {
            min-width: 400px;
        }

        .btn-group {
            position: absolute;
            right: 20px;
            top: 20px;
            z-index: 9;

            ._link {
                margin-right: 14px;
            }
        }
    }
}

.desc {
    font-size: $fs14;
    color: $gray-light;
}
</style>
