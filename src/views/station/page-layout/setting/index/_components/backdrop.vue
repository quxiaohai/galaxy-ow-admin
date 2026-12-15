<template>
    <div class="banner-box" v-if="bannerList.length > 0 && bannerList[0].imageUrl">
        <swiper
            :options="{autoplay: 5000}"
            class="applet-swipe"
            :not-next-tick="true"
        >
            <swiper-slide
                class="slide"
                v-for="(url, i) in bannerList"
                :key="i"
            >
                <media-show :preview="false" :url="url.imageUrl" />
            </swiper-slide>
        </swiper>
    </div>
</template>

<script>

import swiper from 'common/plugin/swiper/swiper.vue';
import swiperSlide from 'common/plugin/swiper/slide.vue';
import mediaShow from 'common/components/media-show.vue';

export default {
    name: 'backdrop',
    props: {
        bannerList: Array
    },
    components: {
        swiper,
        swiperSlide,
        mediaShow
    }
};
</script>

<style lang="scss" scoped>
.banner-box {
    position: sticky;
    left: 0;
    top: 20px;
    width: 375px;
    height: 667px;
}
</style>
