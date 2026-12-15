<template>
    <a-range-picker
        :placeholder="['开始时间', '结束时间']"
        show-time
        value-format="YYYY-MM-DD HH:mm:ss"
        v-model="value"
        @change="change"
    ></a-range-picker>
</template>

<script>
export default {
    name: 'search-datepicker',
    props: {
        // 接收一个字符串，开始时间
        start: {
            type: String
        },
        // 接收一个字符串，结束时间
        end: {
            type: String
        }
    },
    data() {
        return {
            value: this.end ? [this.start, this.end] : []
        };
    },
    watch: {
        end() {
            this.change([this.start, this.end]);
        }
    },
    methods: {
        change(list) {
            if (list && list[0] && list[1]) {
                this.value = [list[0], list[1]];
                this.$emit('update:start', list[0]);
                this.$emit('update:end', list[1]);
            } else {
                this.value = [];
                this.$emit('update:start', '');
                this.$emit('update:end', '');
            }
        },
        select(start, end) {
            if (start && end) {
                this.change([start, end]);
            } else {
                this.change([]);
            }
        }
    }
};
</script>

<style scoped></style>
