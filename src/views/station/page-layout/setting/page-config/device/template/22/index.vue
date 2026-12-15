<template>
    <loading :style="boxStyle" :visible="!list.length" class="phone-template-22">
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">{{ panel.title }}</div>
            </div>
            <div class="swiper-desktop desktop-done flex-left">
                <div class="slide-box flex-top" :style="slideStyle">
                    <div
                        class="slide-item"
                        :class="{ active: index === selected }"
                        v-for="(item, index) in list"
                        :key="item.id"
                    >
                        <div class="slice-info">
                            <media-show :url="item.media" />
                            <div class="name">{{ item.title }}</div>
                        </div>
                    </div>
                </div>
                <div class="control-box flex-right">
                    <circle-button @click="onSlidePrev" :disabled="selected === 0" icon="arrow-left" class="prev" />
                    <circle-button
                        @click="onSlideNext"
                        :disabled="selected === totalCount - 1"
                        icon="arrow-right"
                        class="next"
                    />
                </div>
            </div>
            <swiper
                :options="options"
                class="card-items mobile-done:flex flex-top"
                :not-next-tick="notNextTick"
                ref="boxSwipe"
            >
                <swiper-slide class="slide-card-item" v-for="item in list" :key="item.id">
                    <div class="card-item">
                        <div class="cover flex-center">
                            <media-show :url="item.media" />
                        </div>
                        <div class="content-info flex-column">
                            <div class="name">{{ item.title }}</div>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
            <div class="mobile-done:flex dots flex-center">
                <span v-for="n in totalCount" class="dot" :key="n" :class="{ active: n === current + 1 }"></span>
            </div>
        </div>
    </loading>
</template>

<script>
import loading from 'common/components/loading';
import circleButton from 'common/components/circle-button';
import swiper from 'common/plugin/swiper/swiper';
import swiperSlide from 'common/plugin/swiper/slide';
import MediaShow from 'common/components/media-show.vue';

export default {
    name: 'template-22',
    components: {
        MediaShow,
        swiper,
        swiperSlide,
        loading,
        circleButton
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
            selected: 0,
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
    computed: {
        boxStyle() {
            if (this.panel?.backgroundColor) {
                return {
                    backgroundColor: this.panel.backgroundColor
                };
            }
            return null;
        },
        slideStyle() {
            return {
                transform: `translateX(-${this.selected * 290}px)`
            };
        },
        totalCount() {
            return this.list.length;
        }
    },
    methods: {
        onSlidePrev() {
            this.selected -= 1;
            this.selected = Math.max(0, this.selected);
        },
        onSlideNext() {
            this.selected += 1;
            this.selected = Math.min(4, this.selected);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-22 {
    padding: 74px 0 80px;
    background-color: $white;
    overflow: hidden;

    .title-wrap {
        padding-bottom: 26px;
    }

    .control-box {
        position: absolute;
        right: 0;
        bottom: 0;
    }

    .swiper-desktop {
        padding-right: 0;
        overflow: hidden;
        position: relative;
    }

    .slide-box {
        transition: transform 0.5s linear;
        height: 702px;
    }

    .slide-item {
        width: 290px;
        height: 480px;
        white-space: nowrap;
        padding-right: 16px;
        transition: width 0.5s linear, height 0.5s linear;

        &.active {
            width: 716px;
            height: 702px;
        }

        .slice-info {
            width: 100%;
            height: 100%;
            position: relative;
            background: $black;
        }

        .name {
            width: 100%;
            left: 0;
            bottom: 0;
            position: absolute;
            color: $white;
            font-size: $fs24;
            line-height: 1.2;
            padding: 30px;
        }
    }

    .control-box {
        gap: 20px;
    }
}

@media screen and (max-width: 799px) {
    .phone-template-22 {
        padding: 74px 0 80px;

        .page-width {
            padding-right: 0;
        }

        .title-wrap {
            padding-bottom: 32px;
        }

        .card-items {
            gap: 20px;
        }

        .control-box {
            gap: 20px;
        }

        .slide-card-item {
            width: 616px;
        }

        .card-item {
            width: 600px;
            height: 670px;

            .cover {
                width: 100%;
                height: 100%;
            }

            .content-info {
                position: absolute;
                bottom: 0;
                left: 0;
                padding: 40px;

                .name {
                    font-size: $fs36;
                    color: $white;
                    line-height: 1.2;
                }
            }
        }

        .dots {
            padding-top: 40px;
            gap: 16px;

            .dot {
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: #e0e0e0;
                transition: background-color 0.3s;

                &.active {
                    background: #000000;
                }
            }
        }
    }
}
</style>
