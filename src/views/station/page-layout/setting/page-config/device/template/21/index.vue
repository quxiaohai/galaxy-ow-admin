<template>
    <loading :visible="!list.length" :style="boxStyle" class="phone-template-21">
        <div class="page-width">
            <div class="title title-xl">{{ panel.title }}</div>
            <div class="block-content flex-between-top">
                <div class="text-block-items flex-column">
                    <div
                        v-for="(item, index) in sourceList"
                        :key="index"
                        :class="{ active: index === current }"
                        @click="onChangeSlide(index)"
                        class="item"
                    >
                        <div class="title flex-between">
                            <span class="name">{{ item.title }}</span>
                            <span class="arrow flex-center">
                                <i class="iconfont icon-arrow-right"></i>
                            </span>
                        </div>
                        <div class="info" ref="info" :style="{ height: index === current ? item.height : 0 }">
                            <div class="text">{{ item.desc }}</div>
                            <div class="media-wrap mobile-done">
                                <media-show :url="item.mediaUrl" />
                            </div>
                        </div>
                    </div>
                </div>
                <div class="media-block-items desktop-done">
                    <div
                        class="block-item"
                        v-for="(item, index) in sourceList"
                        :key="item.id"
                        :class="{ active: index === current }"
                    >
                        <media-show :url="item.mediaUrl" />
                    </div>
                </div>
            </div>
        </div>
    </loading>
</template>
<script>
import mediaShow from 'common/components/media-show.vue';
import loading from 'common/components/loading';
export default {
    name: 'template-21',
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
        };
    },
    components: { loading, mediaShow },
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
        list: {
            deep: true,
            handler(val) {
                this.onChangeData();
            }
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

.phone-template-21 {
    background: $white;
    padding: 82px 0 0;

    .block-content {
        margin-top: 26px;
        align-items: stretch;
    }

    .text-block-items {
        width: 640px;
        min-width: 640px;
        padding: 15px 40px 0;
        align-items: flex-start;

        .item {
            width: 100%;
            cursor: pointer;
            transition: padding 0.3s;

            &.active {
                .arrow {
                    transform: rotate(-90deg);
                }
            }

            .title {
                border-bottom: 1px solid #e0e0e0;
                padding: 36px 0 28px;
                .name {
                    font-size: $fs24;
                    color: $black;
                }

                .arrow {
                    transition: transform 0.3s;
                }

                .iconfont {
                    font-weight: $fw200;
                    font-size: $fs24;
                    color: $gray;
                }
            }

            .info {
                height: 0;
                overflow: hidden;
                text-align: left;
                transition: height 0.3s;

                .text {
                    padding: 18px 0 4px;
                    color: $gray-simple;
                    font-size: $fs16;
                    line-height: 1.5;
                    word-break: break-word;
                }
            }
        }
    }

    .media-block-items {
        flex: 1;
        width: 100%;
        height: 480px;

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
    .phone-template-21 {
        padding: 50px 0 0;

        .block-content {
            flex-direction: column;
            background: none;
            margin-top: 0;
        }

        .text-block-items {
            width: 100%;
            padding: 0;

            .item {
                width: 100%;
                cursor: pointer;
                transition: padding 0.3s;

                &.active {
                    .arrow {
                        transform: rotate(-90deg);
                    }
                }

                .title {
                    padding: 36px 0 34px;
                    .name {
                        font-size: $fs36;
                    }

                    .iconfont {
                        font-size: $fs32;
                    }
                }

                .media-wrap {
                    height: 480px;
                    margin-bottom: 4px;
                }

                .info {
                    .text {
                        padding: 30px 0 28px;
                        font-size: $fs24;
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
