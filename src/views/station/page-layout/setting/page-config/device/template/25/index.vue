<template>
    <loading :visible="!list.length" class="phone-template-25" :style="boxStyle">
        <template v-if="panel.backgroundImg">
            <lazy-image :src="panel.backgroundImg" />
        </template>
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">{{ panel.title }}</div>
            </div>
            <ul class="safety-items">
                <li class="safety-item" v-for="item in list" :key="item.id">
                    <lazy-image :src="item.mediaUrl" />
                    <div class="name">{{ item.title }}</div>
                </li>
            </ul>
        </div>
    </loading>
</template>

<script>
import loading from 'common/components/loading';

export default {
    name: 'template-25',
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
            if (this.panel) {
                return {
                    'background-color': this.panel.backgroundColor
                };
            }
            return null;
        }
    },
    components: {
        loading
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-25 {
    padding: 74px 0 80px;
    background-color: $white;
    position: relative;

    > .image {
        position: absolute;
        width: 100%;
        height: 100%;
        left: 0;
        top: 0;
        object-fit: cover;
    }

    .page-width {
        position: relative;
        z-index: 1;
    }

    .title-wrap {
        padding-bottom: 26px;
    }

    .safety-items {
        display: grid;
        width: 100%;
        grid-template-columns: repeat(3, 1fr);
        gap: 40px;
    }

    .safety-item {
        max-width: 400px;
        height: 100%;

        .image {
            aspect-ratio: 400 / 254;
            width: 100%;
            height: auto;
            object-fit: cover;
        }

        .name {
            font-size: $fs24;
            line-height: 1.2;
            text-align: center;
            padding-top: 16px;
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-25 {
        padding: 60px 0;

        .title-wrap {
            padding-bottom: 36px;
        }

        .safety-items {
            display: flex;
            flex-direction: column;
        }

        .safety-item {
            max-width: 100%;
            height: 100%;

            .image {
                aspect-ratio: 670 / 300;
            }

            .name {
                font-size: $fs32;
                padding-top: 16px;
            }
        }
    }
}
</style>
