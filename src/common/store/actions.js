import Vue from 'vue';
import router from 'common/router';
import { TOKEN, USER } from 'common/util/constant';
import storage from 'lib/util/storage';

export default {
    async logout(store) {
        const vm = Vue.prototype;
        let [res, err] = await vm.$http.awaitTo(
            vm.$http.post(vm.$api.logout)
        );

        if (res) {
            vm.$layer.success('退出成功');
            store.commit('logout', res.data);
            router.push({
                path: '/login'
            });
        } else {
            vm.$layer.toast(err.msg);
        }
    },
    /******************
     * 更新用户
     * @param store
     * @param fullPath
     * @returns {Promise<void>}
     */
    async changeUser(store, fullPath) {
        if (location.hash.includes('/login')) {
            return false;
        }

        const user = storage.get(USER);
        const vm = Vue.prototype;

        const query = {};
        if (fullPath) {
            query.url = fullPath;
        }
        if (!user) {
            router.push({
                path: '/login',
                query
            });
            return vm.$layer.warning('请先登录');
        }

        router.addRoute({
            path: '/*',
            name: 'redirect',
            redirect: '/echat/shopping-cart'
        });

        store.commit('user', user);
    },
    /***********
     * @重新请求菜单列表
     * @param store
     * @param exclude 布尔类型，是否不判断在登录页
     * @returns {Promise<boolean|*>}
     */
    async menuList(store, exclude) {
        if (location.hash.includes('/login') && !exclude) {
            return false;
        }

        const user = storage.get(USER);
        const vm = Vue.prototype;

        if (!user) {
            router.push({
                path: '/login'
            });
            return vm.$layer.warning('请先登录');
        }

        store.commit('user', user);


        store.commit('user', user);
        store.commit('menuList', [
            { name: '菜单管理', url: '/menu', icon: 'menu', id: 1001 },
            { name: '页面管理', url: '/station/page-layout', icon: 'chrome', id: 1002 },
            { name: '新闻动态', url: '/content/news', icon: 'instagram', id: 1003 },
            { name: '联系我们', url: '/contact-us', icon: 'message', id: 1004 }
        ]);
    },
    // 更新用户信息
    async user(store) {
        if (!storage.get(TOKEN) || location.href.includes('/login')) {
            return [null, { msg: '请登录' }];
        }
        const vm = Vue.prototype;
        let [res, err] = await vm.$http.awaitTo(
            vm.$http.get(vm.$api.user)
        );
        if (err) {
            return [null, err];
        }

        store.commit('user', res);

        return [res, null];
    },
    /***************
     * 数据异常上报
     * @param store
     * @param option = {
     *      errorInfo: 错误信息 ,
     *      errorType (integer, optional): 错误类型 1请求超时 2地址错误 3其他 ,
     *      pageUrl (string, optional): 错误页面url ,
     *      source (integer, optional): 错误平台来源 1.小程序 2.APP 3.H5, 4.PC ,
     *      url (string, optional): 错误资源地址
     * }
     * @returns {Promise<void>}
     * @constructor
     */
    async CATCH_REPORT(store, option) {
        const vm = Vue.prototype;
        vm.$http.post(
            vm.$api.resourceError,
            Object.assign(option, { source: '4', userId: store.state.userInfo?.username || '未登录' }),
            {
                alert: false
            }
        );
    },
    // 请求商品标签
    async GET_PRODUCT_LABEL_LIST(store) {
        const vm = Vue.prototype;
        const [res, err] = await vm.$http.awaitTo(vm.$http.get(vm.$api.productLabelList));

        if (err) {
            return;
        }
        const list = res.data.map(item => {
            return { key: item.id, label: item.name };
        }) || [];
        store.commit('productLabel', list);
    }
};
