<template>
    <loading :style="boxStyle" :visible="!list.length" class="phone-template-20">
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">{{ panel.title }}</div>
            </div>
            <div class="swiper-desktop desktop-done flex-top">
                <div class="slide-content flex-column">
                    <div
                        class="slide-wrap flex-column"
                        :class="{ active: index === current }"
                        v-for="(item, index) in list"
                        :key="item.id"
                    >
                        <div class="name">{{ item.title }}</div>
                        <div class="desc" v-html="item.desc.replace(/\n/g, '<br/>')"></div>
                    </div>
                    <div class="control-box flex-left">
                        <circle-button @click="handlePrev" :disabled="current === 0" icon="arrow-left" class="prev" />
                        <circle-button
                            @click="handleNext"
                            :disabled="current === totalCount - 1"
                            icon="arrow-right"
                            class="next"
                        />
                    </div>
                </div>
                <swiper :options="options" class="card-items flex-top" :not-next-tick="notNextTick" ref="boxSwipe1">
                    <swiper-slide class="card-item" v-for="item in list" :key="item.id">
                        <div class="media flex-center">
                            <media-show :url="item.media" />
                        </div>
                    </swiper-slide>
                </swiper>
            </div>
            <swiper
                :options="options"
                class="card-items mobile-done:flex flex-top"
                :not-next-tick="notNextTick"
                ref="boxSwipe2"
            >
                <swiper-slide class="slide-card-item" v-for="item in list" :key="item.id">
                    <div class="card-item">
                        <div class="cover flex-center">
                            <media-show :url="item.media" />
                        </div>
                        <div class="content-info flex-column">
                            <div class="name">{{item.title}}</div>
                            <div class="desc">
                                {{ item.desc }}
                            </div>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
        </div>
    </loading>
</template>

<script>
import loading from 'common/components/loading';
import circleButton from 'common/components/circle-button';
import swiper from 'common/plugin/swiper/swiper';
import swiperSlide from 'common/plugin/swiper/slide';
import mediaShow from 'common/components/media-show.vue';

export default {
    name: 'template-20',
    components: {
        swiper,
        swiperSlide,
        loading,
        circleButton,
        mediaShow
    },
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
            active: 1,
            current: 0,
            notNextTick: true,
            options: {
                initialSlide: 0,
                slidesPerView: 'auto',
                centeredSlides: false,
                autoplayDisableOnInteraction: false,
                onSlideChangeEnd: (v) => {
                    this.current = v.realIndex;
                }
            }
        };
    },
    computed: {
        boxStyle() {
            if (this.panel?.backgroundColor) {
                return {
                    backgroundColor: this.panel.backgroundColor
                };
            }
            return null;
        },
        totalCount() {
            return this.list.length;
        }
    },
    methods: {
        handlePrev() {
            this.$refs.boxSwipe1.swiper.slidePrev();
        },
        handleNext() {
            this.$refs.boxSwipe1.swiper.slideNext();
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';
.phone-template-20 {
    padding: 74px 0 80px;
    background-color: #ffffff;
    overflow: hidden;

    .title-wrap {
        padding-bottom: 26px;
    }

    .swiper-desktop {
        background: $gray-light;
        position: relative;
        height: 480px;
    }

    .slide-content {
        height: 100%;
        justify-content: space-between;
        padding: 56px 40px 40px;
    }

    .slide-wrap {
        gap: 18px;
        display: none;

        &.active {
            display: flex;
        }

        .name {
            font-size: $fs32;
            font-weight: $fw700;
            color: $black;
            line-height: 1.2;
        }

        .desc {
            color: $gray-simple;
            font-size: $fs16;
            line-height: 1.5;
        }
    }

    .card-items {
        min-width: 640px;
        width: 640px;
        height: 480px;
    }

    .control-box {
        gap: 20px;
    }

    .card-item {
        width: 100%;
        height: 100%;

        .media {
            height: 100%;
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-20 {
        padding: 74px 0 80px;

        .title-wrap {
            padding-bottom: 36px;
        }

        .page-width {
            padding-right: 0;
        }

        .slide-card-item {
            width: 616px;
        }

        .card-items {
            width: 100%;
            min-width: auto;
            height: auto;
        }

        .card-item {
            width: 600px;
            background: $gray-light;

            .cover {
                height: 480px;
            }

            .content-info {
                padding: 36px 40px 42px;
                gap: 16px;

                .name {
                    font-size: $fs36;
                }

                .desc {
                    font-size: $fs24;
                    color: $gray-simple;
                    line-height: 1.41;
                }
            }
        }
    }
}
</style>
