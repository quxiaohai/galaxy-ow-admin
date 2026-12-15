c
<template>
    <loading :visible="!list.length" class="template-13-box" :style="contentStyle">
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">{{ panel.title }}</div>
            </div>
            <div class="media-items">
                <div class="media-item flex-center" v-for="item in list" :key="item.id">
                    <lazy-image :src="item.icon" />
                </div>
            </div>
        </div>
    </loading>
</template>

<script>
import loading from 'common/components/loading';
export default {
    name: 'template-13',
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
    components: { loading },
    data() {
        return {};
    },
    watch: {
        list: {
            handler(v) {
                this.questionList =
                    v?.map((item, index) => ({
                        ...item,
                        more: index === 0
                    })) || [];
            },
            immediate: true,
            deep: true
        }
    },
    computed: {
        contentStyle() {
            return {
                backgroundColor: this.panel.backgroundColor
            };
        }
    },
    methods: {}
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.template-13-box {
    padding-top: 70px;

    .media-items {
        align-items: stretch;
        gap: 24px;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        margin-top: 26px;

        .media-item {
            height: 150px;
            background: $white;
            max-width: 302px;
            border: 2px solid #eee;

            .image {
                width: auto;
                height: auto;
                object-fit: contain;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .template-13-box {
        padding-top: 92px;

        .media-items {
            gap: 20px;
            grid-template-columns: repeat(2, 1fr);
            margin-top: 32px;

            .media-item {
                height: 150px;
                max-width: 325px;
                border-width: 3px;

                .image {
                    max-width: 200px;
                    max-height: 57px;
                }
            }
        }
    }
}
</style>
