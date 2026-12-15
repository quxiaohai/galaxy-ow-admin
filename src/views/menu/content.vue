<template>
    <div class="content">
        <!-- 表格区域-->
        <div class="page-table-box">
            <a-table
                :columns="columns"
                row-key="id"
                size="middle"
                :loading="loading"
                :scroll="{ x: 1500, y: tableHeight }"
                :data-source="gridList"
                :pagination="pagination"
                @change="handleTableChange"
                bordered
            >
                <template slot="action" slot-scope="text, record">
                    <router-link class="_link" :to="`/menu/submenu/${record.id}`">子菜单</router-link>
                </template>
            </a-table>
        </div>
    </div>
</template>

<script>
import mixinTable from 'common/mixins/table';
import calendar from 'lib/util/calendar';

export default {
    name: 'Content',
    mixins: [mixinTable],
    data() {
        return {
            map: {
                productPids: [
                    { label: '全部', value: '' },
                    { label: 'J1', value: 1 },
                    { label: 'J2', value: 2 },
                    { label: 'J3', value: 3 }
                ]
            },
            // 表头
            columns: [
                {
                    title: 'ID',
                    dataIndex: 'id',
                },
                {
                    title: '菜单名称',
                    dataIndex: 'name',
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    fixed: 'right',
                    scopedSlots: { customRender: 'action' },
                    width: 180
                }
            ],
            params: {
                productPids: '',
                startTime: '',
                endTime: '',
                id: '',
                msgTitle: ''
            },
            urls: {
                list: this.$api.menuList
            }
        };
    },
    computed: {
        isNow() {
            return calendar.format(calendar.getDate(), 'yyyy-MM-dd HH:mm:ss');
        }
    },
    methods: {
        // 获取列表数据
        async listData() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.urls.list, {
                    loading: this.setLoading
                })
            );

            if (err) {
                this.gridList = [];
                return;
            }

            this.gridList = res.data;
        }
    }
};
</script>
