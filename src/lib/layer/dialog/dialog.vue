<template>
    <div class="m-dialog-common" :class="{'pc-wait': opts.wait}">
        <div class="header" v-if="opts.header && !opts.wait">
            <div class="icon" v-if="opts.icons">
                <i class="iconfont" :style="{color: opts.icons.color}" :class="`icon-${opts.icons.icon}`"></i>
            </div>
            <div class="dialog-title" v-if="isAlert" v-html="opts.title"></div>
            <a href="javascript:void(0);" v-if="opts.close" @click="closeDialog" class="close" title="关闭"></a>
        </div>
        <div class="dialog-wait flex-center" v-if="opts.wait">
            <div class="loading">
                <i class="item" v-for="n in 8" :key="n"></i>
            </div>
            <div class="wait-text">{{ opts.wait === true ? '加载中' : opts.wait }}</div>
        </div>
        <div class="dialog-content" v-if="!opts.wait"
             :class="{alert: isAlert, input: option.inputs}">
            <slot></slot>
        </div>
        <div class="dialog-input flex-center" v-if="option.inputs">
            <n-input v-model="value" ref="nInput" :placeholder="option.inputs.placeholder"/>
        </div>
        <div
            class="dialog-items"
            :class="opts.buts.length > 1 ? 'flex-between' : 'flex-center'"
            v-if="!opts.wait && opts.buts.length > 0">
            <n-button
                v-for="(item, i) in opts.buts"
                :key="i"
                @click="butClick(item.id, item)"
                :option="{w: opts.buts.length > 1 ? 208 : item.width || 440, h: 56}"
                :type="item.type">
                {{ item.text }}
            </n-button>
        </div>
    </div>
</template>
<script>

export default {
    props: {
        option: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    data() {
        return {
            value: this.option.input ? this.option.input.value || '' : '',
            verify: '',
            opts: Object.assign({
                header: true,
                wait: false,
                close: true,
                buts: []
            }, this.option)
        };
    },
    mounted() {
        this.$popup().bind('show', this.focus);
    },
    computed: {
        isAlert() {
            const type = this.opts.type;
            return ['alert', 'open', 'confirm'].includes(type);
        }
    },
    methods: {
        focus() {
            setTimeout(() => {
                const input = this.$refs.nInput;
                if (input) {
                    input.focus();
                }
            }, 80);
        },
        butClick(key, item) {
            this.$emit('click', {key: key, item: item, value: this.value});
        },
        closeDialog() {
            this.$emit('hide');
        }
    }
};
</script>
<style lang="scss" scoped>
@import "../../../common/style/static";

.m-dialog-common { //自定义弹出框
    box-sizing: border-box;
    background: $c1;
    border-radius: 16px;
    box-shadow: 0 20px 20px -10px rgba($gray, 0.2);
    border: solid 1px $white-light;
    background-color: $c1;

    &.pc-wait {
        background: none;
        box-shadow: none;
        border: 0 none;
    }

    .dialog-title {
        font-size: 24px;
        line-height: 24px;
        font-weight: 500;
        color: $gray-dark;
        padding: 0 72px 24px;
        text-align: center;
    }

    .dialog-wait {
        height: 100px;
        min-width: 100px;
        max-width: 272px;
        border-radius: 5px;
        background-color: rgba($c0, 0.8);

        .loading {
            position: absolute;
            top: 35px;

            .item {
                display: block;
                height: 10px;
                width: 2px;
                border-radius: 2px;
                position: absolute;
                background-color: $c1;
            }

            .item:nth-child(1) {
                top: 12.5px;
                left: 0;
                @include animation(waitLoading 1s ease 0s infinite);
            }

            .item:nth-child(2) {
                top: 8.5px;
                left: 8.5px;
                @include rotate(-45deg);
                @include animation(waitLoading 1s ease -0.12s infinite);
            }

            .item:nth-child(3) {
                top: 0;
                left: 12.5px;
                @include rotate(-90deg);
                @include animation(waitLoading 1s ease -0.24s infinite);
            }

            .item:nth-child(4) {
                top: -8.5px;
                left: 8.5px;
                @include rotate(45deg);
                @include animation(waitLoading 1s ease -0.36s infinite);
            }

            .item:nth-child(5) {
                top: -12.5px;
                left: 0;
                @include animation(waitLoading 1s ease -0.48s infinite);
            }

            .item:nth-child(6) {
                top: -8.5px;
                left: -8.5px;
                @include rotate(-45deg);
                @include animation(waitLoading 1s ease -0.6s infinite);
            }

            .item:nth-child(7) {
                top: 0;
                left: -12.5px;
                @include rotate(-90deg);
                @include animation(waitLoading 1s ease -0.72s infinite);
            }

            .item:nth-child(8) {
                top: 8.5px;
                left: -8.5px;
                @include rotate(45deg);
                @include animation(waitLoading 1s ease -0.84s infinite);
            }
        }

        .wait-text {
            padding: 50px 10px 0;
            font-size: 14px;
            @extend %ellipsis-basic;
            color: $c1;
        }
    }

    .header {
        padding-top: 64px;

        .icon {
            font-size: 32px;
            color: $blue;
            font-weight: bold;
            margin-bottom: 16px;
        }

        > .close {
            -moz-appearance: none;
            -webkit-appearance: none;
            cursor: pointer;
            display: inline-block;
            height: 22px;
            width: 22px;
            position: absolute;
            right: 32px;
            top: 32px;
            @include transition(all 0.3s);

            &:hover {
                &:after,
                &:before {
                    background-color: $gray-dark;
                }
            }
        }

        > .close:after,
        > .close:before {
            content: "";
            display: block;
            height: 2px;
            left: 50%;
            margin-left: -50%;
            margin-top: -1px;
            position: absolute;
            top: 50%;
            width: 24px;
            background-color: $gray-light;
        }

        > .close:before {
            transform: rotate(45deg);
        }

        > .close:after {
            transform: rotate(-45deg);
        }
    }

    .dialog-content {
        overflow-y: auto;
        overflow-x: hidden;
        min-width: 584px;
        word-break: break-all;
        font-size: 16px;
        padding: 0 72px;
        box-sizing: border-box;
        color: $gray-dark;

        &.alert {
            min-height: auto;
            text-align: center;
            line-height: 18px;
            font-size: 14px;
            color: $gray-light;
            word-break: break-word;
        }
    }

    .dialog-input {
        padding: 0 72px;
    }

    .dialog-items {
        padding: 40px 72px 64px;
    }
}

@include keyframes(waitLoading) {
    50% {
        opacity: 0.1;
    }
    100% {
        opacity: 1;
    }
}
</style>