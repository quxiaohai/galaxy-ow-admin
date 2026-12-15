<template>
    <div class="select" @mousedown.prevent="() => (selectOpen = true)">
        <a-select
            show-search
            ref="select"
            placeholder="请选择"
            :open="selectOpen"
            :mode="isMultiple ? 'multiple' : 'default'"
            :value="value"
            :filter-option="false"
            @click.native="e => e.stopPropagation()"
            @change="selectedChange"
            @search="search"
        >
            <div slot="dropdownRender" slot-scope="menu" @click.stop>
                <v-nodes :vnodes="menu"/>
                <a-divider style="margin: 4px 0"/>
                <div style="cursor: pointer;margin: 4px 11px">
                    <div v-if="!showLabel">
                        <a class="_link" @click="addProductLabel" :href="href">{{ message }}</a>
                    </div>
                    <div v-else>
                        <a-input
                            :max-length="10"
                            @mousedown="e => e.target.focus()"
                            v-model="productlabel"
                            style="width: 50%;margin-right: 10px"
                            :placeholder="placeholder"
                        />
                        <a-icon type="check" style="color: green" @click="addLabel"/>
                        <a-icon type="close" style="color: red" @click="delLabel"/>
                    </div>
                </div>
            </div>
            <a-select-option
                v-for="item in labelList"
                :key="item.key"
                :value="item[valueKey]"
                @click="closeOpen"
                :class="{ hide: item.hide }"
                :disabled="disabledKey.includes(item[valueKey])"
            >

                <div v-if="isUpdate">
                    <div v-if="isEdit && editKey === item.key" @click.stop>
                        <a-input
                            :max-length="10"
                            @mousedown="e => e.target.focus()"
                            v-model="item.label"
                            style="width: 50%;margin-right: 10px"
                            :placeholder="placeholder"
                        />
                        <a-icon type="check" style="color: green" @click="updateLabel(item)"/>
                        <a-icon type="close" style="color: red" @click="handleClose(item)"/>
                    </div>
                    <div v-else-if="isEdit">{{ item.label }}
                    </div>
                    <div v-else>{{ item.label }}
                        <a-icon type="edit" v-if="!((selectKey || []).includes(item.key))" style="color: #3b9a9e"
                                @click.stop="handleEdit(item)"/>
                    </div>
                </div>
                <div v-if="!isUpdate">{{ item.label }}</div>
            </a-select-option>
        </a-select>
    </div>
</template>

<script>
import {isNumber} from 'lib/util/dataType';

export default {
    name: 'customize-select',
    props: {
        value: [Array, String, Number],
        valueKey: {
            type: String,
            default: 'key'
        },
        isMultiple: {
            type: Boolean,
            default: true
        },
        placeholder: {
            type: String,
            default: '请输入'
        },
        href: {
            type: String,
            default: 'javascript:void(0)'
        },
        message: {
            type: String,
            default: '+ 新增'
        },
        getTag: {
            type: Function
        },
        addTag: {
            type: Function
        },
        updateTag: {
            type: Function
        },
        disabledKey: {
            type: Array,
            default: () => []
        },
        isUpdate: {
            type: Boolean,
            default: false
        }
    },
    components: {
        VNodes: {
            functional: true,
            render: (h, ctx) => ctx.props.vnodes
        }
    },
    data() {
        return {
            productlabel: '',
            showLabel: false,
            selectOpen: false,
            labelList: [],
            isEdit: false,
            editKey: '',
            selectKey: [],
            currentLabel: null
        };
    },
    mounted() {
        this.getLabel();
        window.addEventListener('click', this.closeOpen);
    },
    beforeDestroy() {
        window.removeEventListener('click', this.closeOpen);
    },
    methods: {
        handleClose(list) {
            this.isEdit = false;
            list.label = this.currentLabel
        },
        handleEdit(item) {
            this.isEdit = true;
            this.editKey = item.key
            this.currentLabel = item.label;
        },
        search(e) {
            if (e) {
                this.labelList = this.labelList.map(item => {
                    item.hide = item.label.indexOf(e) <= -1;
                    return item;
                });
            } else {
                this.labelList = this.labelList.map(item => {
                    item.hide = false;
                    return item;
                });
            }
        },
        closeOpen() {
            this.selectOpen = false;
        },
        // 截取最多输入5个标签
        selectedChange(list) {
            if (this.isEdit === false) {
                this.selectKey = list;
                if (this.isMultiple) {
                    const len = list?.length;
                    if (isNumber(len) && len >= 1) {
                        if (len > 5) {
                            list = list.slice(0, 5);
                            this.$message.warning('最多输入5个标签！');
                        }
                        this.$emit('input', list);
                        this.$emit('select', list);
                    } else {
                        this.$emit('input', []);
                        this.$emit('select', []);
                    }
                } else {
                    this.$emit('input', list);
                    this.$emit('select', list);
                }
            } else {
                this.$message.warning('请先完成编辑');
            }
        },
        inLabelList(search, array) {
            for (var i in array) {
                if (array[i].label === search) {
                    return true;
                }
            }
            return false;
        },
        addProductLabel() {
            if (this.href === 'javascript:void(0)') {
                this.showLabel = true;
            } else {
                this.showLabel = false;
            }
        },
        async getLabel() {
            if (this.getTag) {
                this.getTag.apply(this);
            }
        },
        async addLabel() {
            if (this.productlabel === '') {
                this.$message.warning('标签名不能为空');
            } else if (this.inLabelList(this.productlabel, this.labelList)) {
                this.$message.warning('标签名已存在');
            } else {
                if (this.addTag) {
                    this.addTag.apply(this, [this.productlabel]);
                    this.showLabel = false;
                }
            }
        },
        delLabel() {
            this.productlabel = '';
        },
        async updateLabel(item) {
            if (item.label === '') {
                this.$message.warning('标签名不能为空');
            } else {
                if (this.updateTag) {
                    this.updateTag.apply(this, [item]);
                    this.isEdit = false;
                }
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.select {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    color: rgba(0, 0, 0, 0.65);
    font-size: 14px;
    line-height: 1.5;
    font-variant: tabular-nums;
    line-height: 1.5;
    list-style: none;
    font-feature-settings: 'tnum';
    position: relative;
    outline: 0;

    .input {
        width: 50px;
        display: block;
    }

    .hide {
        display: none;
    }

    .btn {
        width: 100%;

        .name {
            position: absolute;
            display: block;
            line-height: 30px;
            top: 0px;
            left: 11px;
        }

        .down {
            display: inline-block;
            position: absolute;
            right: 11px;
            margin-top: -6px;
        }
    }
}
</style>
