<template>
    <loading :style="boxStyle" :visible="!list.length" class="phone-template-23">
        <div class="page-width">
            <div class="title-wrap">
                <div class="title title-xl">{{ panel.title }}</div>
                <ul class="slide-tabs flex-left">
                    <li
                        v-for="(item, index) in list"
                        :key="item.id"
                        :class="{ active: index === current }"
                        @click="onChangeTab(index)"
                        class="tab w22"
                    >
                        {{ item.title }}
                    </li>
                </ul>
            </div>
            <swiper :options="options" :not-next-tick="notNextTick" class="product-items" ref="boxSwipe">
                <swiper-slide class="product-item flex-top" v-for="item in list" :key="item.id">
                    <div class="head-info flex-column">
                        <div class="name">{{ item.tab || item.title }}</div>
                        <div class="desc" v-html="item.desc.replace(/\n/g, '<br/>')">
                        </div>
                    </div>
                    <div class="cover flex-center">
                        <lazy-image :src="item.media" />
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
import swiper from 'common/plugin/swiper/swiper';
import swiperSlide from 'common/plugin/swiper/slide';

export default {
    name: 'template-23',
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
        onChangeTab(index) {
            this.current = index;
            this.$refs.boxSwipe.swiper.slideTo(index);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-23 {
    padding: 74px 0 80px;

    .title {
        text-align: center;
    }

    .slide-tabs {
        margin-top: 8px;
        height: 64px;
        width: 100%;
        border-bottom: 1px solid #d1d1d1;
        gap: 100px;

        .tab {
            flex: 1;
            line-height: 64px;
            font-size: $fs24;
            color: $gray;
            position: relative;
            cursor: pointer;
            text-align: center;
            transition: color 0.3s;

            &:before {
                content: '';
                width: 100%;
                height: 3px;
                background: #000000;
                position: absolute;
                left: 0;
                bottom: 0;
                transform: scaleX(0);
                transition: transform 0.3s;
            }

            &:hover {
                color: $black;
            }

            &.active {
                color: $black;

                &:before {
                    transform: scaleX(1);
                }
            }
        }
    }

    .product-items {
        padding-top: 40px;
    }

    .product-item {
        width: 100%;
        height: 480px;
        color: #000000;
        background: #fff;

        .cover {
            min-width: 640px;
            width: 640px;
            height: 100%;
        }

        .head-info {
            padding: 56px 40px 0;
            gap: 18px;
            align-items: flex-start;

            .name {
                line-height: 1.2;
                font-size: $fs32;
                color: $black;
            }

            .desc {
                font-size: $fs16;
                color: $gray-simple;
                line-height: 1.5;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-23 {
        padding: 72px 0 80px;

        .title {
            text-align: left;
        }

        .slide-tabs {
            margin-top: 8px;
            height: 98px;
            border-width: 2px;
            gap: 0;
            justify-content: center;

            .tab {
                flex: none;
                line-height: 98px;
                font-size: $fs36;
                font-weight: $fw700;
                color: $gray;
                transition: color 0.3s;
                display: none;
                padding: 0 14px;

                &:before {
                    height: 6px;
                }

                &.active {
                    color: $black;
                    display: inline-block;

                    &:before {
                        transform: scaleX(1);
                    }
                }
            }
        }

        .product-items {
            padding-top: 40px;
            align-items: stretch;
        }

        .product-item {
            width: 100%;
            height: 100%;
            background: $gray-light;
            flex-direction: column-reverse;

            .cover {
                min-width: 100%;
                width: 100%;
                height: 480px;
            }

            .head-info {
                padding: 36px 40px 60px;
                gap: 18px;
                align-items: flex-start;

                .name {
                    font-size: $fs36;
                }

                .desc {
                    font-size: $fs24;
                    line-height: 1.5;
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
