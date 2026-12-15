<template>
    <component :is="tag" class="m-button flex-center" :class="[size, type]">
        <span class="button-text flex-center">
            <slot />
        </span>
        <i v-if="icon" class="iconfont" :class="`icon-${icon}`" />
    </component>
</template>

<script>
export default {
    name: 'm-button',
    props: {
        icon: String,
        href: String,
        size: {
            type: String,
            default: 'default'
        },
        type: {// 显示主题，接收[plain, plain-dark]
            type: String,
            default: 'primary'
        }
    },
    computed: {
        tag() {
            return this.href ? 'a' : 'button';
        }
    }
};
</script>

<style scoped lang="scss">
@import 'common/style/device-static.scss';

.m-button {
    padding: 20px 48px;
    background: $white;
    outline: none;
    border: none;
    min-width: 180px;

    &.small {
        padding: 15px 39px;
        min-width: auto;

        .button-text {
            font-size: $fs13;
        }

        .iconfont {
            margin-left: 12px;
            font-size: $fs10;
        }
    }

    &:hover {
        .iconfont {
            transform: translateX(3px) scale(1.1);
        }
    }

    .button-text {
        color: $black;
        font-weight: $fw700;
        font-size: $fs16;
        line-height: 1.2;
    }

    .iconfont {
        color: $black;
        font-size: $fs12;
        font-weight: $fw400;
        margin-left: 12px;
        transition: transform .3s;
    }

    &.plain {
        background: none;
        border: 2px solid $white;

        .button-text,
        .iconfont {
            color: $white;
        }
    }

    &.plain-dark {
        background: none;
        border: 2px solid $black;

        .button-text,
        .iconfont {
            color: $black;
        }
    }
}

@media screen and (max-width: 799px) {
    .m-button {
        padding: 24px 64px;
        min-width: 240px;

        &.small {
            padding: 17px 47px;
            min-width: auto;

            .button-text {
                font-size: $fs16;
            }

            .iconfont {
                margin-left: 10px;
                font-size: $fs12;
            }
        }

        .button-text {
            font-size: $fs22;
        }

        .iconfont {
            font-size: $fs16;
            margin-left: 14px;
        }

        &.plain, &.plain-dark {
            border-width: 2px;
        }
    }
}
</style>
7
