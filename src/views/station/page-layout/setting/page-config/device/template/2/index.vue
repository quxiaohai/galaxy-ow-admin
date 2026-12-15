<template>
    <loading :visible="!list.length" class="phone-template-2" :style="boxStyle">
        <div class="page-width">
            <div class="title-wrap flex-column">
                <div class="title title-xl">{{ panel.title }}</div>
                <div class="intro">
                    {{ panel.desc }}
                </div>
            </div>
            <ul class="num-items" ref="num">
                <li class="item flex-column" v-for="item in list" :key="item.id">
                    <div class="num">
                        <span>{{ item.num }}</span>
                        {{ item.unit }}
                        <sup v-if="item.sup">{{ item.sup }}</sup>
                    </div>
                    <div class="text" v-if="item.text">{{ item.text }}</div>
                    <div class="desc" v-if="item.desc" v-html="item.desc.replace(/\n/g, '<br/>')"></div>
                </li>
            </ul>
        </div>
    </loading>
</template>

<script>
import loading from 'common/components/loading/index.vue';

export default {
    name: 'template-2',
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
    components: {
        loading
    },
    computed: {
        boxStyle() {
            return {
                background: this.panel.backgroundColor
            };
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-2 {
    padding: 76px 0 80px;
    background: $white;

    .intro {
        font-size: 16px;
        line-height: 1.5;
        color: $black;
        opacity: 0.7;
        padding-top: 15px;
    }

    .title,
    .intro {
        text-align: center;
    }

    .num-items {
        padding-top: 76px;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 80px;
        align-items: stretch;

        .item {
            padding: 0 30px;
            text-align: center;
        }

        .num {
            font-size: $fs48;
            font-weight: $fw700;
            line-height: 1;
            color: $black;

            sup {
                font-size: $fs28;
                font-weight: $fw900;
            }
        }

        .text {
            padding-top: 24px;
            color: $black;
            font-size: $fs24;
            line-height: 1.2;
        }

        .desc {
            padding-top: 20px;
            color: rgba($gray-simple, 0.7);
            line-height: 1.5;
            font-size: $fs16;
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-2 {
        padding: 88px 0 100px;

        .intro {
            font-size: $fs24;
            padding: 22px 0 64px;
        }

        .title,
        .intro {
            text-align: left;
        }

        .num-items {
            padding-top: 0;
            grid-template-columns: repeat(2, 1fr);
            gap: 80px 0;
            align-items: stretch;
            position: relative;

            &:before {
                content: '';
                height: 100%;
                width: 2px;
                background: $white-light;
                left: 50%;
                margin-left: -1px;
                position: absolute;
                top: 0;
            }

            .item {
                padding: 0;
                position: relative;

                &:nth-child(1),
                &:nth-child(2) {
                    &:before {
                        display: none;
                    }
                }

                &:nth-child(n) {
                    padding-right: 20px;
                }

                &:nth-child(2n) {
                    padding-left: 20px;
                }

                &:before {
                    content: '';
                    width: 100%;
                    height: 2px;
                    background: $white-light;
                    position: absolute;
                    left: 0;
                    top: -39px;
                }
            }

            .num {
                font-size: $fs48;
                line-height: 1.25;

                sup {
                    font-size: $fs28;
                }
            }

            .text {
                padding-top: 22px;
                font-size: $fs30;
            }

            .desc {
                padding-top: 20px;
                line-height: 1.4;
                font-size: $fs20;
            }
        }
    }
}
</style>
