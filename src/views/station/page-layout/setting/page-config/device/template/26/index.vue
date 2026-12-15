<template>
    <loading :style="boxStyle" :visible="!list.length" class="phone-template-26">
        <div class="page-width">
            <div class="title title-xl">{{ panel.title }}</div>
            <div class="rich-items flex-column">
                <div
                    class="rich-item flex-between"
                    :class="{ reverse: item.align === 'left' }"
                    v-for="item in list"
                    :key="item.id">
                    <div class="rich-content flex-column">
                        <div class="name">{{ item.title }}</div>
                        <div class="description" v-html="item.desc.replace(/\n/g, '<br/>')"></div>
                    </div>
                    <div class="media-wrap">
                        <media-show :url="item.media" />
                    </div>
                </div>
            </div>
        </div>
    </loading>
</template>

<script>
import loading from 'common/components/loading';
import mediaShow from 'common/components/media-show.vue';

export default {
    name: 'template-26',
    components: {
        loading,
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
        }
    },
    methods: {}
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-26 {
    padding: 74px 0;
    background: $white;

    .title {
        text-align: center;
    }

    .rich-items {
        padding-top: 26px;
        gap: 60px;
    }

    .rich-item {
        &.reverse {
            flex-direction: row-reverse;
        }
    }

    .rich-content {
        align-items: flex-start;
        justify-content: center;
        flex: 1;
        padding: 0 40px 38px;

        .description {
            line-height: 1.5;
            color: #3c3c3c;
            opacity: 0.7;
            padding-top: 16px;
        }

        .name {
            font-size: $fs32;
            line-height: 1.2;
            color: $black;
            font-weight: $fw700;
        }
    }

    .media-wrap {
        width: 640px;
        min-width: 640px;
        height: 480px;
    }
}

@media screen and (max-width: 799px) {
    .phone-template-26 {
        padding: 74px 0;

        .title {
            text-align: left;
        }

        .rich-items {
            padding-top: 36px;
            gap: 80px;
            width: 100%;
        }

        .rich-item {
            width: 100%;
            flex-direction: column-reverse;
            &.reverse {
                flex-direction: column-reverse;
            }
        }

        .rich-content {
            justify-content: flex-start;
            padding: 36px 0 0;

            .description {
                padding-top: 14px;
                font-size: $fs24;
            }

            .name {
                font-size: $fs36;
            }
        }

        .media-wrap {
            width: 100%;
            min-width: 100%;
            height: 480px;
        }
    }
}
</style>
