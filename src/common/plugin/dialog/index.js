/**********
 * 穆辰
 * 2020-07-02
 */

import dialog from 'lib/layer/dialog';
import popup from 'lib/layer/popup';
import {isFunction, isObject, isArray, isString, isNumber} from 'lib/util/dataType';
import content from './content.vue';
import toast from './toast.vue';
import actionSheet from './action-sheet';
import {bus} from 'lib/comp/bus';
import viewport from 'lib/util/viewport';
import {isLock, unLock, lock} from 'lib/util/lock';
import router from 'common/router';
import store from 'common/store';
import Vue from 'vue';

const _common = function (msg, config = {}, type) {
    return new Promise((resolve, reject) => {
        let opts = Object.assign(
            {
                okText: '确定',
                cancelText: '取消',
                title: '提示',
                wait: false,
                top: null,
                left: null,
                animate: {name: 'scale'},
                ok: function () {
                },
                cancel: function () {
                }
            },
            config
        );

        // 如果type为open,重置KEY，确认为OK，取消为CANCEL
        if (type === 'open' && isArray(config.buts)) {
            if (config.buts.length === 1) {
                config.buts[0] && (config.buts[0] = Object.assign(config.buts[0], {id: 'ok'}));
            } else if (config.buts.length >= 2) {
                config.buts[1] && (config.buts[1] = Object.assign(config.buts[1], {id: 'ok'}));
                config.buts[0] && (config.buts[0] = Object.assign(config.buts[0], {id: 'cancel'}));
            }
        } else if (type === 'open' && !config.buts) {
            config.buts = [];
        }

        const m_dialog = dialog(
            type === 'open' ? msg : content,
            type === 'open'
                ? Object.assign({
                    type: type,
                    stop: true,
                    animate: {name: 'scale'},
                    store: store,
                    router: router
                }, config)
                : {
                    title: opts.title, // 标题
                    content: msg,// 显示内容
                    stop: true,// 禁止body滚动
                    wait: opts.wait, // loading
                    close: opts.close, // 是否显示关闭按丑
                    animate: opts.animate,// 动画
                    overlay: opts.overlay,// 遮罩层
                    initIndex: opts.initIndex,// 默认z-index
                    icons: opts.icons,// 图标{icon: opts.icon, color: opts.color}
                    type: type,// 类型
                    inputs: opts.inputs,// 是否显示inputs {value: '', placeholder: ''}
                    store: store,
                    router: router,
                    buts: [{text: opts.okText, id: 'ok'}]
                        .concat(type === 'confirm' ? [{text: opts.cancelText, type: 'light', id: 'cancel'}] : [])
                        .reverse()
                }
        );
        m_dialog.show(opts.left, opts.top);
        _dialogList.push(m_dialog);

        if (type === 'wait') {
            _closeWait = m_dialog;
            bus.$once(m_dialog.get('ok'), function (result) {
                m_dialog.hide(m_dialog.destroy, 'wait');
                resolve(result);
            });
            return;
        }

        if (type === 'open') {
            m_dialog.bind('hide', (res) => {
                if (res.state !== 'cancel') {
                    // 手动销毁
                    m_dialog.destroy();
                    resolve(res);
                }
            });

            if (config.buts.length > 0) {
                // 绑定单个确认按钮
                m_dialog.bind('ok', (res) => {
                    // 给子模块发送消息，进行交互
                    m_dialog.postMessage({type: 'ok', data: res});
                });
                m_dialog.bind('message', res => {
                    opts.ok(res);
                });
            }
        } else {
            bus.$once(m_dialog.get('ok'), (res) => {
                m_dialog.hide(m_dialog.destroy, 'cancel');
                opts.ok(res);
                resolve(res);
            });
        }

        if (type === 'confirm' || (type === 'open' && config.buts.length > 1)) {
            bus.$once(m_dialog.get('cancel'), function (result) {
                m_dialog.hide(m_dialog.destroy, 'cancel');
                opts.cancel(result);
                reject(result);
            });
        }
    });
};

let _closeWait = null;
let _dialogList = [];

export default {
    /*******
     *
     * @param msg
     * msg支持动态变量time,关闭时间,毫秒,获取方式'还有{time/1000}秒关闭'使用单大括号，支持简单运算
     * @param config
     * @returns {Promise<unknown>}
     */
    toast(msg, config) {
        if (isLock('toast')) return;
        this.closeWait();
        let opts = Object.assign(
            {
                overlay: true,
                barShow: false,
                barColor: '#fff',
                showTime: 2000,
                top: 94,
                lock: false,// 信息锁，是否锁定，锁定后，其它toast将失效，直到解除
                callback: function () {
                }
            },
            isObject(config) ? config : {}
        );

        if (opts.lock) {
            lock('toast');
        }

        return new Promise((resolve) => {
            const m_dialog = popup({
                showCenter: true,
                autoHide: false,
                overlay: {
                    show: false
                    // show: opts.overlay,
                    // type: 'create',
                    // opacity: 0
                },
                animate: {
                    name: 'slide'
                },
                progressBar: {
                    show: opts.barShow,
                    showTime: opts.showTime,
                    color: opts.barColor
                }
            });

            m_dialog.loader('<toast :msg="msg" :icons="icons"></toast>', {
                data() {
                    return {msg, icons: opts.icons};
                },
                components: {
                    toast
                }
            });
            m_dialog.show(opts.left, opts.top);
            m_dialog.bind('hide', (result) => {
                unLock('toast');
                resolve(result);
                isFunction(config) && (opts.callback = config);
                opts.callback(result);
                m_dialog.destroy(m_dialog.destroy);
            });
            m_dialog.bind('progress', (res) => {
                m_dialog.postMessage({progress: res});
            });
        });
    },
    /**********
     * 成功的提示
     * @param msg
     * @param onClose
     * @param duration
     * @returns {*|Promise<never>|undefined}
     */
    success(msg, onClose, duration = 2) {
        return Vue.prototype.$message.success(msg, duration, onClose);
    },
    /*********
     * 警告提示
     * @param msg
     * @param duration
     * @param onClose
     * @returns {*}
     */
    warning(msg, onClose, duration = 2) {
        return Vue.prototype.$message.warning(msg, duration, onClose);
    },
    /*********
     * 失败提示
     * @param msg
     * @param onClose
     * @param duration
     * @returns {*}
     */
    fail(msg, onClose, duration = 2) {
        return Vue.prototype.$message.error(msg, duration, onClose);
    },
    /***********
     * 等待加载
     * @param msg
     * @param opt
     * @returns {*|Promise<unknown>|boolean|Promise<void>}
     */
    wait(msg, opt) {
        if (_closeWait) return true;
        const config = {
            wait: isString(msg) ? msg : true,
            overlay: {
                opacity: 0,
                type: 'create'
            },
            animate: {
                name: 'fade'
            }
        };
        return _common(null, Object.assign(config, opt || {}), 'wait');
    },
    /**********
     * 关闭等待加载
     */
    closeWait() {
        if (_closeWait) {
            _closeWait.hide(_closeWait.destroy);
            _closeWait = null;
        }
    },
    /********
     * 是否显示了等待加载
     */
    isWait() {
        return !!_closeWait;
    },
    /**********
     * 打开一个框
     * @param vue
     * @param opts
     * @returns {*|Promise<unknown>|Promise<void>}
     */
    open(vue, opts) {
        this.closeWait();
        return _common(vue, opts, 'open');
    },
    /************
     * 打开alert
     * @param msg
     * @param config
     * @returns {*|Promise<unknown>|Promise<void>}
     */
    alert(msg, config) {
        this.closeWait();
        let option = {};
        if (isObject(config)) {
            option = config;
        } else if (isFunction(config)) {
            option.ok = config;
        }
        return _common(msg, option, 'alert');
    },
    /************
     * 确定框
     * @param msg
     * @param fn1
     * @param fn2
     * @returns {*|Promise<unknown>}
     */
    confirm(msg, fn1, fn2) {
        this.closeWait();
        let option = {};
        if (isObject(fn1)) {
            option = fn1;
        } else if (isFunction(fn1)) {
            option.ok = fn1;
            if (isFunction(fn2)) {
                option.cancel = fn2;
            }
        }
        return _common(msg, option, 'confirm');
    },
    /************
     * 弹框
     * @param opts
     */
    popup(opts) {
        ['width', 'height', 'top', 'left', 'right', 'bottom']
            .forEach(pro => {
                if (isNumber(opts[pro])) {
                    opts.pro = viewport.px2px(opts.pro);
                }
            });
        const t = popup(opts, {
            router,
            store
        });
        _dialogList.push(t);
        return t;
    },
    /*********
     * 关闭所有弹框
     */
    closeAllDialog() {
        _dialogList.forEach(item => {
            item.hide && item.hide(item.destroy, 'close-all');
        });
        _dialogList = [];
    },
    /***********
     * 显示sheet菜单
     * @param option
     * @returns {Promise<unknown>|Promise<void>}
     */
    showActionSheet(option) {
        return new Promise((resolve, reject) => {
            let opts = Object.assign({
                itemList: [],
                cancel: true,
                success() {
                }
            }, option || {});
            const m_dialog = popup({
                left: 0,
                bottom: 0,
                autoHide: true,
                stop: true,
                overlay: {
                    show: true,
                    opacity: 0.5
                },
                animate: {
                    name: 'bottom'
                }
            });
            m_dialog.loader('<action-sheet :item-list=\'itemList\' :cancel=\'cancel\' @close=\'close\'/>', {
                data() {
                    return {itemList: opts.itemList, cancel: opts.cancel};
                },
                components: {
                    actionSheet
                },
                methods: {
                    close() {
                        m_dialog.hide(m_dialog.destroy);
                        reject();
                    }
                }
            });
            m_dialog.show();
            m_dialog.bind('message', res => {
                resolve({index: res});
                opts.success({index: res});
                m_dialog.hide(m_dialog.destroy);
            });

            _dialogList.push(m_dialog);
        });
    }
};
