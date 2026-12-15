<template>
    <loading :style="boxStyle" :visible="showLoad" class="phone-template-7" />
</template>

<script>
import loading from 'common/components/loading';

export default {
    name: 'template-7',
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
            return !this.textInfo?.height;
        },
        boxStyle() {
            if (this.textInfo) {
                return {
                    height: `${this.textInfo.height}px`,
                    minHeight: `${this.textInfo.height}px`,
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

.phone-template-7 {
    min-height: 20px;
    position: relative;
}
</style>
