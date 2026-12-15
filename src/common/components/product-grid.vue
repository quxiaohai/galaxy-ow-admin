<template>
    <a-table
        :columns="columns"
        row-key="id"
        size="middle"
        :scroll="{ y: 300 }"
        :data-source="getGridData"
        :pagination="false"
        bordered
    >
        <template slot="action" slot-scope="text, record" v-if="action">
            <a class="_link" @click="handleDelete(record)" :disabled="disabled">删除</a>
        </template>
    </a-table>
</template>

<script lang="jsx">
import mediaShow from 'common/components/media-show';

export default {
    name: 'product-grid',
    props: {
        dataSource: Array,
        // 是否显示操作
        action: {
            type: Boolean,
            default: true
        },
        disabled: {
            type: Boolean,
            default: false
        }
    },
    model: {
        prop: 'dataSource',
        event: 'change'
    },
    components: {
        mediaShow
    },
    data() {
        return {
            columns: [
                {
                    title: '商品信息',
                    dataIndex: 'product',
                    customRender: (value, row) => {
                        return {
                            children: (
                                <div class="flex-left product-box">
                                    <media-show class="img" url={value.url} />
                                    <div class="info">
                                        <div>ID: {row.productId || value.id}</div>
                                        <div>{value.name}</div>
                                    </div>
                                </div>
                            ),
                            attrs: {
                                rowSpan: row.rowSpan
                            }
                        };
                    }
                },
                {
                    title: 'SKU信息',
                    dataIndex: 'code',
                    customRender: (value, row) => {
                        return (
                            <div class="code-box">
                                <div>代码：{row.code}</div>
                                {row.spec ? <div>规格：{row.spec}</div> : ''}
                                <div>SKUID：{row.id}</div>
                            </div>
                        );
                    }
                },
                {
                    title: '销售价',
                    dataIndex: 'price',
                    width: 120
                }
            ].concat(
                this.action
                    ? {
                        title: '操作',
                        dataIndex: 'action',
                        fixed: 'right',
                        scopedSlots: { customRender: 'action' },
                        width: 60
                    }
                    : []
            )
        };
    },
    watch: {
        dataSource() {
            this.triggerGrid();
        }
    },
    mounted() {
        this.triggerGrid();
    },
    computed: {
        getGridMap() {
            const map = {};

            this.dataSource?.forEach(item => {
                const key = item.product?.serialNumber;
                if (!map[key]) {
                    map[key] = [];
                }

                map[key].push(item);
            });

            return map;
        },
        getGridData() {
            const list = [];
            const map = this.getGridMap;
            Object.keys(map).forEach(key => {
                const len = map[key].length;
                map[key].forEach((item, i) => {
                    item.rowSpan = i === 0 ? len : 0;
                    list.push(item);
                });
            });

            return list;
        }
    },
    methods: {
        handleDelete(obj) {
            this.$emit(
                'change',
                this.getGridData.filter(item => item.id !== obj.id)
            );
        },
        // 触发事件派发
        triggerGrid() {
            this.$emit('grid', this.getGridMap);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static.scss';

.product-box {
    .img {
        max-height: 40px;
        max-width: 50px;
        margin-right: 8px;
        cursor: pointer;
    }

    .info {
        font-size: $fs14;
        color: $gray-dark;
    }
}

.code-box {
    text-align: left;
    font-size: $fs14;
    color: $gray-dark;
}
</style>
