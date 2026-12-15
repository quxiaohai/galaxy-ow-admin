<template>
    <a-select class="maxlength-select" v-model="selects" :placeholder="placeholder" mode="multiple" :maxTagCount="2">
        <a-select-option value="">全部</a-select-option>
        <a-select-option v-for="(item, index) in options" :key="index" :value="item[valueKey]">
            {{ item[labelKey] }}
        </a-select-option>
    </a-select>
</template>
<script>
import { isArray } from 'lib/util/dataType';

export default {
    name: 'search-muti-select',
    props: {
        // 接收一个字符串，默认为请选择，选择框占位符
        placeholder: {
            type: String,
            default: '请选择'
        },
        // 接收一个字符串，默认为请选择，绑定值
        value: {
            type: String
        },
        // 接收一个数组，列表值
        options: {
            type: Array
        },
        // 接收一个字符串，默认为id，选项的值
        valueKey: {
            type: String,
            default: 'value'
        },
        // 接收一个字符串，默认为title，绑定文本的值
        labelKey: {
            type: String,
            default: 'label'
        }
    },
    data() {
        return {
            selects: []
        };
    },
    watch: {
        value(v) {
            if (v === undefined) this.selects = [];
        },
        selects(nv, ov) {
            if (isArray(nv)) {
                this.filterData(nv, ov);
                this.$emit('input', nv.join(','));
            } else {
                this.$emit('input', '');
            }
        }
    },
    methods: {
        /**
         * @Description: 过滤数据
         * @param nv {array} 新选中的值
         * @param ov {array} 原来选中的值
         * @return r {undefined}
         */
        filterData(nv, ov) {
            const oldValueIsAll = ov.length === 0 || (ov.length === 1 && ov[0] === '');
            const oldValueAllKey = ov.findIndex(item => item === '');
            const newValueHasAll = nv.findIndex(item => item === '') > -1;
            if (oldValueIsAll && nv.length > 1 && oldValueAllKey > -1) {
                this.selects.splice(oldValueAllKey, 1);
            }
            if (!oldValueIsAll && newValueHasAll) {
                this.selects = [''];
            }
        }
    }
};
</script>
