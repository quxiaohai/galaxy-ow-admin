<template>
    <div class="m-text-box">
        <div class="title flex-between" v-if="title || $slots.text">
            <span class="name">
                <template v-if="!$slots.text"> {{ title }} </template>
                <template v-else>
                    <slot name="text"/>
                </template>
            </span>
            <div class="btn-group flex-right" v-if="$slots.title">
                <slot name="title"/>
            </div>
        </div>
        <slot/>
    </div>
</template>

<script>
    export default {
        name: 'text-box',
        props: {
            title: String
        }
    };
</script>

<style lang="scss" scoped>
    @import 'common/style/static';

    .m-text-box {
        padding: 8px 16px 16px;
        background-color: $c1;
        min-width: 1012px;
        box-sizing: border-box;

        &._drawer {
            width: 100%;
            min-width: auto;
        }

        &:nth-child(n + 2) {
            margin-top: 16px;
        }

        .title {
            height: 38px;
            border-bottom: 1px solid $white-light;

            .name {
                color: $gray-dark;
                font-size: $fs16;
                font-weight: 500;
                position: relative;
                padding-left: 5px;

                &:before {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 50%;
                    width: 2px;
                    height: 12px;
                    border-radius: 2px;
                    background-color: $blue;
                    margin-top: -6px;
                }
            }
        }

        .btn-group {
            ::v-deep .ant-btn {
                margin-left: 10px;
            }
        }
    }
</style>
