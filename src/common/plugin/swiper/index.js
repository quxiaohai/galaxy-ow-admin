/**
 * Vue-awesome-swiper
 * @author Surmon.me
 */
import Swiper from './js/swiper';
import SwiperComponent from './swiper.vue';
import SlideComponent from './slide.vue';
if (typeof window !== 'undefined') {
    window.Swiper = Swiper;
}

var swiper = {
    swiperSlide: SlideComponent,
    swiper: SwiperComponent,
    swiperPlugins: Swiper.prototype.plugins,
    install: function (Vue) {
        Vue.component(SwiperComponent.name, SwiperComponent);
        Vue.component(SlideComponent.name, SlideComponent);
    }
};

export default swiper;
