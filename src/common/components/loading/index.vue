<template>
    <div>
        <slot/>
        <div v-if="visible" class="m-loading-box flex-center">
            <div class="loading-text" :style="loadStyle">
                <div class="galaxy"></div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'loading',
    props: {
        visible: {
            type: Boolean,
            default: false
        },
        resize: Number
    },
    data() {
        return {
            loadStyle: {}
        };
    },
    mounted() {
        setTimeout(() => {
            this.loadSize();
        }, 0);
    },
    watch: {
        resize() {
            this.loadStyle = {};
            this.$nextTick(() => {
                this.loadSize();
            });
        }
    },
    methods: {
        loadSize() {
            const width = this.$el.offsetWidth * 0.8;
            if (width < 192) {
                this.loadStyle = {
                    width: width + 'px',
                    height: 0.107 * width + 'px'
                };
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.m-loading-box {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    z-index: 99;
    background-color: #f0f0f0;

    .loading-text {
        width: 192px;
        height: 21px;
        background: linear-gradient(90deg, #DDDDDD 25%, #ffffff 37%, #DDDDDD 63%);
        background-size: 400% 100%;
        @include animation(skeleton-loading 1.6s ease infinite);

        .galaxy {
            background: url("assets/images/galaxy-loading.png") no-repeat;
            width: calc(100% + 2px);
            height: calc(100% + 2px);
            background-size: 100% 100%;
            transform: translate3d(-1px, -1px, 0);
        }

        @include keyframes(skeleton-loading) {
            0% {
                background-position: 100% 50%
            }

            to {
                background-position: 0 50%
            }
        }
    }
}
</style>
