import Vue from 'vue';
import App from './App.vue';
import http from 'common/util/http';
import router from 'common/router';
import store from 'common/store';
import Ant from 'ant-design-vue';
import 'ant-design-vue/dist/antd.less';
import layer from 'common/plugin/dialog';
import lazyImage from 'common/plugin/lazy-image';
import preview from 'common/plugin/media-preview';
import modelBox from 'common/components/model-box/index';
import modelBoxText from 'common/components/model-box/text';
import formBox from 'common/components/form-box';
import textBox from 'common/components/text-box';
import searchBox from 'common/components/search-box';
import imgApi from 'assets/images';
import query from 'lib/json/query';
import api from 'common/api';
import broadcast from 'lib/comp/broadcast';
import 'common/directives/href';
import 'common/directives/scroll';
import 'common/util/polyfill';
import crop from 'common/plugin/crop-image';
import eventBus from 'lib/comp/event-bus';

export const $event = eventBus();

Vue.config.productionTip = false;
// 全部请求
Vue.prototype.$http = http;
// 全局弹框组件
Vue.prototype.$layer = layer;
// 全局API
Vue.prototype.$api = api;
// 当前作用域广播消息传播
Vue.prototype.$broadcast_ = broadcast;
Vue.prototype.eventBus = $event;

Vue.component(modelBox.name, modelBox);
Vue.component(formBox.name, formBox);
Vue.component(textBox.name, textBox);
Vue.component(searchBox.name, searchBox);
Vue.component(modelBoxText.name, modelBoxText);

Vue.use(Ant);
Vue.use(lazyImage);
Vue.use(preview);
// 注册图片裁剪
Vue.use(crop);

Vue.prototype.$global = {
    imgApi: imgApi,
    query: query
};

const Bus = new Vue();
new Vue({
    el: '#app',
    router,
    store,
    data() {
        return {
            Bus
        };
    },
    render: h => h(App)
});
