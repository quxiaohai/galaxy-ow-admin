<template>
    <a-drawer title="选择优惠券" placement="right" width="960" :visible="visible" @close="close">
        <div class="select-coupon">
            <!-- 查询区域-->
            <div class="select-form">
                <span class="label mr-10">优惠券名称</span>
                <a-input
                    class="u-input mr-10"
                    allow-clear
                    v-model.trim="params.name"
                    @keyup.enter="listData('search')"
                    placeholder="请输入名称"
                />
                <a-button type="primary" @click="listData('search')" class="mr-10">查询</a-button>
                <a-button @click="resetSearch" class="mr-10">重置</a-button>
                <a-button type="primary" @click="confirm" class="mr-10">确认</a-button>
            </div>
            <!-- 表格区域-->
            <div class="page-table-box">
                <a-table
                    :columns="columns"
                    row-key="id"
                    size="middle"
                    :loading="loading"
                    :scroll="{ y: tableHeight }"
                    :data-source="gridList"
                    :pagination="pagination"
                    :row-selection="rowSelection"
                    @change="handleTableChange"
                    bordered
                >
                    <template slot="status" slot-scope="text">
                        <a-tag v-if="map.statusMap[text]" :color="map.statusMap[text].color">
                            {{ map.statusMap[text].text }}
                        </a-tag>
                    </template>
                </a-table>
            </div>
        </div>
    </a-drawer>
</template>

<script>
import mixinTable from 'common/mixins/table';
import { LIST_TO_MAP } from 'common/util/enum-map';
import { isArray, isObject, isUndefined } from 'lib/util/dataType';
import clone from 'lib/json/clone';

export default {
    name: 'select-coupon',
    mixins: [mixinTable],
    props: {
        /// 不可选状态
        disableStatus: Array,
        /// 是否限制需付费购买
        needFee: Boolean,
        /// 默认单选
        selectType: {
            type: String,
            default: 'radio'
        },
        // 是否自动关闭
        autoHide: {
            type: Boolean,
            default: true
        },
        /// 初始查询参数
        query: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    data() {
        // 需要付费购买的类型
        this.NEED_BUY_CODE = 1;
        return {
            tableRowKey: 'id',
            selectedMemory: true,
            visible: false,
            delay: true,
            extra: null,
            map: {
                typeList: [
                    { label: '全部', value: '' },
                    { label: '满减券', value: 1 },
                    { label: '折扣券', value: 2 },
                    { label: '代金券', value: 3 }
                ],
                statusList: [
                    { label: { text: '全部' }, value: '' },
                    { label: { text: '未开始', color: 'orange' }, value: 2 },
                    { label: { text: '进行中', color: 'green' }, value: 3 },
                    { label: { text: '已结束', color: 'red' }, value: 4 },
                    { label: { text: '禁用', color: '#CCC' }, value: 0 }
                ],
                statusMap: {},
                typeMap: {},
                chanelMap: {}
            },
            params: {
                name: '',
                ...this.query
            },
            // 禁用map
            enableMap: {},
            urls: {
                list: this.$api.couponList
            }
        };
    },
    computed: {
        // 表头
        columns() {
            const vm = this;
            return [
                { title: '优惠券ID', dataIndex: 'id', width: 80 },
                { title: '优惠券名称', dataIndex: 'name' },
                { title: '名称备注', dataIndex: 'remark' },
                {
                    title: '类型',
                    dataIndex: 'type',
                    customRender(val) {
                        return vm.map.typeMap[val] || val;
                    }
                },
                {
                    title: '优惠内容',
                    dataIndex: 'discountNum',
                    customRender(val, obj) {
                        return `满${obj.thresholdPrice}元减${val}元`;
                    }
                },
                {
                    title: '状态',
                    dataIndex: 'status',
                    scopedSlots: { customRender: 'status' }
                }
            ];
        },
        /// 不可选map
        disableStatusMap() {
            const list = this.disableStatus || [];
            const map = {};
            list.forEach(item => (map[item] = true));
            return map;
        }
    },
    mounted() {
        this.initData();
    },
    methods: {
        initData() {
            this.map.typeMap = LIST_TO_MAP(this.map.typeList);
            this.map.statusMap = LIST_TO_MAP(this.map.statusList);
        },
        async show(list, extra, disabledList) {
            this.extra = extra;
            this.visible = true;

            await this.listData();

            if (!isArray(list) && !isUndefined(list)) {
                list = [list];
            }

            const selectedRows = [];

            this.rowSelection.selectedRowKeys = list?.map(r => {
                if (isObject(r)) {
                    if (!this.selectedMemoryMap[r.id]) {
                        this.selectedMemoryMap[r.id] = r;
                    }

                    selectedRows.push(r);

                    return r.id;
                }

                const row = this.gridList.find(item => item.id === r) || r;
                selectedRows.push(row);

                if (!this.selectedMemoryMap[r || r.id]) {
                    this.selectedMemoryMap[r || r.id] = row;
                }
                return r;
            }) || [];

            // 保留之前的逻辑
            if (isArray(disabledList)) {
                setTimeout(() => {
                    const enableMap = {};
                    disabledList.forEach(item => (enableMap[item.id] = true));
                    this.enableMap = enableMap;
                    this.gridList = [...this.gridList];
                    if (!this.rowSelection.getCheckboxProps) {
                        this.$set(this.rowSelection, 'getCheckboxProps', record => ({
                            props: {
                                disabled: (this.disableStatusMap[record.status] || (!!this.needFee && record.takeType !== this.NEED_BUY_CODE)) || !!this.enableMap[record[this.tableRowKey]]
                            }
                        }));
                    }
                }, 1);
            }

            this.selectedRows = selectedRows;
        },
        close() {
            this.visible = false;
        },
        confirm() {
            if (this.selectedMemoryRows.length === 0) {
                return this.$layer.toast('请选择优惠券');
            }

            const rows = clone(this.selectedMemoryRows);

            this.$emit('select', {
                rows,
                hide: this.close,
                value: rows[0].id,
                obj: rows[0],
                extra: this.extra
            });

            if (this.autoHide) {
                this.close();
            }
        }
    }
};
</script>

<style lang="scss" scoped>
.select-coupon {
    .select-form {
        padding-top: 20px;
        padding-left: 8px;
    }

    .u-input {
        width: 160px;
    }

    .mr-10 {
        margin-right: 10px;
    }
}
</style>
