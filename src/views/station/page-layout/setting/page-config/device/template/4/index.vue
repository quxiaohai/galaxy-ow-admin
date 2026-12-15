<template>
    <loading :style="boxStyle" :visible="showLoad" class="phone-template-4">
        <div
            v-if="textInfo && textInfo.title"
            :style="titleStyle"
            class="title">{{ textInfo.title }}
        </div>
        <div
            v-if="textInfo && textInfo.content"
            :style="contentStyle"
            class="content">{{ textInfo.content }}
        </div>
    </loading>
</template>

<script>
import loading from 'common/components/loading';

export default {
    name: 'template-4',
    components: { loading },
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    computed: {
        textInfo() {
            return this.list?.[0];
        },
        showLoad() {
            return !this.textInfo?.title && !this.textInfo?.content;
        },
        titleStyle() {
            if (this.textInfo) {
                const obj = this.textInfo.titleStyle;
                return {
                    fontSize: `${obj.size}px`,
                    textAlign: obj.align,
                    color: obj.color,
                    fontWeight: obj.weight
                };
            }
            return null;
        },
        contentStyle() {
            if (this.textInfo) {
                const obj = this.textInfo.contentStyle;
                return {
                    fontSize: `${obj.size}px`,
                    textAlign: obj.align,
                    color: obj.color,
                    fontWeight: obj.weight
                };
            }
            return null;
        },
        boxStyle() {
            if (this.textInfo) {
                const padding = Number(this.textInfo.padding) ? this.textInfo.padding / 2 : 12
                return {
                    padding: `12px ${padding}px`,
                    backgroundColor: this.textInfo.backgroundColor
                };
            }
            return null;
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.phone-template-4 {
    min-height: 30px;
    padding: 12px;
    box-sizing: border-box;
    position: relative;

    .title {
        line-height: 2;
        word-break: break-word;
    }

    .content {
        padding-top: 12px;
        line-height: 1.5;
        word-break: break-word;
    }
}
</style>
