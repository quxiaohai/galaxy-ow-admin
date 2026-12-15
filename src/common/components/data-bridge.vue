<template>
    <div class="data-bridge">
        <slot :item="item" />
    </div>
</template>
<script>
/// 数据桥，用于表格数据处理，避免方法多次调用
export default {
    name: 'data-bridge',
    props: {
        /// 传入处理方法
        handler: {
            type: Function
        },
        /// 传入行数据
        record: {
            type: Object
        }
    },
    computed: {
        item() {
            return this.handler(this.record);
        }
    }
};
</script>
<style lang="scss" scoped></style>
