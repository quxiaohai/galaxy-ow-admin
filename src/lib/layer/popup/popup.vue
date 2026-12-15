<template>
    <transition :name="animate.name"
                @before-enter="animate.beforeEnter"
                @enter="animate.enter"
                @leave="animate.leave"
                @after-enter="afterEnter"
                @after-leave="afterLeave"
                :css="true">
        <div v-show="isShow" class="m-popup" :style="getStyle">
            <div class="progress-bar" v-if="progressBar.show && progressBar.showTime > 0">
                <div class="bar" :style="getTime" :class="control"></div>
            </div>
            <div class="pull-down-bar" v-if="option.pullDownHide" :style="pullStyle">{{ pullText }}关闭</div>
        </div>
    </transition>
</template>
<script>
import OverlayManager from 'lib/layer/overlay';
import {getUniqueId, getZIndex} from 'lib/util/digit';
import {fire, bind, unbind, once, bus} from 'lib/comp/bus';
import {lock, isLock, unLock} from 'lib/util/lock';
import contains from 'lib/dom/contains';
import getSize from 'lib/dom/getSize';
import animate from './animate';
import {isString, isNumber, isFunction, isArray, isNode, isObject} from 'lib/util/dataType';
import simulationScrollX from 'simulation-scroll-x';
import simulationScrollY from 'simulation-scroll-y';
import ComponentHistory from 'lib/util/history';
import browser from 'lib/util/browser';
import Vue from 'vue';
import Finger from 'finger-mover';

export default {
    name: 'popup',
    props: {
        option: {
            type: Object,
            default() {
                return {
                    /********
                     * 支持参数
                     absolute: {
                            type: Boolean,
                            default: false
                          },
                     top: {
                            type: [String, Number],
                            default: "auto"
                          },
                     left: {
                            type: [String, Number],
                            default: "auto"
                          },
                     right: {
                            type: [String, Number],
                            default: "auto"
                          },
                     bottom: {
                            type: [String, Number],
                            default: "auto"
                          },
                     width: {
                            type: [String, Number],
                            default: "auto"
                          },
                     height: {
                            type: [String, Number],
                            default: "auto"
                          },
                     progressBar: {
                            type: Object,
                            default () {
                              return {}
                            }
                          },
                     overlay: {
                            type: Object,
                            default () {
                              return {}
                            }
                          },
                     autoHide: {
                            type: Boolean,
                            default: false
                          },
                     showCenter: {// 显示的时候保持居中
                            type: Boolean,
                            default: false
                          },
                     animate: {
                            type: Object,
                            default () {
                              return {}
                            }
                          },
                     initIndex: Number,
                     history: {//是否支持创建历史记录
                            type: Boolean,
                            default: false
                          },
                     forward: {//是否要支持浏览器前进显示
                            type: Boolean,
                            default: false
                          },
                     stop: {//是否禁止底层body滚动
                            type: Boolean,
                            default: false
                         },
                     pullDownHide: {//下拉关闭
                            type: Boolean,
                            default: false
                         }
                     ****/
                };
            }
        }
    },
    created() {
        this.uniqueId = getUniqueId();
        this._childApp = [];
        this.overlay.overlayClick = this.get('overlayClick');
        if (this.option.history) {
            this.history = new ComponentHistory({
                hide: this.hide,
                show: this.option.forward ? this.show : () => {
                }
            });
        }
    },
    mounted() {
        this.$el.setAttribute('uid', this.uniqueId);
        if (this.option.pullDownHide) {
            this.touchOption = {
                pageY: 0,
                moveY: 0
            };
        }
    },
    data() {
        return {
            isShow: false,
            control: '',
            pullText: '下拉',
            pullStyle: {},
            insertNode: document.body,
            animate: Object.assign({// 自定义动画
                name: 'scale', // 支持scale, fade, slide, left, top, bottom, right
                beforeEnter: function () {
                },
                enter: function () {
                },
                leave: function () {
                },
                custom: false
            }, this.option.animate || {}),
            overlay: Object.assign({// 遮罩层
                show: true,
                color: '',
                opacity: '',
                type: 'change' // 创建类型：change只改变，不创建，create每次都创建新的
            }, this.option.overlay || {}, {initIndex: this.option.initIndex}),
            progressBar: Object.assign({// 进度条
                show: false,
                color: '#6AEE00',
                opacity: 1,
                showTime: 0//默认显示时间0ms,不自动关闭
            }, this.option.progressBar || {}),
            zIndex: getZIndex(),
            absolute: this.option.absolute,
            left: this.getUnit(this.option.left, 'auto'),
            top: this.getUnit(this.option.top, 'auto'),
            right: this.getUnit(this.option.right, 'auto'),
            bottom: this.getUnit(this.option.bottom, 'auto'),
            width: this.getUnit(this.option.width, 'auto'),
            height: this.getUnit(this.option.height, 'auto'),
            popupMQ: [],// 显隐队列
            busId: {},
            child: []
        };
    },
    computed: {
        getStyle() {
            return {
                'position': this.absolute ? 'absolute' : null,
                'left': this.left,
                'top': this.top,
                'right': this.right,
                'bottom': this.bottom,
                'width': this.width,
                'height': this.height,
                'z-index': this.zIndex,
                'overflow': this.option.pullDownHide ? 'hidden' : null
            };
        },
        getTime() {
            return {
                'transition': `all ${this.progressBar.showTime}ms linear`,
                'background': this.progressBar.color
            };
        }
    },
    beforeDestroy() {
        this.history && this.history.destroy();
        Object.keys(this.busId).forEach(key => {
            bus.$clear(this.busId[key]);
        });
        this._childApp?.forEach(vm => {
            vm?.$destroy();
        });
    },
    methods: {
        // 创建HTML
        createHTML(html) {
            let box = this.$el;
            if (isString(html)) {
                box.innerHTML = html;
                let nodes = [].slice.call(box.querySelectorAll('[ref]'));
                let ref = this.$refs;
                nodes.forEach(item => {
                    let name = item.getAttribute('ref');
                    item.removeAttribute('ref');
                    let res = ref[name];
                    if (res) {
                        if (isArray(res)) {
                            ref[name].push(item);
                        } else {
                            ref[name] = [res, item];
                        }
                    } else {
                        ref[name] = item;
                    }
                });
            } else if (isNode(html)) {
                box.appendChild(html);
            }
        },
        // 添加单位
        getUnit(value, def) {
            if (!isNaN(value)) {
                return value + 'px';
            } else if (isString(value)) {
                return value;
            }
            return def || value;
        },
        bindEvent() {
            if (this.option.autoHide) {
                if (this.overlay.show) {
                    this.bind('overlayClick', this.autoClickHide);
                } else {
                    document.body.addEventListener('click', this.autoClickHide);
                }

            }
            if (this.finger || this.option.stop) {
                // 禁用底层滚动
                if (browser.isPc) {
                    document.body.classList.add('body-hidden');
                } else {
                    document.body.addEventListener('touchmove', this.stopScroll, {passive: false});
                }
            }

            if (this.option.pullDownHide) {
                this.$el.addEventListener('touchstart', this.touchStart, {passive: false});
                this.$el.addEventListener('touchmove', this.touchMove, {passive: false});
                this.$el.addEventListener('touchend', this.touchEnd, {passive: false});
            }
        },
        unbindEvent() {
            if (this.option.autoHide) {
                if (this.overlay.show) {
                    this.unbind('overlayClick', this.autoClickHide);
                } else {
                    document.body.removeEventListener('click', this.autoClickHide);
                }
            }
            if (this.finger || this.option.stop) {
                // 解除底层滚动
                if (browser.isPc) {
                    document.body.classList.remove('body-hidden');
                } else {
                    document.body.removeEventListener('touchmove', this.stopScroll, {passive: false});
                }
            }

            if (this.option.pullDownHide) {
                this.$el.removeEventListener('touchstart', this.touchStart, {passive: false});
                this.$el.removeEventListener('touchmove', this.touchMove, {passive: false});
                this.$el.removeEventListener('touchend', this.touchEnd, {passive: false});
            }
        },
        touchStart(ev) {
            if (ev.touches.length === 1) {
                this.touchOption.pageY = ev.touches[0].pageY;
            }
        },
        touchMove(ev) {
            if (ev.touches.length === 1) {
                this.touchOption.moveY = Math.min(150, ev.touches[0].pageY - this.touchOption.pageY);
                this.pullStyle = {
                    transform: `translate3d(0, ${this.touchOption.moveY}px, 0)`,
                    transition: `transform 0s`
                };
                this.pullText = this.touchOption.moveY > 80 ? '释放' : '下拉';
            }
        },
        touchEnd() {
            const o = this.touchOption;
            if (o.pageY > 0 && o.moveY > 80) {
                this.hide(() => {
                    this.pullStyle = {
                        transform: `translate3d(0, 0, 0)`,
                        transition: `transform 0s`
                    };
                }, 'touch');
            } else {
                this.pullStyle = {
                    transform: `translate3d(0, 0, 0)`,
                    transition: `transform 0.3s`
                };
            }
            o.pageY = 0;
            o.moveY = 0;
        },
        autoClickHide(opt) {
            if (contains(this.$el, opt.el || opt.target)) return;
            this.hide(null, 'auto');
        },
        afterEnter() {// 显示动画结束
            this.fire('animateShow');
        },
        afterLeave() {
            this.fire('animateHide');
        },
        // 使用进度条
        useProgress() {
            if (this.progressBar.showTime > 0) {
                if (this.progressBar.show) {
                    this.$nextTick(() => {
                        setTimeout(() => {
                            this.control = 'progress-leave';
                        }, 50);
                    });
                }

                let time = 50;
                const timer = setInterval(() => {
                    if (time >= this.progressBar.showTime) {
                        this.hide(null, 'time');
                        clearInterval(timer);
                    }
                    this.fire('progress', Math.max(0, this.progressBar.showTime - time));
                    time += 50;
                }, 50);
            }
        },
        initProgress() {
            this.progressBar.show && (this.control = '');
        },
        // 获取key
        get(key) {
            if (this.busId[key]) {
                return this.busId[key];
            } else {
                this.busId[key] = getUniqueId();
            }
            return this.busId[key];
        },
        // 添加函数
        pushMessage(fn) {
            isFunction(fn) && this.child.push(fn);
        },
        setMiddle(left, top) {
            const x = animate.format(this._size.screenWidth, left, (this._size.screenWidth - this._size.width) / 2);
            const y = animate.format(this._size.screenHeight, top, (this._size.screenHeight - this._size.height) / 2);
            this.setPosition(x, y);
        },
        setLayout(left, top, right, bottom) {
            if (this.option.showCenter) {// 居中
                this.setMiddle(left, top);
            } else {
                this.setPosition(left, top, right, bottom);
            }
        },
        fire(type, opts) {
            fire(this.get(type), opts);
        },
        stopScroll(e) {
            e.preventDefault();
        },

        // 创建动画样式
        createStyle() {
            const call = animate[this.animate.name];
            if (!call) {
                return;
            }
            const id = 'm-popup-style';
            let style = document.getElementById(id);
            if (style) {
                style.innerHTML = call(this._size, this.left, this.top, this.right, this.bottom);
            } else {
                style = document.createElement('style');
                style.id = id;
                style.innerHTML = call(this._size, this.left, this.top, this.right, this.bottom);
                document.getElementsByTagName('head')[0].appendChild(style);
            }
        },

        // 执行popup队列
        runMQ() {
            if (isLock(this.uniqueId)) {
                return;
            }

            const res = this.popupMQ.shift() || {};
            if (res.type === 'show') {
                this.popupShow.apply(this, res.args);
            } else if (res.type === 'hide') {
                this.popupHide.apply(this, res.args);
            }
        },

        // 显示Popup
        popupShow(left, top, right, bottom, callback) {
            if (this.getStatus()) {
                isFunction(callback) && callback();
                this.$el.classList.add('gently-move');
                setTimeout(() => {
                    this.$el.classList.remove('gently-move');
                }, 300);
                this.setLayout(left, top, right, bottom);
                return this;
            }

            lock(this.uniqueId);

            if (this.overlay.show) {// 显示overlay
                OverlayManager.open(this.overlay);
                this.setTop();
            }

            this._size = getSize(this.$el);
            this.createStyle();
            this.setLayout(left, top, right, bottom);
            this.insertNode.appendChild(this.$el);
            // 显示之前
            this.fire('beforeShow', {type: 'beforeShow'});
            this.$nextTick(() => {
                setTimeout(() => {
                    this.isShow = true;
                    this.bindEvent();
                    this.useProgress();
                    if (this.history && !isObject(left)) {
                        this.history.push('popup');
                    }
                }, 0);
            });

            this.once('animateShow', _ => {
                unLock(this.uniqueId);
                this.fire('show', {type: 'show'});
                // 刷新模拟滚动,解决浏览器中滚动导航会缩起来的问题
                this.finger && this.finger[1].forEach(finger => {
                    finger[0].refreshSize();
                    if (finger[1]) {
                        finger[1].refreshSize();
                    }
                });
                isFunction(callback) && callback();
                this.runMQ();
            });
        },
        // 关闭Popup
        popupHide(callback, state, data) {
            if (!this.getStatus()) {// 关闭状态
                if (isFunction(callback) && callback !== this.destroy) {
                    callback();
                }
                return this;
            }

            lock(this.uniqueId);

            this.once('animateHide', _ => {
                unLock(this.uniqueId);
                this.fire('hide', {type: 'hide', state: state || 'close', data: data || {}});
                isFunction(callback) && callback();
                this.initProgress();
                this.insertNode.removeChild(this.$el);
                this.overlay.show && OverlayManager.close(this.overlay);
                this.runMQ();
            });

            this.fire('beforeHide', {type: 'hide', state: state || 'close', data: data || {}});
            this.isShow = false;
            this.unbindEvent();
            if (this.history && !isObject(callback)) {
                this.history.back(state === 'close-all');
            }

            return this;
        },

        /*** ----以下方法，支持外部调用---- ****/
        // 显示
        show(left, top, right, bottom, callback) {
            this.popupMQ.push({type: 'show', args: [...arguments]});
            this.runMQ();
            return this;
        },
        hide(callback, state, data) {
            this.popupMQ.push({type: 'hide', args: [...arguments]});
            this.runMQ();
            return this;
        },
        // 插入节点
        setInsertNode(node) {
            if (isNode(node)) {
                this.insertNode = node;
            } else {
                this.insertNode = document.body;
            }
            return this;
        },
        // 设置移动动画
        setAniCenter(left, top) {
            this.$el.classList.add('gently-move');
            setTimeout(() => {
                this.$el.classList.remove('gently-move');
            }, 300);
            this.$nextTick(() => {
                this.setMiddle(left, top);
            });
            return this;
        },
        setPosition(left, top, right, bottom) {
            if (isNumber(left) || isString(left)) {
                this.left = this.getUnit(left);
            }
            if (isNumber(top) || isString(top)) {
                this.top = this.getUnit(top);
            }
            if (isNumber(right) || isString(right)) {
                this.right = this.getUnit(right);
            }
            if (isNumber(bottom) || isString(bottom)) {
                this.bottom = this.getUnit(bottom);
            }
            return this;
        },
        // 发送信息
        postMessage(option) {//通讯模块
            this.child.forEach(fn => fn(option));
            return this;
        },
        // 顶层显示
        setTop(index) {
            if (isNumber(this.option.initIndex)) {
                this.zIndex = isNumber(index) ? index : this.option.initIndex;
            } else {
                this.zIndex = isNumber(index) ? index : getZIndex();
            }
            return this;
        },
        // 显示状态
        getStatus() {
            return this.isShow;
        },
        destroy() {
            this.fire('destroy', {type: 'destroy'});
            this.$destroy();
        },
        bind(type, fn) {
            isFunction(fn) && bind(this.get(type), fn);
            return this;
        },
        once(type, fn) {
            isFunction(fn) && once(this.get(type), fn);
            return this;
        },
        unbind(type, fn) {
            isFunction(fn) && unbind(this.get(type), fn);
            return this;
        },
        // 装载vue组件
        loader(html, opts) {

            if (isObject(html)) {
                opts = html;
                html = opts.template;
            } else if (isArray(html)) {
                const result = [];
                html.forEach(item => {
                    result.push(this.loader(item));
                });
                return result;
            }

            let node = document.createElement('DIV');
            this.$el.appendChild(node);

            let isSend = false;
            Object.keys(opts.components).forEach(res => {
                const before = res || '__';
                const after = before.replace(/([A-Z])/g, txt => {
                    return '-' + txt.toLowerCase();
                });
                const reg = html.indexOf(before) > -1 ? new RegExp(before) : html.indexOf(after) > -1 ? new RegExp(after) : null;
                if (!!reg && html.indexOf('@send') === -1) {
                    isSend = true;
                    opts.template = html.replace(reg, txt => {
                        return `${txt} @send='_postMessage' `;
                    });

                }
            });

            if (isSend) {
                opts.methods = opts.methods || {};
                opts.methods._postMessage = obj => {
                    this.fire('message', obj);
                };
            } else {
                opts.template = html;
            }

            opts.store = this.$store;
            opts.router = this.$router;
            let Content = Vue.extend(opts);
            const vm = new Content().$mount(node);
            this._childApp.push(vm);
            return vm;
        },
        // 添加模拟滚动
        scroll(el, option = {}) {

            if (!this.finger) {
                this.finger = [[], []];
            }

            const index = this.finger[0].indexOf(el);
            if (index > -1) {
                return this.finger[1][index];
            }

            const plugins = [];
            if (option.scrollX) {
                if (isObject(option.scrollX)) {
                    plugins.push(simulationScrollX(option.scrollX));
                } else {
                    plugins.push(simulationScrollX());
                }
            }
            if (option.scrollY) {
                if (isObject(option.scrollY)) {
                    plugins.push(simulationScrollY(option.scrollY));
                } else {
                    plugins.push(simulationScrollY());
                }
            }

            const finger = new Finger({
                el: el,
                plugins: plugins
            });

            this.finger[0].push(el);
            this.finger[1].push(finger);

            return finger;
        }
    }
};
</script>
<style lang="scss" scoped>
.m-popup {
    position: fixed;
    left: 0;
    top: 0;

    &.gently-move {
        transition: all .3s;
    }
}

.slide-enter-active, .slide-leave-active,
.left-enter-active, .left-leave-active,
.top-enter-active, .top-leave-active,
.right-enter-active, .right-leave-active,
.bottom-enter-active, .bottom-leave-active,
.fade-enter-active, .fade-leave-active,
.scale-enter-active, .scale-leave-active,
.skew-enter-active, .skew-leave-active {
    transition: all .2s;
}

.scale-enter, .scale-leave-to {
    transform: scale(0.8) !important;
    opacity: 0.2 !important;
}

.skew-enter {
    transform: scale(1, 0.7) !important;
    opacity: 0.5 !important;
    transform-origin: center top !important;
}

.skew-leave-to {
    opacity: 0 !important;
    transform: scale(1, 0.7) !important;
    -webkit-transform-origin: center bottom !important;
}

.fade-enter, .fade-leave-to {
    opacity: 0 !important;
}

.slide-enter {
    transform: translateY(-100%) !important;
    opacity: 0 !important;
}

.slide-leave-to {
    transform: translateY(100%) !important;
    opacity: 0 !important;
}

/*
.left-enter,.left-leave-to {
  transform: translateX(-200%) !important;
}
.top-enter,.top-leave-to {
  transform: translateY(-200%) !important;
}
.right-enter,.right-leave-to {
  transform: translateX(200%) !important;
}
.bottom-enter,.bottom-leave-to {
  transform: translateY(200%) !important;
}
**/
.pull-down-bar {
    position: absolute;
    top: -50px;
    left: 50%;
    background-color: rgba(#fff, 0.9);
    box-shadow: 0 0 5px rgba(#000, 0.1);
    width: 100px;
    margin-left: -50px;
    line-height: 40px;
    border-radius: 40px;
    font-size: 12px;
    color: #BDBDBD;
    text-align: center;
    z-index: 999;
}

.progress-bar {
    width: 100%;
    height: 2px;
    z-index: 1000;
    position: absolute;
    top: 0;
    left: 0;
    overflow: hidden;

    .bar {
        width: 100%;
        background: #000;
        height: 2px;
        transform: translateZ(0);

        &.progress-leave {
            transform: translate3d(-100%, 0, 0);
        }
    }
}


</style>
