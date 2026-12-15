import Vue from 'vue';
import {getUniqueId} from 'lib/util/digit';
import closest from 'lib/dom/closest';
import {isNumber, isObject} from 'lib/util/dataType';
import query from 'lib/json/query';
import runtime from 'common/runtime';
import router from 'common/router';

const _vHrefList = {};

/*******
 * v-href指令
 * 支持router.push：v-href="'login'",或者v-href="{path: 'login', query: {}}"
 * 支持router.go：v-href="-1||1" === router.go(-1||1)
 * 支持router.replace：v-href.replace="'login'",或者v-href.replace="{path: 'login', query: {}}"
 * 支持v-href.verify模式，会验证是否登录，没登录会弹出登录
 * @param ev
 * @private
 */
function _bodyClickJump(ev) {
    const tar = ev.target;

    const obj = _getVNode(tar) || {};

    if (obj.event === ev.type) {// click事件
        _next(ev, tar);
        return;
    }

    if (obj.event !== 'touch' || ev.type === 'click') {// touch事件
        return;
    }

    let pageX = ev.touches[0].pageX;
    let pageY = ev.touches[0].pageY;
    let time = Date.now();
    let timer = setTimeout(() => {
        _unbindTouch();
    }, 5 * 1000);

    function _unbindTouch() {
        tar.removeEventListener('touchmove', _touchMove);
        tar.removeEventListener('touchend', _touchEnd);
    }

    function _touchMove(ev) {
        if (time > 0) {
            const x = ev.touches[0].pageX;
            const y = ev.touches[0].pageY;
            if (Math.abs(x - pageX) >= 10 || Math.abs(y - pageY) >= 10) {
                time = 0;
                clearTimeout(timer);
                _unbindTouch();
            }
        }
    }

    function _touchEnd() {
        clearTimeout(timer);
        _unbindTouch();
        if (time > 0 && Date.now() - time < 120) {
            _next(ev, tar);
        }
    }

    tar.addEventListener('touchmove', _touchMove);
    tar.addEventListener('touchend', _touchEnd);
}

document.body.addEventListener('touchstart', _bodyClickJump, false);
document.body.addEventListener('click', _bodyClickJump, false);

router.afterEach(to => {
    Object.keys(_vHrefList).forEach(k => {
        const obj = _vHrefList[k];
        if (obj.stop) {
            if (to.matched[0].path === obj.page) {
                obj.el.addEventListener('click', _bodyClickJump);
            } else {
                obj.el.removeEventListener('click', _bodyClickJump);
            }
        }
    });
});

/******
 * 设置参数
 * @param res
 * @param obj
 * @private
 */
function _changeHref(res, obj) {
    if (isObject(res)) {
        obj.path = res.path;
        obj.query = res.query;
    } else {
        obj.path = res || '';
        if (isNumber(res)) {
            obj.type = 'go';
        }
    }

    if (obj.type !== 'go' && obj.path.indexOf('http') > -1) {
        obj.type = 'http';
    }

    if (obj.type !== 'go' && obj.type !== 'http' && obj.path.substr(0, 1) !== '/') {
        obj.path = '/' + obj.path;
    }

    if (obj.type !== 'go' && obj.type !== 'http') {
        const qs = obj.path.split('?');
        obj.query = Object.assign(obj.query, query.parse(qs[1]) || {});
        obj.path = qs[0];
    }

    return obj;
}

/*******
 * 跳转
 * @param obj
 * @private
 */
function _assign(obj) {
    if (obj.verify && !runtime.isLogin(Boolean)) {
        router.push({path: '/login', query: {url: location.pathname + location.search}});
    } else if (obj.type === 'push') {
        router.push({path: obj.path, query: obj.query});
    } else if (obj.type === 'replace') {
        router.replace({path: obj.path, query: obj.query});
    } else if (obj.type === 'go') {
        router.go(obj.path);
    } else if (obj.type === 'http') {
        window.open(query.url(obj.path, obj.query));
    }
}

let _bindMap = {
    node: null,
    obj: null
};

/*********
 * 获取node
 * @param node
 * @returns {*}
 * @private
 */
function _getVNode(node) {

    if (_bindMap.node === node) {
        return _bindMap.obj;
    }

    let key = node.dataset.vkey;

    if (!key) {
        const rNode = closest(node, '[data-vkey]');
        if (rNode) {
            key = rNode.dataset.vkey;
        }
    }

    const obj = _vHrefList[key];

    if (obj) {
        _bindMap.node = node;
        _bindMap.obj = obj;
        setTimeout(() => {
            _bindMap.node = null;
            _bindMap.obj = null;
        }, 300);
    }

    return obj;
}

/*******
 * 下一步
 * @param tar
 * @param ev
 * @private
 */
function _next(ev, tar) {

    const obj = _getVNode(tar);

    if (!obj) {
        return;
    }

    ev.stopPropagation();

    if (obj.lazy) {
        setTimeout(() => {
            _assign(obj);
        }, 20);
    } else {
        _assign(obj);
    }
}

function _createHref(el, binding, res) {
    const key = getUniqueId();
    const obj = {
        lazy: binding.modifiers.lazy,
        verify: binding.modifiers.verify,
        query: {},
        type: 'push',
        event: binding.modifiers.touch ? 'touch' : 'click'
    };
    _changeHref(res, obj);
    if (binding.modifiers.replace) {
        obj.type = 'replace';
    }
    _vHrefList[key] = obj;
    el.dataset.vkey = key;
    if (binding.modifiers.stop) {
        _vHrefList[key].page = router.history.current.matched[0].path;
        _vHrefList[key].stop = true;
        _vHrefList[key].el = el;
        el.addEventListener('click', _bodyClickJump);
    }
    return obj;
}

Vue.directive('href', {
    bind(el, binding) {
        const res = binding.value;
        if (res === '') return;
        _createHref(el, binding, res);
    },
    update(el, binding) {
        const res = binding.value;
        const key = el.dataset.vkey;
        if (res === '') {
            delete _vHrefList[key];
            return;
        }
        const obj = _vHrefList[key];
        if (obj) {
            _changeHref(res, obj);
            if (binding.modifiers.replace) {
                obj.type = 'replace';
            }
        } else {
            _createHref(el, binding, res);
        }

    }
});
