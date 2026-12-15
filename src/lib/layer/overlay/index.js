/************
 * 遮罩层
 * 穆辰 20200701
 */
import Vue from 'vue';
import overlay from './overlay.vue';
import {getZIndex} from 'lib/util/digit';
import {bus} from 'lib/comp/bus';

const OverlayManager = {
    options: [],
    overlay: false,
    open(option) {
        if (!option || this.options.indexOf(option) !== -1) return;

        if (typeof option.initIndex === 'number') {
            option.zIndex = option.initIndex - 1;
        } else {
            option.zIndex = getZIndex();
        }

        if (this.options.filter(r => r.type === 'change').length === 0 || option.type === 'create') {
            this.showOverlay(option);
        }

        this.options.push(option);

        if (option.type === 'change') {
            this.changeOverlayStyle();
        }
    },
    close(option) {
        let index = this.options.indexOf(option);
        if (index === -1) return;
        this.options.splice(index, 1);
        if (option.type === 'create') {
            option.overlay.hide();
        }
        this.closeOverlay();
        this.changeOverlayStyle();
    },
    showOverlay(option) {
        const self = this;
        const vm = new Vue({
            el: document.createElement('DIV'),
            template: '<overlay ref="overlay" @overlayClick="overlayClick"/>',
            components: {overlay},
            methods: {
                overlayClick() {
                    self.handlerOverlayClick();
                }
            }
        });
        if (option.type === 'create') {
            option.animate = 'none';
            option.overlay = vm.$refs.overlay;
            option.overlay.show();
            option.overlay.setStyle(option);
        } else {
            this.overlay = vm.$refs.overlay;
            this.overlay.show();
        }
    },
    closeOverlay() {
        if (!this.overlay || this.options.filter(r => r.type === 'change').length > 0) return;
        this.overlay.hide();
        this.overlay = null;
    },
    changeOverlayStyle() {
        if (!this.overlay || this.options.filter(r => r.type === 'change').length === 0) return;
        const option = this.options[this.options.length - 1];
        this.overlay.setStyle(option);
    },
    handlerOverlayClick() {
        if (this.options.length === 0) return;
        const option = this.options[this.options.length - 1];
        bus.$emit(option.overlayClick, {
            option: option,
            el: option.type === 'change' ? this.overlay.$el : option.overlay.$el
        });
    }
};

export default OverlayManager;
