<template>
    <div class="m-dialog-toast flex-center">
        <div v-if="icons" class="icon flex-center">
            <i
                class="iconfont"
                :style="{color: icons.color}"
                :class="'icon-' + icons.icon"></i>
        </div>
        <div v-html="text" class="text"></div>
    </div>
</template>
<script>
export default {
    props: ['msg', 'icons'],
    data() {
        return {
            text: this.msg
        };
    },
    mounted() {
        this.root = this.$popup();
        this.root.message(this.handleMessage);
    },
    methods: {
        change(obj) {
            this.text = this.msg.replace(/\{\s*time([\w\W]*)\}/g, function () {
                const reg = RegExp.$1.trim();
                if (reg.length > 0) {
                    return parseFloat((eval(`${obj.progress}${reg}`) * 1).toFixed(2));
                }
                return obj.progress;
            });
        },
        handleMessage(obj) {
            try {
                this.change(obj);
            } catch (e) {
                console.log('解析出错');
            }
        }
    }
};
</script>
<style lang="scss" scoped>
@import "../../style/static";

.m-dialog-toast {
    font-size: 14px;
    min-width: 60px;
    background-color: $white-simple;
    border-radius: 4px;
    text-align: center;
    padding: 10px 20px;
    color: $gray-dark;
    line-height: 20px;
    box-shadow: 0 2px 6px 0 rgba(11, 31, 62, 0.08);

    .text {
        max-width: 500px;
        word-break: break-word;
    }

    .icon {
        padding-right: 8px;
        color: $blue;

        &.icon-warn {
            color: $red;
        }
    }

    .iconfont {
        font-size: 20px;
    }
}
</style>