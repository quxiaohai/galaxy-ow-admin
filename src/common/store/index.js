import Vuex from 'vuex';
import Vue from 'vue';
import actions from './actions';
import getters from './getters';
import mutations from './mutations';
import { SITE, PLATFORM_ID, SYSTEM_ID } from 'common/util/constant';
import storage from 'lib/util/storage';

Vue.use(Vuex);

const store = new Vuex.Store({
    state: {
        userInfo: null,
        // 平台ID
        platformId: storage.session.get(PLATFORM_ID) || 1,
        // 系统ID
        systemId: storage.session.get(SYSTEM_ID) || 1,
        // 用户信息 - 权限
        access: {},
        // 菜单权限
        menuMap: {},
        // 导航菜单
        menuList: [
        ],
        // 折叠
        collapsed: false,
        // 标签页
        tabs: [],
        // 时区列表
        timeZoneList: [],
        // 时区详情
        timeZoneInfo: {},
        // 站点列表
        siteList: storage.get(SITE) || [],
        // 屏宽
        screenWidth: window.innerWidth,
        // 屏高
        screenHeight: window.innerHeight,
        // 列表页面配置
        listConfig: {
            selected: 0,
            banners: [],
            products: [],
            leftTop: 0,
            rightTop: 0
        },
        // 页面配置数据
        pageConfig: {
            sections: [],
            selected: 0,
            blockSelected: 0,
            pageType: '',
            themeType: 1
        },
        // 商品标签列表
        productLabelList: []
    },
    getters,
    actions,
    mutations
});

export default store;
