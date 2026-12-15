<script>
import {isNumber, isString, isArray} from 'lib/util/dataType';

export default {
    name: 'n-button',
    props: {
        icon: String,
        href: String,
        type: {
            type: String,
            default: 'dark'// light // blue
        },
        size: {
            type: String,
            default: 'middle'// big|small
        },
        disabled: {
            type: Boolean,
            default: false
        },
        option: {
            type: Object,
            default() {
                return {
                    w: null,// 宽
                    h: null,// 高
                    p: null,// 内补白
                    r: null,// 圆角
                    fs: null,// 字体大小
                    c: null,// 字体颜色
                    bg: null,// 背景颜色
                    bc: null// 边框颜色
                };
            }
        }
    },
    watch: {
        option: {
            deep: true,
            handler() {
                this.formatBtn();
            }
        }
    },
    created() {
        this.formatBtn();
    },
    render(h) {
        return h(
            this.href ? 'a' : 'span',
            {
                class: [
                    'm-single-btn', this.type, this.size, {disabled: this.disabled}, 'flex-center'
                ],
                style: this.style,
                on: {
                    click: this.clickBtn
                },
                attrs: this.href ? {
                    href: this.href,
                    target: '_blank'
                } : {}
            },
            this.icon ? [
                h('i', {
                    class: ['iconfont', 'icon-' + this.icon],
                    style: {color: this.option.c, fontSize: this.iconFontSize, lineHeight: this.iconFontSize}
                }),
                h('span', this.$slots.default)
            ] : this.$slots.default
        );
    },
    data() {
        return {
            iconFontSize: null,
            style: {}
        };
    },
    methods: {
        getUnit(v) {
            if (isNumber(v)) {
                return v + 'px';
            } else if (isString(v)) {
                return v;
            } else if (isArray(v)) {
                const arr = [];
                v.forEach(c => arr.push(this.getUnit(c)));
                return arr.join(' ');
            }
            return undefined;
        },
        formatBtn() {
            const obj = {};
            const map = {
                w: 'width',
                h: 'height',
                p: 'padding',
                r: 'border-radius',
                fs: 'font-size',
                c: 'color',
                bg: 'background-color',
                bc: 'border-color'
            };
            Object.keys(this.option).forEach(k => {
                const v = this.option[k];
                if (map[k]) {
                    obj[map[k]] = this.getUnit(v);
                }
            });

            if (obj.width) {
                obj.paddingLeft = 0;
                obj.paddingRight = 0;
            }
            if (obj.height) {
                obj.paddingTop = 0;
                obj.paddingBottom = 0;
                obj.lineHeight = obj.height;
            }

            this.iconFontSize = this.getUnit(this.option.fs);
            this.style = obj;
        },
        clickBtn() {
            if (!this.disabled) {
                this.$emit('click');
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import "../../style/static";

.m-single-btn {
    width: 188px;
    border-radius: 100px;
    font-size: $fs14;
    cursor: pointer;
    line-height: 48px;
    height: 48px;
    text-align: center;
    box-sizing: border-box;

    &._flex {
        @extend %flex-center;
    }

    &._inline {
        display: inline-block;
    }

    &.big {
        line-height: 56px;
        height: 56px;
        width: 434px;
        font-size: $fs16;
    }

    &.small {
        width: 106px;
        font-size: $fs12;
        line-height: 32px;
        height: 32px;
    }

    &.dark {
        background: linear-gradient(270deg, $blue-gradient-start 0%, $blue-gradient-end 100%);
        color: $c1;

        &:hover {
            box-shadow: 0 4px 12px 0 rgba(24, 76, 168, 0.35);
        }

        &:active {
            opacity: 0.6;
        }

        &.disabled, &.disabled:hover, &.disabled:active {
            background: rgba($gray-light, 0.2);
            color: $gray-light;
        }
    }

    &.light {
        background-color: $c1;
        border: 1px solid $gray-light;
        color: $gray-light;

        &:hover {
            background: rgba($gray-light, 0.1);
        }

        &:active {
            background: rgba($gray-light, 0.3);
        }

        &.disabled, &.disabled:hover, &.disabled:active {
            background: rgba($gray-light, 0.2);
            border: 1px solid rgba(151, 151, 151, 0.4);
        }
    }

    &.blue {
        background-color: $c1;
        border: 1px solid $blue;
        color: $blue;

        &:hover {
            background: rgba($blue, 0.1);
        }

        &:active {
            background: rgba($blue, 0.3);
        }

        &.disabled, &.disabled:hover, &.disabled:active {
            background: rgba($gray-light, 0.2);
            border: 1px solid rgba(151, 151, 151, 0.4);
        }
    }

    &.disabled {
        color: $gray-light;
        cursor: not-allowed;
    }
}
</style>