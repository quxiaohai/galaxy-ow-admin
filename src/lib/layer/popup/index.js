/**
 * popup浮层
 * 穆辰 2020-07-01
 * 子模块往外派发事件，默认支持this.$emit('send', {})
 * 可以通用popup.bind('message', res => {})监听
 *
 * 使用方法：
 * 例1，装载使用VUE组件
 * const popup = this.$layer.popup({
 *   left: 0,
 *   bottom: 0,
 *   animate: {name: 'left'},
 *   autoHide: true
 * });
 * popup.loader({
 *   template: '<app/>',
 *   components: { App}
 * });
 * 或者
 * popup.loader('<app/>', {
 *   components: { App}
 * });
 * 或者,支持装载N个vue组件
 * popup.loader([
 *  {
 *   template: '<app/>',
 *   components: { App}
 *  },
 *  {
 *   template: '<child/>',
 *   components: { Child}
 *  }
 * ]);
 *
 * popup.show();
 *
 * 例2，装载HTML代码快或者EJS
 * const popup = this.$layer.popup('<div><ul ref="ul"><li ref="li"></li></ul></div>', {
 *   left: 0,
 *   bottom: 0,
 *   animate: {name: 'left'},
 *   autoHide: true
 * });
 *
 * popup.show();
 * popup.$refs.li.innerHTML = '这是测试'
 *
 */

import Vue from 'vue';
import popup from './popup.vue';
import contains from 'lib/dom/contains';
import {bus} from 'lib/comp/bus';
import {isObject} from 'lib/util/dataType';

const _popup_object_ = [];

// 添加子模块通讯方法
/***
 * 例：
 * const root = this.$popup();
 * root.message(res => {
 *
 * });
 *
 */
Vue.prototype.$popup = function () {
    let _vm = null;
    _popup_object_.forEach(p => {
        if (_vm === null && contains(p.$el, this.$el)) {
            _vm = p;
        }
    });

    return {
        // 显示
        show(...args) {
            _vm && _vm.show(...args);
        },
        // 关闭
        hide(...args) {
            _vm && _vm.hide(...args);
        },
        // 监听beforeShow,show,beforeHide,hide,destroy
        bind(evt, fn) {
            _vm && _vm.bind(evt, fn);
        },
        // 解除监听
        unbind(evt, fn) {
            _vm && _vm.unbind(evt, fn);
        },
        // 居中
        setMiddle(...args) {
            _vm && _vm.setAniCenter(...args);
        },
        // 监听消息
        message(fn) {
            _vm && _vm.pushMessage(fn);
        },
        /*****
         * 参数说明：
         * el：要模拟滚动的节结
         * option: {scrollX: true || {配置信息}, scrollY: true || {配置信息}}
         * 配置信息参考：https://fmover.hcysun.me/#/zh-cn/plugins/simulation-scroll-y
         */
        scroll(el, option) {
            if (_vm) {
                return _vm.scroll(el, option);
            }
            return null;
        }
    };
};

export default function (html, opts, plugin) {
    let bool = isObject(html);
    const vueOption = Object.assign({
        el: document.createElement('DIV'),
        data() {
            return {
                option: bool ? html : opts
            };
        },
        template: '<popup :option="option" ref="popup"></popup>',
        components: {popup}
    }, bool ? opts || {} : plugin || {});

    const vm = new Vue(vueOption);

    const rs = vm.$refs.popup;

    if (!bool) {
        rs.createHTML(html);
    }

    _popup_object_.push(rs);

    bus.$once(rs.get('destroy'), () => {
        _popup_object_.forEach((item, index) => {
            if (item === rs) {
                _popup_object_.splice(index, 1);
            }
        });
    });

    return rs;
};