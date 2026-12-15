import storage from 'lib/util/storage';
import { TOKEN, TABS, PLATFORM_ID, SYSTEM_ID } from 'common/util/constant';
import { bus } from 'lib/comp/bus';

export default {
    // 更新token
    token(state, data) {
        const access = `Bearer ${data.accessToken}`;
        storage.set(TOKEN, {
            access: access
        });
        storage.cookie.set(TOKEN, access);
    },
    // 退出
    logout(state) {
        state.userInfo = null;
        state.menuList = [];
        state.menuMap = null;
        state.access = {};
        storage.clear(TOKEN);
        storage.cookie.clear(TOKEN);
    },
    // 用户信息
    user(state, data) {
        state.userInfo = Object.assign({}, data);
    },
    // 更新平台ID
    changePlatformId(state, id) {
        state.platformId = id;
        storage.session.set(PLATFORM_ID, id);
    },
    // 更新系统ID
    changeSystemId(state, id) {
        state.systemId = id;
        storage.session.set(SYSTEM_ID, id);
    },
    // 菜单
    menuList(state, data) {
        state.menuList = data;
    },
    // 菜单权限
    menuMap(state, data) {
        state.menuMap = data;
    },
    // 按钮权限
    buttonAuth(state, data) {
        const map = {};
        data.forEach(item => {
            map[item.code] = true;
        });
        state.access = map;
    },
    // 更新折叠
    toggleCollapsed(state) {
        state.collapsed = !state.collapsed;
    },
    // 更新屏目size
    resize(state, opt) {
        state.screenWidth = opt.width;
        state.screenHeight = opt.height;
    },
    // 初始化标签
    loadTab(state) {
        state.tabs = storage.session.get(TABS) || [];
    },
    // 添加标签
    addTab(state, obj) {
        if (state.tabs.filter(r => r.path === obj.path).length === 0) {
            state.tabs.push(obj);
            storage.session.set(TABS, state.tabs);
        }
    },
    // 删除标签
    delTab(state, obj) {
        const tabs = [];
        obj = { ...obj };
        obj.path = obj.fullPath || obj.path;
        state.tabs.forEach(item => {
            if (obj.path !== item.path) {
                tabs.push(item);
            }
        });
        state.tabs = tabs;
        storage.session.set(TABS, state.tabs);
        bus.$emit('DEL.CACHE', obj);
        bus.$emit('DEL.TAB', obj);
    },
    // 清除全部标签
    clearAllTab(state) {
        state.tabs = [];
        storage.session.set(TABS, []);
        bus.$emit('DEL.CACHE.ALL');
        bus.$emit('DEL.TAB');
    },
    // 批量删除
    delBatchesTab(state, obj) {
        const tabs = [], del = [];
        const path = obj.data.path;
        if (obj.type === 2) {// 删除其它所有
            state.tabs.forEach(item => {
                if (path === item.path) {
                    tabs.push(item);
                } else {
                    del.push(item);
                }
            });
        } else if (obj.type === 3) {// 删除左边所有
            let current = state.tabs.length;
            state.tabs.forEach((item, i) => {
                if (path === item.path) {
                    current = i;
                }

                if (i >= current) {
                    tabs.push(item);
                } else {
                    del.push(item);
                }
            });
        } else if (obj.type === 4) {// 删除右边所有
            let current = -1;
            state.tabs.forEach((item, i) => {
                if (i > current) {
                    tabs.push(item);
                } else {
                    del.push(item);
                }

                if (path === item.path) {
                    current = state.tabs.length;
                }
            });
        }
        state.tabs = tabs;
        storage.session.set(TABS, state.tabs);
        bus.$emit('DEL.TAB', del);
    },
    // 商品标签
    productLabel(state, data) {
        state.productLabelList = data;
    },
};
