/**
 * 穆辰 2020/06/01.
 * sessionStorage | localStorage 存储
 */

import cookie from 'js-cookie';
import clone from 'lib/json/clone';

const _Storage = {
    __cache: {},
    set(key, val) {
        const storage = this === 'session' ? window.sessionStorage : window.localStorage;
        const type = Object.prototype.toString.call(val).slice(8, -1).toLowerCase();
        storage.setItem(key, JSON.stringify({type: type, value: val}));
        _Storage.__cache[key] = clone(val);
    },
    get(key) {
        if (_Storage.__cache[key] !== undefined) {
            return clone(_Storage.__cache[key]);
        }

        const storage = this === 'session' ? window.sessionStorage : window.localStorage;
        let res = storage.getItem(key);

        if (res) {
            res = JSON.parse(res);
            _Storage.__cache[key] = res.value;
            if (res.type === 'number') {
                _Storage.__cache[key] = parseFloat(res.value);
            } else if (res.type === 'boolean') {
                _Storage.__cache[key] = res.value === 'true';
            }
            return clone(_Storage.__cache[key]);
        }
        return null;
    },
    clear(key) {
        const storage = this === 'session' ? window.sessionStorage : window.localStorage;
        if (typeof key === 'string') {
            delete _Storage.__cache[key];
            storage.removeItem(key);
        } else {
            _Storage.__cache = [];
            storage.clear();
        }
    },
    session: {
        set(key, val) {
            _Storage.set.call('session', key, val);
        },
        get(key) {
            return _Storage.get.call('session', key);
        },
        clear(key) {
            _Storage.clear.call('session', key);
        }
    },
    cookie: {
        set(key, val, config) {
            cookie.set(key, val, config);
        },
        get(key) {
            return cookie.getJSON(key);
        },
        clear(key) {
            if (typeof key === 'string') {
                cookie.remove(key);
            } else {
                const dataArray = document.cookie.split('; ');
                for (let i = 0; i < dataArray.length; i++) {
                    const key = dataArray[i].split('=')[0];
                    cookie.remove(key);
                }
            }
        }
    }
};

export default _Storage;
