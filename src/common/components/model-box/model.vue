<template>
    <div>
        <transition :name="animate">
            <div class="m-model-box" :style="style" v-show="visible">
                <slot></slot>
            </div>
        </transition>
        <div class="m-model-overlay" v-if="visible" @click="onClose('overlay')"></div>
    </div>
</template>

<script>
import getOffset from 'lib/dom/getOffset';
import getSize from 'lib/dom/getSize';
import {isNumber} from 'lib/util/dataType';

export default {
    name: 'model-wrap',
    props: {
        autoHide: {
            type: Boolean,
            default: true
        },
        offset: Object
    },
    data() {
        return {
            visible: false,
            animate: 'left',
            style: {},
            node: document.body
        };
    },
    beforeDestroy() {
        document.body.removeChild(this.$el);
        document.body.removeEventListener('click', this.handelNodes);
    },
    mounted() {
        document.body.appendChild(this.$el);
        document.body.addEventListener('click', this.handelNodes);
    },
    methods: {
        onShow() {
            // 获取偏移量
            const offset = getOffset(this.node);
            const width = Math.min(this.node.offsetWidth, 200);
            const height = Math.min(this.node.offsetHeight + 10, 80);
            const size = getSize(this.$el);


            let pos = 'center';
            if (offset.left + width > size.width + 10) {
                pos = 'left';
            } else if (size.screenWidth - offset.left > size.width + 10) {
                pos = 'right';
            }


            let top = offset.top + height;// 默认在下面显示
            if (top > size.screenHeight - size.height - 20) {// 在上面显示
                top = offset.top - size.height - 10;
                this.animate = 'top-' + pos;
            } else {
                this.animate = pos;
            }

            const oLeft = isNumber(this.offset.left) ? this.offset.left : 0;
            const oTop = isNumber(this.offset.top) ? this.offset.top : 0;

            if (pos === 'left') {
                this.style = {right: size.screenWidth - offset.left - width + oLeft + 'px', top: top + oTop + 'px'};
            } else if (pos === 'center') {
                this.style = {left: (size.screenWidth - size.width) / 2 + oLeft + 'px', top: top + oTop + 'px'};
            } else {
                this.style = {left: offset.left + oLeft + 'px', top: top + oTop + 'px'};
            }

            this.$nextTick(_ => {
                this.visible = true;
            });
        },
        handelNodes(ev) {
            this.node = ev.target;
        },
        onClose(type) {
            if (!this.autoHide && type === 'overlay') {
                return;
            }
            this.visible = false;
            if (type !== 'close') {
                this.$emit('close');
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.m-model-box {
    position: fixed;
    z-index: 10000;
}

.m-model-overlay {
    position: fixed;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;
    z-index: 9999;
    background-color: rgba($c1, 0);
}

.top-left-enter-active, .top-left-leave-active,
.top-center-enter-active, .top-center-leave-active,
.top-right-enter-active, .top-right-leave-active,
.left-enter-active, .left-leave-active,
.center-enter-active, .center-leave-active,
.right-enter-active, .right-leave-active {
    transition: all .3s;
}

.left-enter, .left-leave-to {
    transform: scale(0.5) !important;
    opacity: 0.5 !important;
    transform-origin: 100% 0 !important;
}

.center-enter, .center-leave-to {
    transform: scale(0.5) !important;
    opacity: 0.5 !important;
    transform-origin: 50% 0 !important;
}

.right-enter, .right-leave-to {
    transform: scale(0.5) !important;
    opacity: 0.5 !important;
    transform-origin: 0 0 !important;
}

.top-left-enter, .top-left-leave-to {
    transform: scale(0.5) !important;
    opacity: 0.5 !important;
    transform-origin: 100% 100% !important;
}

.top-center-enter, .top-center-leave-to {
    transform: scale(0.5) !important;
    opacity: 0.5 !important;
    transform-origin: 50% 100% !important;
}

.top-right-enter, .top-right-leave-to {
    transform: scale(0.5) !important;
    opacity: 0.5 !important;
    transform-origin: 0 100% !important;
}
</style>
