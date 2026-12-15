<template>
    <a-checkbox :indeterminate="indeterminate" :checked="checked" @change="change">
        <slot />
    </a-checkbox>
</template>

<script>
export default {
    name: 'checkbox-all-extra',
    provide() {
        return {
            checkboxGroupContext: undefined
        };
    },
    props: {
        indeterminate: Boolean,
        checked: Boolean
    },
    mounted() {},
    methods: {
        change(e) {
            this.$emit('change', e);
        }
    }
};
</script>

<style scoped></style>
