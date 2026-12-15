<template>
    <loading :visible="!dots" class="phone-template-3">
        <swiper
            v-if="dots"
            :options="options"
            class="box-swipe swiper-no-swiping swiper-home"
            :not-next-tick="notNextTick"
            ref="boxSwipe"
        >
            <swiper-slide v-for="item in bannerList" :key="item.id" class="slide">
                <div class="content flex-column">
                    <div class="title-xl" v-html="item.title.replace('\n', '<br/>')">
                    </div>
                    <m-button type="plain" icon="arrow-right">
                        {{ item.buttonText }}
                    </m-button>
                </div>
                <lazy-image :src="item.desktopImg" />
            </swiper-slide>
        </swiper>
        <circle-button
            v-if="dots"
            opacity
            size="large"
            theme="light"
            class="prev slide-button"
            icon="arrow-left"
            @click="handlePrev"
        />
        <circle-button
            v-if="dots"
            opacity
            size="large"
            theme="light"
            class="next slide-button"
            icon="arrow-right"
            @click="handleNext"
        />
        <div v-if="dots" class="swiper-pagination-home swiper-pagination-clickable swiper-pagination-bullets">
            <span v-for="n in dots" :key="n" :class="{'swiper-pagination-bullet-active': n - 1 === selected}" class="swiper-pagination-bullet"></span>
        </div>
    </loading>
</template>

<script>
import swiper from 'common/plugin/swiper/swiper';
import swiperSlide from 'common/plugin/swiper/slide';
import loading from 'common/components/loading';
import mButton from 'common/components/m-button';
import circleButton from 'common/components/circle-button';

export default {
    name: 'phone-template-3',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    data() {
        return {
            selected: 0,
            slideInfo: null,
            imageMap: {},
            notNextTick: true,
            options: {
                initialSlide: 0,
                slidesPerView: 'auto',
                paginationClickable: true,
                noSwiping: true,
                loop: true,
                realIndex: 0,
                autoplay: 5000,
                onInit: () => {
                    this.$nextTick(() => {
                        setTimeout(() => {
                            this.$el.classList.add('active');
                        }, 50);
                    });
                },
                onSlideChangeStart: ({ realIndex }) => {
                    this.selected = realIndex;
                }
            }
        };
    },
    components: {
        swiper,
        swiperSlide,
        loading,
        mButton,
        circleButton
    },
    computed: {
        bannerList() {
            return this.list?.filter((item) => !!item.desktopImg) || [];
        },
        // 点数
        dots() {
            return this.bannerList?.length || 0;
        },
        boxStyle() {
            if (this.slideInfo) {
                const scale = 375 / this.slideInfo.width;
                return {
                    minHeight: 'auto',
                    height: this.slideInfo.height * scale + 'px'
                };
            }
            return null;
        }
    },
    watch: {
        bannerList() {
            this.resetSlide();
            // this.initSize();
        }
    },
    mounted() {
    },
    methods: {
        // 初始化尺寸
        handleLoad(ev) {
            this.imageMap[ev.url] = ev;
            if (this.bannerList[0].imageUrl !== this.slideInfo?.src) {
                this.slideInfo = ev;
                this.$nextTick(() => {
                    this.resetSlide();
                });
            }
        },
        handlePrev() {
            this.$refs.boxSwipe.swiper.slidePrev();
        },
        handleNext() {
            this.$refs.boxSwipe.swiper.slideNext();
        },
        initSize() {
            if (this.bannerList[0] && this.bannerList[0]?.imageUrl !== this.slideInfo?.src) {
                this.slideInfo = this.imageMap[this.bannerList[0]?.imageUrl] || this.slideInfo;
            } else if (this.bannerList.length === 0) {
                this.slideInfo = null;
            }
        },
        resetSlide() {
            const len = this.bannerList.length;
            if (len > 0) {
                clearTimeout(this._timer);
                this._timer = setTimeout(() => {
                    if (this.selected === len - 1) {
                        this.$refs.swiper?.swiper?.slideTo(0, 300);
                    } else {
                        this.$refs.swiper?.swiper?.slideNext();
                    }
                }, 3000);
            } else {
                clearTimeout(this._timer);
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-3 {
    width: 100%;
    position: relative;
    aspect-ratio: 1920 / 800;

    &.active {
        ::v-deep {
            .swiper-pagination-bullet-active:before {
                transform: translateX(0);
                opacity: 1;
            }
        }
    }

    .slide-button {
        @include top_center;
        z-index: 100;

        &.prev {
            left: 40px;
        }

        &.next {
            right: 40px;
        }
    }

    .box-swipe {
        width: 100%;
        height: 100%;
        position: relative;

        .slide {
            width: 100%;
            height: 100%;
            overflow: hidden;
        }

        .content {
            max-width: $page-width;
            @include center;
            width: 100%;
            gap: 32px;
            align-items: flex-start;
        }

        .title-xl {
            color: $white;
        }
    }

    .swiper-pagination-home {
        position: absolute;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9;
    }

    ::v-deep {
        .swiper-pagination-bullet-active,
        .swiper-pagination-bullet {
            width: 80px;
            height: 2px;
            object-fit: contain;
            background-color: #ffffff;
            margin: 0 6px !important;
            opacity: 1;
            border-radius: 0;
            overflow: hidden;
            position: relative;
        }

        .swiper-pagination-bullet:before {
            content: '';
            width: 100%;
            height: 100%;
            position: absolute;
            background: linear-gradient(90deg, #3a97d9 0%, #79eccf 100%);
            transform: translateX(-100%);
            transition: transform 5s linear;
            top: 0;
            left: 0;
            opacity: 0;
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-3 {
        aspect-ratio: 750 / 1000;

        .slide-button {
            top: 43%;
            &.prev {
                left: 40px;
            }

            &.next {
                right: 40px;
            }
        }

        .box-swipe {
            .content {
                max-width: 100%;
                padding: 0 80px;
                gap: 32px;
                transform: translate3d(0, 0, 0);
                left: 0;
                top: auto;
                bottom: 160px;
            }
        }

        .swiper-pagination-home {
            bottom: 50px;
        }

        ::v-deep {
            .swiper-pagination-bullet-active,
            .swiper-pagination-bullet {
                width: 120px;
                height: 3px;
                margin: 0 9px !important;
            }
        }
    }
}
</style>
