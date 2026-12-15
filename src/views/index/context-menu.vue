<template>
    <a-menu class="context-menu" slot="overlay">
        <a-menu-item>
            <a href="javascript:void(0);" @click="handleClose(1)">关闭当前项</a>
        </a-menu-item>
        <a-menu-item>
            <a href="javascript:void(0);" @click="handleClose(2)">关闭其它项</a>
        </a-menu-item>
        <a-menu-item>
            <a href="javascript:void(0);" @click="handleClose(3)">关闭左边所有项</a>
        </a-menu-item>
        <a-menu-item>
            <a href="javascript:void(0);" @click="handleClose(4)">关闭右边所有项</a>
        </a-menu-item>
    </a-menu>
</template>

<script>
export default {
    name: 'context-menu',
    mounted() {
        this.$popup().message(this.handleMessage);
    },
    methods: {
        handleMessage(obj) {
            this.current = obj;
        },
        handleClose(type) {
            if (type === 1) {
                this.$store.commit('delTab', this.current);
            } else {
                this.$store.commit('delBatchesTab', {
                    data: this.current,
                    type
                });

                this.$popup().hide();
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.context-menu {
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.07), 0 8px 10px 0 rgba(240, 240, 243, 0.2);
    width: 140px;
    border-radius: 8px;
    padding: 8px 0;

    .ant-menu-item {
        margin-bottom: 0;
        line-height: 28px;
        height: 28px;

        &:hover {
            background-color: rgba($blue, 0.05);
        }
    }
}
</style>
