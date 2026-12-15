<template>
    <loading :visible="!list.length" :style="boxStyle" class="phone-template-14">
        <div class="page-width">
            <div class="title title-xl">{{ panel.title }}</div>
            <div class="block-content flex-between-top">
                <div class="media-block-items desktop-done">
                    <div class="block-item" v-for="(item, index) in sourceList" :key="item.id" :class="{active: index === current}">
                        <media-show :url="item.mediaUrl" />
                    </div>
                </div>
                <div class="text-block-items flex-column">
                    <div v-for="(item, index) in sourceList"
                         :key="index"
                         :class="{active: index === current}"
                         @click="onChangeSlide(index)"
                         class="item">
                        <div class="title flex-between">
                            <span class="name">{{ item.title }}</span>
                            <span class="arrow flex-center">
                                <i class="iconfont icon-arrow-right"></i>
                            </span>
                        </div>
                        <div class="info" ref="info" :style="{height: index === current ? item.height : 0}">
                            <div class="text">{{ item.desc }}</div>
                            <m-button size="small" type="plain-dark" icon="arrow-right">{{ item.buttonText }}</m-button>
                            <div class="media-wrap mobile-done">
                                <media-show :url="item.mediaUrl" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </loading>
</template>
<script>
import mediaShow from 'common/components/media-show.vue';
import loading from 'common/components/loading';
import mButton from 'common/components/m-button';
export default {
    name: 'template-14',
    inject: ['pages'],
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
            current: 0,
            sourceList: []
        }
    },
    components: { loading, mediaShow, mButton },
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
    mounted() {
        this.onChangeData();
    },
    watch: {
        list() {
            this.onChangeData();
        }
    },
    methods: {
        onChangeData() {
            const list = [];
            this.list.forEach((item, i) => {
                list.push({
                    ...item,
                    height: i === 0 ? 'auto' : 0
                });
            });
            this.sourceList = list;
            this.$nextTick(() => {
                this.initMenus();
            });
        },
        onChangeSlide(index) {
            this.current = index;
        },
        initMenus() {
            this.$refs.info?.forEach((elem, i) => {
                this.sourceList[i].height = elem.scrollHeight + 'px';
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-14 {
    background: $white;
    padding: 82px 0 0;

    .block-content {
        margin-top: 34px;
        background: $gray-light;
        align-items: stretch;
    }

    .text-block-items {
        width: 560px;
        padding: 40px;
        align-items: flex-start;
        gap: 20px;

        .item {
            width: 100%;
            background-color: $white;
            padding: 19px 30px;
            cursor: pointer;
            transition: padding 0.3s;

            &.active {
                padding-top: 28px;
                .arrow {
                    transform: rotate(-90deg);
                }
            }

            .title {
                .name {
                    font-size: 20px;
                    font-weight: $fw700;
                    color: $black;
                }

                .arrow {
                    transition: transform 0.3s;
                }

                .iconfont {
                    font-weight: $fw200;
                    font-size: $fs20;
                    color: $gray;
                }
            }

            .info {
                height: 0;
                overflow: hidden;
                text-align: left;
                transition: height 0.3s;

                .text {
                    padding: 10px 0 24px;
                    color: $black;
                    font-size: 14px;
                    line-height: 1.2;
                    word-break: break-word;
                    opacity: 0.7;
                }

                .m-button {
                    padding: 12px 31px;
                    border-width: 1px;

                    > :deep {
                        .button-text {
                            font-size: $fs10;
                        }

                        .iconfont {
                            font-size: $fs8;
                            margin-left: 8px;
                        }
                    }

                }
            }
        }
    }

    .media-block-items {
        flex: 1;
        width: 100%;
        min-height: 560px;

        .block-item {
            height: 100%;
            display: none;

            &.active {
                display: block;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-14 {
        padding: 50px 0 0;

        .block-content {
            margin-top: 34px;
            flex-direction: column;
            background: none;
        }

        .text-block-items {
            width: 100%;
            padding: 0;
            gap: 20px;

            .item {
                width: 100%;
                background-color: $gray-light;
                padding: 30px 40px;
                cursor: pointer;
                transition: padding 0.3s;

                &.active {
                    padding-top: 60px;
                    .arrow {
                        transform: rotate(-90deg);
                    }
                }

                .title {
                    .name {
                        font-size: $fs32;
                    }

                    .iconfont {
                        font-size: $fs32;
                    }
                }

                .media-wrap {
                    height: 400px;
                    margin-top: 40px;
                    margin-bottom: 28px;
                }

                .info {
                    .text {
                        padding: 16px 0 20px;
                        font-size: $fs20;
                    }

                    .m-button {
                        padding: 18px 48px;
                        border-width: 2px;

                        > :deep {
                            .button-text {
                                font-size: $fs16;
                            }

                            .iconfont {
                                font-size: $fs12;
                                margin-left: 8px;
                            }
                        }

                    }
                }
            }
        }

        .media-block-items {
            display: none;
        }
    }
}
</style>
