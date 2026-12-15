<template>
    <loading :visible="!articleList.length" :style="boxStyle" class="phone-template-16 flex-center">
        <div class="page-width" v-if="articleList.length">
            <div class="title-wrap flex-between">
                <div class="title title-xl">{{ currentInfo.title }}</div>
                <div class="control-box flex-right">
                    <circle-button @click="handlePrev" icon="arrow-left" class="prev" />
                    <circle-button @click="handleNext" icon="arrow-right" class="next" />
                </div>
            </div>
            <swiper :options="options" class="news-items flex-top" :not-next-tick="notNextTick" ref="boxSwipe">
                <swiper-slide class="slide-news-item" v-for="item in articleList" :key="item.id">
                    <div class="news-item">
                        <div class="cover flex-center">
                            <lazy-image :src="item.main_image" />
                        </div>
                        <div class="content-info flex-column">
                            <div class="name">{{ item.title }}</div>
                            <div class="desc">
                                {{ item.description }}
                            </div>
                            <a class="button flex-left" href="#"> 查看详情<i class="iconfont icon-arrow-right"></i> </a>
                            <div class="date flex-left">
                                <i class="iconfont icon-date"></i>{{ getFormat(item.updatedAt) }}
                            </div>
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
import circleButton from 'common/components/circle-button';
import calendar from 'lib/util/calendar';
import loading from 'common/components/loading';
export default {
    name: 'template-16',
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
        circleButton,
        swiper,
        swiperSlide,
        loading
    },
    computed: {
        currentInfo() {
            return this.list?.[0] || {};
        },
        articleList() {
            return this.currentInfo.articleList || [];
        },
        boxStyle() {
            if (this.currentInfo?.backgroundColor) {
                return {
                    backgroundColor: this.currentInfo.backgroundColor
                };
            }
            return null;
        }
    },
    methods: {
        getFormat(date) {
            return calendar.format(date, 'yyyy年MM月dd日');
        },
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

.phone-template-16 {
    padding: 74px 0 80px;
    background-color: $white;
    position: relative;

    .title-wrap {
        padding-bottom: 26px;
    }

    .news-items {
        align-items: stretch;
        width: 100%;
    }

    .control-box {
        gap: 25px;
    }

    .swiper-wrapper {
        align-items: stretch;
    }
    .slide-news-item {
        width: 435px;
        height: 100%;
    }

    ::v-deep .swiper-slide {
        height: auto !important;
    }

    .news-item {
        width: 410px;
        height: 100%;
        background: $gray-light;
        cursor: pointer;

        &:hover {
            .image {
                transform: scale(1.08);
            }
        }

        .cover {
            height: 260px;
            overflow: hidden;

            .image {
                transition: transform 0.5s ease-in-out;
            }
        }

        .content-info {
            padding: 20px 20px 18px;

            .name {
                font-weight: $fw700;
                font-size: $fs18;
                line-height: 1.2;
            }

            .desc {
                margin: 8px 0 14px;
                font-size: $fs14;
                line-height: 1.4;
                word-break: break-word;
                color: #646464;
                display: -webkit-box;
                -webkit-line-clamp: 3;
                /*! autoprefixer: off */
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            .button {
                font-size: $fs16;
                color: #969696;
                gap: 6px;
                line-height: 1.5;
                transition: color 0.3s;

                &:hover {
                    color: $black;
                }

                .iconfont {
                    font-size: $fs14;
                    transform: translateY(2px);
                }
            }

            .date {
                padding-top: 20px;
                color: #aeaeae;
                font-size: $fs12;
                line-height: 1.2;
                gap: 4px;
                .iconfont {
                    font-size: $fs16;
                }
            }
        }
    }

    .progress {
        margin-top: 40px;
        background: #d9d9d9;
        width: 400px;
        height: 2px;
        overflow: hidden;

        .progress-bar {
            background: $theme-color;
            width: 100%;
            height: 2px;
            transform: translateX(-100%);
            transition: transform 0.5s;
        }
    }
}

@media screen and (max-width: 799px) {
    .main-news-updates {
        padding: 74px 0 80px;
        background-color: $white;

        .page-width {
            padding-right: 0;
        }

        .title-wrap {
            padding-bottom: 30px;
            padding-right: 40px;
        }

        .news-items {
            align-items: stretch;
            width: 100%;
        }

        .control-box {
            gap: 30px;
        }

        .slide-news-item {
            width: 625px;
        }

        .news-item {
            width: 600px;
            height: 636px;

            .cover {
                height: 380px;
            }

            .content-info {
                padding: 40px 30px 0;

                .name {
                    font-size: $fs32;
                }

                .desc {
                    padding: 16px 0 24px;
                    font-size: $fs24;
                    line-height: 1.333;
                }

                .button {
                    font-size: $fs24;

                    .iconfont {
                        font-size: $fs16;
                        transform: translateY(2px);
                    }
                }

                .date {
                    padding-top: 36px;
                    font-size: $fs22;
                    gap: 10px;
                    .iconfont {
                        font-size: $fs24;
                    }
                }
            }
        }

        .progress {
            margin-top: 40px;
            background: #d9d9d9;
            width: 400px;
            height: 2px;
            overflow: hidden;

            .progress-bar {
                background: $theme-color;
                width: 100%;
                height: 2px;
                transform: translateX(-100%);
                transition: transform 0.5s;
            }
        }
    }
}
</style>
