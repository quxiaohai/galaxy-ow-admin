<template>
    <loading :visible="!list.length" class="phone-template-19" :style="boxStyle">
        <div class="page-width">
            <div class="title-wrap flex-between">
                <div class="title title-xl">{{ panel.title }}</div>
                <div class="control-box flex-right">
                    <circle-button @click="handlePrev" icon="arrow-left" class="prev" />
                    <circle-button @click="handleNext" icon="arrow-right" class="next" />
                </div>
            </div>
        </div>
        <div class="page-width swiper-wrapper">
            <swiper :options="options" class="card-items flex-top" :not-next-tick="notNextTick" ref="boxSwipe">
                <swiper-slide class="slide-card-item" v-for="item in list" :key="item.id">
                    <div class="card-item">
                        <lazy-image :src="item.image" />
                    </div>
                </swiper-slide>
            </swiper>
        </div>
    </loading>
</template>

<script>
import swiper from 'common/plugin/swiper/swiper';
import swiperSlide from 'common/plugin/swiper/slide';
import loading from 'common/components/loading';
import circleButton from 'common/components/circle-button';

export default {
    name: 'template-19',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        },
        panel: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    data() {
        return {
            notNextTick: true,
            current: 0,
            options: {
                initialSlide: 0,
                slidesPerView: 'auto',
                centeredSlides: false,
                autoplayDisableOnInteraction: false,
                loop: true,
                onSlideChangeEnd: (v) => {
                    this.current = v.realIndex;
                }
            }
        };
    },
    components: {
        swiper,
        swiperSlide,
        loading,
        circleButton
    },
    computed: {
        boxStyle() {
            if (this.panel) {
                return {
                    'background-color': this.panel.backgroundColor
                };
            }
            return null;
        }
    },
    methods: {
        handlePrev() {
            this.$refs.boxSwipe.swiper.slidePrev();
        },
        handleNext() {
            this.$refs.boxSwipe.swiper.slideNext();
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-19 {
    padding: 74px 0 80px;
    overflow: hidden;

    .title-wrap {
        padding-bottom: 26px;
    }

    .swiper-wrapper {
        padding-right: 0;
    }

    .control-box {
        gap: 20px;
    }

    .slide-card-item {
        width: 620px;
    }

    .card-item {
        width: 600px;
        height: 400px;
    }
}

@media screen and (max-width: 799px) {
    .phone-template-19 {
        padding: 96px 0 99px;

        .title-wrap {
            padding-bottom: 36px;
        }

        .control-box {
            gap: 28px;
        }

        .slide-card-item {
            width: 620px;
        }

        .card-item {
            width: 600px;
            height: 400px;
        }
    }
}
</style>
