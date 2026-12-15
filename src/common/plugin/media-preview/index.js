/********************
 * 使用方式 支持以下三种传参方式
 * this.$preview.media(['xxxxx']
 * |[{url: 'xxxxx', type: 'video'}, {url: 'xxxxx', type: 'image'}]
 * |{sources: [{url: 'xxxxx', type: 'video', poster: ''}, {url: 'xxxxx', type: 'image'}], current: 0})
 */
import preview from './preview';

preview.install = Vue => {
    let _media = null;
    Vue.prototype.$preview = {
        media: mediaList => {
            _media = Vue.prototype.$layer.popup({
                autoHide: false,
                showCenter: true
            });

            _media.loader('<preview @hide="hide" :media-list="mediaList"/>', {
                components: {
                    preview
                },
                data() {
                    return {
                        mediaList
                    };
                },
                methods: {
                    hide() {
                        Vue.prototype.$preview.hide();
                    }
                }
            });

            _media.show();
        },
        hide: () => {
            _media && _media.hide(_media.destroy);
            _media = null;
        }
    };
};

export default preview;
