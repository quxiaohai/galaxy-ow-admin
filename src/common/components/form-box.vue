<template>
    <div class="m-form-unit">
        <div class="m-form-box" :class="{ footer: $slots.footer, left: $slots.left, modal: isModal }">
            <div class="_deep-title flex-between" v-if="title">
                <span class="name">{{ title }}</span>
                <div class="btn-group flex-right" v-if="$slots.title">
                    <slot name="title" />
                </div>
            </div>
            <a-form-model ref="ruleForm" :model="form" :rules="rules" :colon="false" label-align="left">
                <slot />
            </a-form-model>
            <slot name="child" />
        </div>
        <div class="footer-info flex-center" v-if="$slots.footer">
            <slot name="footer"></slot>
        </div>
    </div>
</template>

<script>
import clone from 'lib/json/clone';

export default {
    name: 'form-box',
    props: {
        title: String,
        cols: {
            type: Number,
            default: 2
        },
        form: {
            type: Object,
            default() {
                return {};
            }
        },
        rules: {
            type: Object,
            default() {
                return {};
            }
        },
        // 是否是modal
        isModal: {
            type: Boolean,
            default: false
        }
    },
    methods: {
        /*******
         *
         * @param type
         */
        validate(type = 1) {
            if (type === 0) {
                return Promise.resolve(clone(this.form));
            }
            return new Promise((resolve) => {
                this.$refs.ruleForm.validate((valid) => {
                    if (valid) {
                        resolve(clone(this.form));
                    } else {
                        resolve(null);
                    }
                });
            });
        },
        clearValidate() {
            this.$refs.ruleForm.clearValidate();
        },
        validateField(values) {
            return new Promise((resolve) => {
                this.$refs.ruleForm.validateField(values, (valid) => {
                    if (valid) {
                        resolve(clone(this.form));
                    } else {
                        resolve(null);
                    }
                });
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.m-form-unit {
    &:nth-child(n + 2) {
        margin-top: 16px;
    }

    &._drawer,
    &._small {
        .m-form-box {
            width: 100%;
            min-width: auto;

            .ant-form {
                padding-top: 16px;
            }
        }
    }

    &._drawer {
        .left {
            min-width: 1060px;
        }
    }

    &._small {
        .left {
            min-width: 500px;
        }
    }
}

.m-form-box {
    padding: 8px 16px 16px;
    background-color: $c1;
    min-width: 1032px;
    box-sizing: border-box;

    &.modal {
        min-width: auto;
        padding: 0 16px;
    }

    &.footer {
        padding-bottom: 100px;
    }

    > ._deep-title {
        height: 38px;
        padding: 0;

        &:before,
        &:after {
            display: none;
        }
    }

    .ant-form {
        padding-top: 24px;
    }
}
</style>
<style lang="scss">
@import 'common/style/static';

.m-form-box {
    .left-box {
        width: 280px;
    }

    .ant-form {
        ._deep-title {
            margin-top: 32px;
            margin-bottom: 24px;
        }
    }

    ._deep-title {
        height: 46px;
        padding-top: 8px;
        border-bottom: 1px solid $white-light;
        position: relative;

        &:before,
        &:after {
            content: '';
            width: 100%;
            height: 16px;
            background-color: $white-simple;
            top: -16px;
            position: absolute;
            left: -16px;
        }

        &:after {
            left: auto;
            right: -16px;
        }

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
}

.footer-info {
    position: absolute;
    width: 100%;
    bottom: 0;
    right: 0;
    background-color: $c1;
    box-shadow: 0px -3px 8px 0px rgba(0, 0, 0, 0.1);
    height: 80px;
    z-index: 9;

    .ant-btn {
        margin: 0 4px;
    }
}
</style>
