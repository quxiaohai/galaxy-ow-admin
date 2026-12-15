<template>
    <a-drawer title="添加商品" placement="right" width="1000" :visible="visible" @close="handleClose">
        <!-- 查询区域-->
        <div class="page-search-box" ref="searchBox">
            <a-form layout="inline">
                <a-form-item label="商品代码">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.productCode"
                        @keyup.enter="listData('search')"
                        placeholder="请输入商品代码"
                    ></a-input>
                </a-form-item>
                <a-form-item label="商品标签">
                    <a-select class="u-select" placeholder="请选择" v-model="params.labelId">
                        <a-select-option v-for="(item, i) in labelList" :key="i" :value="item.key">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item label="商品标题">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.title"
                        @keyup.enter="listData('search')"
                        placeholder="请输入商品标题"
                    ></a-input>
                </a-form-item>
                <a-form-item label="商品短称">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.internalName"
                        @keyup.enter="listData('search')"
                        placeholder="请输入商品短称"
                    ></a-input>
                </a-form-item>
                <a-form-item>
                    <a-button type="primary" @click="listData('search')">搜索</a-button>
                    <a-button @click="resetSearchSelf" class="_reset">重置</a-button>
                </a-form-item>
                <a-form-item>
                    <a-button type="primary" @click="handelPush">
                        <a-icon type="plus"></a-icon>
                        添加
                    </a-button>
                </a-form-item>
            </a-form>
        </div>
        <!-- 表格区域-->
        <div class="page-table-box">
            <a-table
                :columns="columns"
                row-key="id"
                size="middle"
                :loading="loading"
                :scroll="{ y: tableHeight - 30 }"
                :data-source="gridList"
                :pagination="false"
                @change="handleTableChange"
                :row-selection="rowSelection"
                bordered
            ></a-table>
        </div>
    </a-drawer>
</template>

<script lang="jsx">
import mixinTable from 'common/mixins/table';
import { isArray } from 'lib/util/dataType';
import productConvert from 'common/util/product-convert';
import mediaShow from 'common/components/media-show';
import clone from 'lib/json/clone';

export default {
    name: 'select-product',
    mixins: [mixinTable],
    computed: {
        columns() {
            // 表头
            return [
                {
                    title: '商品信息',
                    dataIndex: 'product',
                    width: 400,
                    customRender: (value, row) => {
                        return {
                            children: (
                                <div class="flex-left product-box">
                                    <media-show class="img" url={value.url} />
                                    <div class="info">
                                        <div>ID: {value.id}</div>
                                        <div style="width: 335px; word-break: break-all;">{value.name}</div>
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
            ];
        },
        labelList() {
            return [{ label: '全部', value: '' }, ...this.$store.state.productLabelList];
        }
    },
    props: {
        // 选择类型
        selectType: {
            type: String,
            default: 'checkbox'
        },
        // 是否自动关闭
        autoHide: {
            type: Boolean,
            default: true
        }
    },
    components: {
        mediaShow
    },
    data() {
        return {
            tableRowKey: 'id',
            selectedMemory: true,
            visible: false,
            delay: true,
            params: {
                internalName: '',
                type: '',
                title: '',
                productCode: '',
                productStatus: '',
                status: 2
            },
            pagination: {
                pageSize: 1000
            },
            timer: null,
            urls: {
                list: this.$api.productList
            },
            // 禁用map
            enableMap: {},
            offsetTableHeight: 150,
            selectedMemorySearchClear: false,
            map: {
                statusMap: {
                    1: '全部',
                    2: '上架',
                    3: '下架',
                    4: '售罄',
                    5: '草稿箱'
                }
            }
        };
    },
    beforeDestroy() {
        clearTimeout(this.timer);
    },
    created() {
        // this.getTag();
    },
    methods: {
        async getTag() {
            if (!this.$store.state.productLabelList || !this.$store.state.productLabelList.length) {
                this.$store.dispatch('GET_PRODUCT_LABEL_LIST');
            }
        },
        // 重置
        resetSearchSelf() {
            this.params = {
                internalName: '',
                type: '',
                title: '',
                productCode: '',
                productStatus: '',
                status: 2
            };
            this.listData('search');
        },
        // 数据转换
        dataConvert(list) {
            return productConvert(list);
        },
        // 添加
        handelPush() {
            if (this.selectedMemoryRows.length === 0) {
                this.$layer.warning('请至少选择一条数据');
                return;
            }

            this.$emit('select', {
                rows: clone(this.selectedMemoryRows),
                hide: this.handleClose
            });

            if (this.autoHide) {
                this.handleClose();
            }
        },
        handleClose() {
            this.visible = false;
        },
        async onShow(list, field = this.tableRowKey, disableds) {
            this.visible = true;
            await this.listData();
            this.rowSelection.selectedRowKeys = list?.map(r => {
                if (!this.selectedMemoryMap[r[field]]) {
                    r.SELF = true;
                    this.selectedMemoryMap[r[field]] = r;
                }
                return r[field];
            });
            if (isArray(disableds)) {
                this.timer = setTimeout(() => {
                    const enableMap = {};
                    disableds.forEach(item => (enableMap[item[field]] = true));
                    this.enableMap = enableMap;
                    this.gridList = [...this.gridList];
                    if (!this.rowSelection.getCheckboxProps) {
                        this.$set(this.rowSelection, 'getCheckboxProps', record => ({
                            props: {
                                disabled: !!this.enableMap[record[this.tableRowKey]]
                            }
                        }));
                    }
                }, 1);
            }

            this.selectedRows = list;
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
    box-sizing: border-box;
}
</style>
