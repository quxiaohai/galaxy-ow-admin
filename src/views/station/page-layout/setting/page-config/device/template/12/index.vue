<template>
    <loading :visible="!list.length" :style="boxStyle" class="phone-template-12">
        <div class="page-width">
            <div class="title-wrap flex-left" v-if="panel.title">
                <div class="title title-xl">{{ panel.title }}</div>
            </div>
            <div class="product-items desktop-done">
                <div class="product-item" v-for="item in list" :key="item.id">
                    <div class="cover flex-center">
                        <lazy-image :src="item.productImg" />
                    </div>
                    <div class="head-info flex-column">
                        <div class="name">{{ item.title }}</div>
                        <div class="desc">{{ item.desc }}</div>
                        <ul class="param-items flex-top">
                            <li class="item flex-column" v-for="(spec, index) in item.specs.split('\n')" :key="index">
                                <span class="text">{{ spec.split('|')[0] }}</span>
                                <span class="value w22">{{ spec.split('|')[1] }}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <swiper :options="options" class="product-items mobile-done" :not-next-tick="notNextTick" ref="boxSwipe">
                <swiper-slide class="slide-product-item" v-for="item in list" :key="item.id">
                    <div class="product-item">
                        <div class="cover flex-center">
                            <lazy-image :src="item.productImg" />
                        </div>
                        <div class="head-info flex-column">
                            <div class="name">{{ item.title }}</div>
                            <div class="desc">
                                {{ item.desc }}
                            </div>
                            <ul class="param-items flex-top">
                                <li
                                    class="item flex-column"
                                    v-for="(spec, index) in item.specs.split('\n')"
                                    :key="index"
                                >
                                    <span class="text">{{ spec.split('|')[0] }}</span>
                                    <span class="value w22">{{ spec.split('|')[1] }}</span>
                                </li>
                            </ul>
                        </div>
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

export default {
    name: 'template-12',
    components: {
        swiper,
        swiperSlide,
        loading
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
            notNextTick: true,
            current: 0,
            options: {
                initialSlide: 0,
                slidesPerView: 'auto',
                centeredSlides: false,
                loop: true,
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
        }
    },
    mounted() {},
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

.phone-template-12 {
    padding: 74px 0 80px;
    width: 100%;

    .product-items {
        align-items: stretch;
        gap: 30px 25px;
        padding-top: 26px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);

        &.mobile-done {
            display: none;
        }
    }

    .product-item {
        max-width: 410px;
        height: 100%;
        color: #000000;
        border: 1px solid #eee;
        background: #fff;

        .cover {
            padding: 10px 40px;
            height: 280px;
            background-color: $gray-light;

            .image {
                object-fit: contain;
            }
        }

        .head-info {
            padding: 26px 24px;
            gap: 10px;
            align-items: flex-start;

            .name,
            .desc {
                line-height: 1.2;
            }

            .name {
                font-weight: $fw700;
                font-size: $fs24;
                letter-spacing: -0.48px;
            }

            .desc {
                font-size: $fs14;
                color: rgba($black, 0.7);
            }
        }

        .param-items {
            padding-top: 24px;
            line-height: 1.2;
            flex-wrap: wrap;
            width: 100%;
            gap: 20px 0;

            .item {
                width: 33%;
            }
            .text {
                color: $gray;
            }
            .value {
                padding-top: 3px;
                color: $black;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .main-product-slide {
        padding: 100px 0 0;

        .title-wrap {
            flex-direction: column;
            align-items: flex-start;
            gap: 40px;
        }

        .page-width {
            padding-right: 0;
        }

        .slide-tabs {
            gap: 45px;

            .tab {
                line-height: 62px;
                font-size: $fs30;
                padding: 0 8px;

                &:before {
                    margin-left: 0;
                    width: 100%;
                    height: 4px;
                    bottom: 0;
                }
            }
        }

        .product-items {
            gap: 0;
            padding-top: 60px;
            &.desktop-done {
                display: none;
            }
            &.mobile-done {
                display: block;
            }
        }

        .slide-product-item {
            width: 624px;
        }

        .product-item {
            max-width: 100%;
            width: 600px;
            height: 774px;
            border-width: 2px;

            .cover {
                padding: 10px 60px;
                height: 400px;
            }

            .head-info {
                padding: 44px 36px;
                gap: 12px;

                .name {
                    font-size: $fs36;
                    letter-spacing: -0.72px;
                }

                .desc {
                    font-size: $fs24;
                }
            }

            .param-items {
                padding-top: 44px;
                gap: 26px 0;

                .text {
                    font-size: $fs20;
                }
                .value {
                    font-size: $fs24;
                    padding-top: 6px;
                }
            }
        }
    }
}
</style>
