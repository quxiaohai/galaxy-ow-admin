/**
 * 整个框架的路由配置
 */
import Vue from 'vue';
import VueRouter from 'vue-router';
import login from './login';
import proxy from './proxy';
import runtime from 'common/runtime';
import broadcast from 'lib/comp/broadcast';
import { isLock } from 'lib/util/lock';
import storage from 'lib/util/storage';
import { LOADING_CHUNK } from 'common/util/constant';

const originalPush = VueRouter.prototype.push;
VueRouter.prototype.push = function push(location) {
    if (arguments.length > 1) {
        return originalPush.apply(this, arguments);
    }
    return originalPush.call(this, location).catch(err => err);
};

const originalReplace = VueRouter.prototype.replace;
VueRouter.prototype.replace = function replace(location) {
    if (arguments.length > 1) {
        return originalPush.apply(this, arguments);
    }
    return originalReplace.call(this, location).catch(err => err);
};

const router = new VueRouter({
    routes: [...login, ...proxy]
});

/********************** loading chunk 出错处理 **********************/
    // 最多刷新三次
let reloadTimer = null;
router.onError(async error => {
    const pattern = /Loading chunk (.)+ failed/g;
    const isChunkLoadFailed = error.message.match(pattern);
    if (isChunkLoadFailed && reloadTimer === null) {
        const obj = storage.session.get(LOADING_CHUNK) || { now: Date.now(), num: 1 };
        // 在60秒内，并且数量小于3
        if (Date.now() - obj.now < 60000 && obj.num <= 3) {
            reloadTimer = setTimeout(() => {
                obj.now = Date.now();
                obj.num += 1;
                storage.session.set(LOADING_CHUNK, obj);
                window.location.reload();
            }, 1000);
        }
    }
});

function isRole(to) {
    if (!router.app.$store || !to.meta.bread || to.path === '/') {
        return true;
    }
    // const access = router.app.$store.state.access;
    // const auth = to.meta.auth;
    // return !auth || access[auth];
    return true;
}

const globalRouters = ['/login'];
router.beforeEach(function(to, from, next) {
    // 防止动态添加路由时，多次调用
    if (isLock('routers')) {
        return next();
    }

    if (to.path !== '/login') {
        if (!runtime.isLogin()) {
            router.push({ path: '/login', query: { url: encodeURIComponent(location.hash.substr(1)) } });
        }
    }

    if (isRole(to)) {
        // 有权限
        next();
    } else {
        if (globalRouters.includes(from.path)) {
            router.push('/');
        } else {
            Vue.prototype.$layer.warning('无权限访问');
            router.replace(from.name ? from.path : '/');
        }
    }

    broadcast.init(to, from);
    Vue.prototype.$layer.closeAllDialog();
});

Vue.use(VueRouter);

export default router;
