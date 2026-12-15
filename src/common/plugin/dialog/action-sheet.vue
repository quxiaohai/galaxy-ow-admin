<template>
    <ul class="m-action-sheets" :class="{bottom: cancel === false}">
        <li
            class="item flex-center"
            v-for="(item, index) in itemList"
            :class="{'bd-b': index < itemList.length - 1}"
            :key="index"
            :style="item.color ? 'color: ' + item.color : ''"
            @click="tapSheet(index)">{{ item.text }}
        </li>
        <li class="cancel flex-center" v-if="cancel !== false" :style="{color: cancelBtn.color}" @click="cancelClick">
            {{ cancelBtn.text }}
        </li>
    </ul>
</template>

<script>
export default {
    name: 'actionSheet',
    props: {
        itemList: {
            type: Array,
            default() {
                return [];
            }
        },
        cancel: [Object, Boolean]
    },
    data() {
        return {
            cancelBtn: Object.assign({text: '取消', color: null}, this.cancel || {})
        };
    },
    methods: {
        tapSheet(index) {
            this.$emit('send', parseInt(index));
        },
        cancelClick() {
            this.$emit('close');
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.m-action-sheets {
    width: 100vw;
    overflow: hidden;
    border-radius: 8px 8px 0 0;
    background-color: $white-light;
    box-shadow: 0 4px 10px -2px rgba($gray-dark, 0.2);

    &.bottom {
        padding-bottom: 14px;
    }

    .item, .cancel {
        height: 56px;
        width: 100%;
        color: $gray-dark;
        font-size: 16px;
        font-weight: bold;
        background-color: $c1;

        &:active {
            background-color: $white-light;
        }
    }

    .cancel {
        margin: 12px auto 0;
    }
}
</style>