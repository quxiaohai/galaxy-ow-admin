<template>
    <a-drawer title="添加新闻" placement="right" width="900" :visible="visible" @close="handleClose">
        <!-- 查询区域-->
        <div class="page-search-box" ref="searchBox">
            <a-form layout="inline">
                <a-form-item label="分类">
                    <a-select class="u-select" allow-clear placeholder="请选择" v-model="params.category">
                        <a-select-option v-for="(item, i) in map.typeList" :key="i" :value="item.value">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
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
                :scroll="{ y: tableHeight + 60 }"
                :data-source="gridList"
                :pagination="pagination"
                @change="handleTableChange"
                :row-selection="rowSelection"
                bordered
            >
                <div slot="attachmentList" slot-scope="list" v-if="list.length > 0" class="image-box">
                    <media-show :url="list[0].url" class="img" />
                </div>
            </a-table>
        </div>
    </a-drawer>
</template>

<script>
import mixinTable from 'common/mixins/table';
import { isArray } from 'lib/util/dataType';
import mediaShow from 'common/components/media-show';

export default {
    name: 'SelectNews',
    mixins: [mixinTable],
    computed: {
        columns() {
            // 表头
            return [
                {
                    title: 'ID',
                    dataIndex: 'id',
                    width: 80
                },
                {
                    title: '主图',
                    dataIndex: 'main_image',
                    scopedSlots: { customRender: 'attachmentList' },
                    width: 110
                },
                {
                    title: '标题',
                    dataIndex: 'title'
                }
            ];
        }
    },
    props: {
        selectType: {
            type: String,
            default: 'checkbox'
        }
    },
    components: {
        mediaShow
    },
    watch: {
        selectType(v) {
            this.selectedMemorySearchClear = v !== 'checkbox';
        }
    },
    data() {
        return {
            tableRowKey: 'id',
            selectedMemory: true,
            selectedMemorySearchClear: this.selectType !== 'checkbox',
            visible: false,
            delay: true,
            params: {
                category: undefined
            },
            timer: null,
            urls: {
                list: this.$api.newsList
            },
            // 禁用map
            enableMap: {},
            map: {
                typeList: [
                    { label: '公司新闻', value: 1 },
                    { label: '行业资讯', value: 2 }
                ],
                typeMap: {
                    1: '公司新闻',
                    2: '行业资讯'
                }
            }
        };
    },
    beforeDestroy() {
        clearTimeout(this.timer);
    },
    methods: {
        // 重置
        resetSearchSelf() {
            this.params = {
                internalName: '',
                dataStatus: 2,
                type: '',
                title: '',
                productCode: '',
                productStatus: '',
                status: 2
            };
            this.listData('search');
        },
        // 添加
        handelPush() {
            if (this.selectedMemoryRows.length === 0) {
                this.$layer.warning('请至少选择一条数据');
                return;
            }

            this.$emit('select', {
                rows: this.selectedMemoryRows
            });

            this.handleClose();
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

.image-box {
    width: 100%;
    height: 40px;
    overflow: hidden;

    .img {
        height: 100%;
        cursor: pointer;
    }
}
</style>
