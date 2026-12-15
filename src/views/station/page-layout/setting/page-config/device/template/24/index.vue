<template>
    <loading :visible="!list.length" class="phone-template-24" :style="boxStyle">
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">{{ panel.title }}</div>
            </div>
            <ul class="card-items">
                <li class="item flex-column" v-for="item in list" :key="item.id">
                    <div class="img-wrap flex-center">
                        <i class="iconfont" :class="`icon-${item.icon}`"></i>
                    </div>
                    <div class="name">{{ item.title }}</div>
                    <div class="text">
                        {{ item.desc }}
                    </div>
                </li>
            </ul>
        </div>
    </loading>
</template>

<script>
import loading from 'common/components/loading';

export default {
    name: 'template-24',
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
    computed: {
        boxStyle() {
            return {
                backgroundColor: this.panel.bgColor
            };
        }
    },
    components: {
        loading
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-24 {
    padding: 58px 0 60px;
    background: $white;

    .card-items {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 25px;
        align-items: stretch;
        padding-top: 26px;

        .item {
            gap: 16px;
            min-height: 300px;
            background: $gray-light;
            padding: 30px 24px 30px;
            background: $gray-light;
            border-radius: 10px;
        }

        .img-wrap {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background-image: linear-gradient(45deg, #79eccf, #3a97d9);

            .iconfont {
                font-size: $fs20;
                color: $white;
            }
        }

        .name {
            font-size: $fs32;
            font-weight: $fw700;
            line-height: 1.2;
            color: $black;
            padding-top: 52px;
        }

        .text {
            color: rgba($black, 0.7);
            font-size: $fs14;
            line-height: 1.4;
        }
    }
}

@media screen and (max-width: 799px) {
    .main-brand-culture {
        padding: 58px 0 60px;

        .card-items {
            display: flex;
            flex-direction: column;
            gap: 24px;
            padding-top: 36px;

            .item {
                gap: 16px;
                min-height: 320px;
                background: $gray-light;
                padding: 28px 35px 30px;
                background: $gray-light;
                border-radius: 10px;
            }

            .img-wrap {
                width: 64px;
                height: 64px;

                .iconfont {
                    font-size: $fs32;
                }
            }

            .name {
                font-size: $fs36;
                padding-top: 22px;
            }

            .text {
                font-size: $fs24;
                line-height: 1.5;
            }
        }
    }
}
</style>
