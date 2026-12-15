<template>
    <div class="content">
        <!-- 表格区域-->
        <div class="page-table-box">
            <div class="btn-group" ref="btnGroup">
                <a-button type="primary" v-href="`menu/submenu/add/${$route.params.id}?category=${category}`">
                    <a-icon type="plus"></a-icon>
                    新建子菜单
                </a-button>
            </div>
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
                    <router-link
                        class="_link"
                        :to="`/menu/submenu/edit/${$route.params.id}/${record.id}?category=${category}`"
                        >编辑</router-link
                    >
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
                    dataIndex: 'id'
                },
                {
                    title: '菜单名称',
                    dataIndex: 'name'
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    fixed: 'right',
                    scopedSlots: { customRender: 'action' },
                    width: 180
                }
            ],
            category: 1,
            urls: {
                list: this.$api.submenuList
            }
        };
    },
    methods: {
        // 获取列表数据
        async listData() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.urls.list, {
                    loading: this.setLoading,
                    params: {
                        id: this.$route.params.id
                    }
                })
            );

            if (err) {
                this.gridList = [];
                return;
            }

            this.gridList = res.data.entries;
            this.category = res.data.category;
        }
    }
};
</script>
