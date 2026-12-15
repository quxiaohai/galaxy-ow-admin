import axios from 'lib/io/axios';
import layer from 'common/plugin/dialog';
import { TOKEN } from 'common/util/constant';
import storage from 'lib/util/storage';
import router from 'common/router';
import { isNumber } from 'lib/util/dataType';

let instance = axios.create({
    timeout: 20000,
    withCredentials: false,
    // baseURL: '/api',
    headers: {
        // 'X-Requested-With': 'XMLHttpRequest',
        // 'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Type': 'application/json'
    }
});

const option = {
    waits: [],
    alerts: [],
    requests: [],
    compTimer: null,
    refreshTimer: null
};

const msgMap = {
    1001: '服务器错误',
    1002: '签名错误',
    1003: 'token错误',
    1004: 'token过期',
    1013: '请先登录',
    1014: '时间异常',
    1204: '强制登出',
    1205: '账号已在其他设备登录',
    500: '服务器状态异常，请稍后再试~',
    504: '网络超时，请稍后再试~'
};

/********
 * 获取code
 * @param v
 * @param d
 * @private
 */
function _getCode(v, d) {
    v = parseInt(v);
    if (isNumber(v)) {
        return v;
    }
    return d;
}

/************
 * 退出处理
 * @param text
 * @private
 */
function _codeLogout(text) {
    router.app.$store.commit('logout');
    layer.toast(text, {
        lock: true
    }).then(res => {
        if (!location.href.includes('/login')) {
            router.push({ path: '/login', query: { url: location.pathname + location.search } });
        }
    });
}

instance.intercept({
    // 发出请求时的回调函数
    config(p) {
        // 对所有request请求中的OBJECT参数对象统一附加时间戳属性
        p.timestamp = +Date.now();

        const headers = {

        };

        if (p.headers) {
            delete p.headers.Authorization;
        }

        const token = storage.get(TOKEN);
        if (token && p.token !== false) {
            headers.Authorization = token.access;
        }

        p.headers = Object.assign(p.headers || {}, headers);

        if (p.config.wait) {
            option.waits.push(p.key);
            layer.wait(p.config.wait === true ? '加载中' : p.config.wait);
        }

        if (process.env.NODE_ENV !== 'production') {
            console.log('请求地址--url:' + p.url);
            // console.log('请求密钥--token:' + p.headers.Authorization);
            console.log('请求参数--data:', p.data, '--params:', p.params);
        }

        if (p.config.alert === false) {
            option.alerts.push(p.key);
        }

        return p;
    },

    success(p, req) {
        try {
            return ((p, req) => {
                const code = parseInt(p.data.code);

                if (code === 0 || code === 200) {
                    return p.data;
                }

                // 如果发生异常，清除token
                option.token = null;

                if (code === 4001) {
                    _codeLogout('您账号已被禁用，请联系管理员！');
                } else if (code === 1003 || code === 4006 || code === 401) {// token错误，全部清除
                    _codeLogout('token异常,请重新登录！');
                } else if (code === 1013) {// 未登录
                    _codeLogout('请先登录！');
                } else if (code === 1204) {// 账号在其它设备登录
                    _codeLogout('您已掉线,请重新登录！');
                }

                if (process.env.NODE_ENV !== 'production') {
                    console.log('请求地址--url:' + p.config.url);
                    console.log('请求时长--time:' + (Date.now() - p.config.timestamp) + 'ms');
                    console.log('响应结果--res:', p.data);
                }

                return Promise.reject({ code: _getCode(code, 500), msg: p.data.message || '数据异常！' });
            })(p, req);
        } catch (e) {
            return Promise.reject({ code: 502, msg: '请求超时~' });
        }
    },

    //请求失败后的回调函数
    fail(p) {
        // 必须返回响应数据对象，否则后续无法对响应数据进行处理
        const code = _getCode(p.data.code, 500);
        if (code === 401) {
            _codeLogout('token异常,请重新登录！');
            return { type: -2, code: code, msg: p.data.message || '未登录或者登陆信息已失效！', data: p.data };
        } else if (code === 403) {
            return { type: -2, code: code, msg:  p.data.message || '账号未授权！', data: p.data };
        } else if (code === 500) {
            return { type: -2, code: code, msg: msgMap[code], data: p.data };
        }
        return { type: -2, code: code, msg: p.data.msg || '请求出错！', data: p.data };
    },
    // 请求完成时的回调函数(请求成功或失败都会被执行)
    complete(res) {
        try {
            (p => {
                const key = p.key;
                const index = option.waits.indexOf(key);
                if (index > -1) {
                    option.waits.splice(index, 1);
                }
                if (option.waits.length === 0) {
                    layer.closeWait();
                }

                clearTimeout(option.compTimer);
                option.compTimer = setTimeout(() => {
                    if (layer.isWait()) {
                        layer.closeWait();
                        option.waits = [];
                        option.alerts = [];
                    }
                }, 5000);

                const err = _getCode(p.data.code, p.status);

                if (process.env.NODE_ENV !== 'production' && p.config) {
                    console.log(p.config.url, ' --请求时长：' + (Date.now() - p.config.timestamp) + 'ms');
                }

                const exclude = [0, 401, 200, 1003, 1004, 1013, 1014, 4001, 4006, 999];

                if (!exclude.includes(err)) {
                    const msg = msgMap[err] || p.data.message || p.data.msg || p.statusText || '数据异常！';
                    const a_i = option.alerts.indexOf(key);
                    if (a_i > -1) {
                        option.alerts.splice(a_i, 1);
                        return;
                    }

                    if (msg !== 'OK') {// OK的时候，是请求无返回
                        layer.fail(msg);
                    }
                }
            })(res);
        } catch (res) {
            if (option.waits.length > 0) {
                layer.closeWait();
            }
            option.waits = [];
            option.alerts = [];
            layer.toast('请求超时~');
        }
    }
});

export default instance;
