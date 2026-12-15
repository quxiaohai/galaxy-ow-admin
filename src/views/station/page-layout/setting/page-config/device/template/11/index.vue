<template>
    <loading
        :visible="!list.length"
        :class="`phone-template-11-${panel.theme === 'style-2' ? 2 : 1}`"
        :style="boxStyle"
    >
        <div class="page-width">
            <div class="title-wrap" :class="`flex-${panel.theme === 'style-2' ? 'center' : 'between'}`">
                <div class="title title-xl">{{ panel.title }}</div>
                <div class="control-box flex-right">
                    <circle-button @click="handlePrev" icon="arrow-left" theme="light" class="prev" />
                    <circle-button @click="handleNext" icon="arrow-right" theme="light" class="next" />
                </div>
            </div>
        </div>
        <div class="swiper-wrapper" :class="{ 'page-width': panel.theme !== 'style-2' }">
            <circle-button
                @click="handlePrev"
                v-if="panel.theme === 'style-2'"
                opacity
                size="large"
                icon="arrow-left"
                theme="light"
                class="prev"
            />
            <swiper :options="options" class="card-items flex-top" :not-next-tick="notNextTick" ref="boxSwipe">
                <swiper-slide class="slide-card-item" v-for="item in list" :key="item.id">
                    <div class="card-item">
                        <div class="cover flex-center">
                            <lazy-image :src="item.image" />
                        </div>
                        <div class="content-info flex-column">
                            <div class="name">{{ item.title }}</div>
                            <div class="desc">
                                {{ item.desc }}
                            </div>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
            <circle-button
                @click="handleNext"
                v-if="panel.theme === 'style-2'"
                opacity
                size="large"
                icon="arrow-right"
                theme="light"
                class="next"
            />
        </div>
        <div class="page-width flex-center">
            <div class="progress">
                <div :style="getStyle" class="progress-bar"></div>
            </div>
        </div>
    </loading>
</template>

<script>
import swiper from 'common/plugin/swiper/swiper';
import swiperSlide from 'common/plugin/swiper/slide';
import loading from 'common/components/loading';
import circleButton from 'common/components/circle-button';

export default {
    name: 'template-11',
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
                centeredSlides: this.panel.theme === 'style-2',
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
    watch: {
        panel: {
            deep: true,
            handler(newVal, oldVal) {
                if (newVal) {
                    this.options.centeredSlides = newVal.theme === 'style-2';
                }
            }
        }
    },
    computed: {
        boxStyle() {
            if (this.panel) {
                return {
                    'background-color': this.panel.backgroundColor,
                    '--background-image': `url(${this.panel.backgroundImg})`,
                    '--mb-background-image': `url(${this.panel.mbBackgroundImg})`
                };
            }
            return null;
        },
        getStyle() {
            const count = this.list.length;
            return {
                transform: `translateX(-${((count - this.current - 1) * 100) / count}%)`
            };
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

.phone-template-11-1 {
    padding: 74px 0 80px;
    background-color: #000000;
    background-image: var(--background-image);
    background-repeat: no-repeat;
    background-position: center bottom;
    background-size: contain;
    overflow: hidden;

    .title {
        color: $white;
    }

    .title-wrap {
        padding-bottom: 26px;
    }

    .swiper-wrapper {
        padding-right: 0;

        .circle-button {
            position: absolute;
            top: 50%;
            left: 50%;
            margin-left: -22px;
            transform: translateY(-50%);
            z-index: 2;

            &.prev {
                transform: translate3d(-548px, -50%, 0);
            }

            &.next {
                transform: translate3d(548px, -50%, 0);
            }
        }
    }

    .card-items {
        align-items: stretch;
    }

    .control-box {
        gap: 20px;
    }

    .slide-card-item {
        width: 620px;
    }

    .card-item {
        width: 600px;
        height: 100%;
        background: rgba($black, 0.35);
        backdrop-filter: blur(15px);
        color: $white;

        .cover {
            height: 400px;
        }

        .content-info {
            padding: 35px 40px;
            gap: 10px;

            .name {
                font-weight: $fw700;
                font-size: 24px;
                line-height: 1.2;
            }

            .desc {
                font-size: $fs16;
                line-height: 1.5;
                word-break: break-word;
                color: $white;
                opacity: 0.7;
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

.phone-template-11-2 {
    padding: 74px 0 180px;
    background-color: #000000;
    background-image: var(--background-image);
    background-repeat: no-repeat;
    background-position: center bottom;
    background-size: contain;
    overflow: hidden;

    .title {
        color: $white;
    }

    .title-wrap {
        padding-bottom: 26px;

        .control-box {
            display: none;
        }
    }

    .swiper-wrapper {
        position: relative;

        .circle-button {
            position: absolute;
            top: 50%;
            left: 50%;
            margin-left: -34px;
            transform: translateY(-50%);
            z-index: 2;

            &.prev {
                transform: translate3d(-548px, -50%, 0);
            }

            &.next {
                transform: translate3d(548px, -50%, 0);
            }
        }
    }

    .card-items {
        align-items: stretch;
    }

    .slide-card-item {
        width: 1024px;
    }

    .swiper-slide-active {
        .card-item {
            &:before {
                opacity: 0;
            }
            .content-info {
                opacity: 1;
            }
        }
    }

    .card-item {
        width: 1000px;
        height: 640px;
        background: rgba($black, 0.35);
        backdrop-filter: blur(15px);
        color: $white;
        position: relative;

        &:before {
            content: '';
            width: 100%;
            height: 100%;
            position: absolute;
            top: 0;
            left: 0;
            background: rgba($black, 0.6);
            transition: opacity 0.5s ease;
        }

        .cover {
            height: 100%;
        }

        .content-info {
            opacity: 0;
            position: absolute;
            width: 100%;
            left: 0;
            bottom: 0;
            height: 120px;
            padding: 0 40px;
            gap: 20px;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(15px);
            transition: opacity 1s ease;

            .name {
                font-weight: $fw700;
                font-size: $fs48;
                line-height: 1.2;
                white-space: nowrap;
            }

            .desc {
                font-size: $fs16;
                line-height: 1.5;
                word-break: break-word;
                color: $white;
                opacity: 0.7;
            }
        }
    }

    .progress {
        margin-top: 60px;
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
    .phone-template-11-1 {
        padding: 74px 0 80px;
        background-image: var(--mb-background-image);

        .title-wrap {
            padding-bottom: 26px;
        }

        .card-items {
            gap: 20px;
        }

        .control-box {
            gap: 20px;
        }

        .slide-card-item {
            width: 620px;
        }

        .card-item {
            width: 600px;
            height: 700px;

            .cover {
                height: 400px;
            }

            .content-info {
                padding: 60px 40px 0;
                gap: 10px;

                .name {
                    font-size: $fs36;
                }

                .desc {
                    font-size: $fs24;
                    line-height: 1.41;
                }
            }
        }

        .progress {
            margin-top: 60px;
            width: 400px;
            height: 3px;

            .progress-bar {
                height: 3px;
            }
        }
    }
    .phone-template-11-2 {
        padding: 88px 0 80px;
        background-color: #000000;
        background-image: var(--mb-background-image);

        .title-wrap {
            padding-bottom: 36px;
            justify-content: space-between;

            .control-box {
                display: flex;
            }
        }

        .swiper-wrapper {
            padding: 0 0 0 40px;
        }

        .card-items {
            gap: 20px;
        }

        .control-box {
            gap: 26px;
        }

        .slide-card-item {
            width: 620px;
            justify-content: flex-start;
        }

        .card-item {
            width: 600px;
            height: 700px;
            &:before {
                display: none;
            }

            .cover {
                height: 400px;
            }

            .content-info {
                flex-direction: column;
                padding: 60px 40px 0;
                gap: 10px;
                position: static;
                align-items: flex-start;
                opacity: 1;

                .name {
                    font-size: $fs36;
                }

                .desc {
                    font-size: $fs24;
                    line-height: 1.333;
                }
            }
        }

        .progress {
            margin-top: 60px;
            width: 400px;
            height: 3px;

            .progress-bar {
                height: 3px;
            }
        }
    }
}
</style>
