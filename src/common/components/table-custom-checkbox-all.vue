<template>
    <checkbox-all-extra :indeterminate="indeterminate" :checked="checkAll" @change="onCheckAllChange">
        <slot />
    </checkbox-all-extra>
</template>

<script>
import CheckboxAllExtra from 'common/components/checkbox-all-extra';
export default {
    name: 'table-custom-checkbox-all',
    components: { CheckboxAllExtra },
    inject: ['tableCustom'],
    data() {
        return {
            indeterminate: false,
            checkAll: false
        };
    },
    mounted() {
        this.tableCustom.checkAllFunc = list => {
            const fullLen = this.tableCustom.gridList.length;
            this.indeterminate = !!list.length && list.length < fullLen;
            this.checkAll = list.length === fullLen;
        };
    },
    methods: {
        onCheckAllChange(e) {
            this.indeterminate = false;
            this.checkAll = e.target.checked;
            this.tableCustom.checkAllChange(e, this.tableCustom.rowKey);
        }
    }
};
</script>

<style scoped></style>
