<template>
    <div class="content">
        <!-- 查询区域-->
        <search-box>
            <template slot="form">
                <a-form-item label="名称">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.name"
                        @keyup.enter="listData('search')"
                        placeholder="请输入名称"
                    ></a-input>
                </a-form-item>
            </template>
            <template slot="search">
                <a-button type="primary" @click="listData('search')">查询</a-button>
                <a-button @click="resetSearch" class="_reset">重置</a-button>
            </template>
        </search-box>
        <!-- 表格区域-->
        <div class="page-table-box">
            <div class="btn-group" ref="btnGroup" v-if="access.content_class_add">
                <a-button type="primary" @click="handleAdd('新建分类')" class="_reset">
                    <a-icon type="plus"></a-icon>
                    新建分类
                </a-button>
            </div>
            <a-table
                :columns="columns"
                row-key="id"
                size="middle"
                :loading="loading"
                :scroll="{ x: 1000, y: tableHeight }"
                :data-source="gridList"
                :pagination="pagination"
                @change="handleTableChange"
                bordered
            >
                <template slot="status" slot-scope="text">
                    <a-tag color="red" v-if="text === 0">关闭</a-tag>
                    <a-tag color="green" v-else>启用</a-tag>
                </template>
                <template slot="action" slot-scope="text, record">
                    <template v-if="access.content_class_close">
                        <a-popconfirm
                            v-if="record.status === 1"
                            title="确定要关闭吗?"
                            @confirm="() => handleStatus(record, 0)"
                        >
                            <a class="_link">关闭</a>
                        </a-popconfirm>
                        <a-popconfirm v-else title="确定要启用吗?" @confirm="() => handleStatus(record, 1)">
                            <a class="_link">启用</a>
                        </a-popconfirm>
                        <a-divider type="vertical"></a-divider>
                    </template>
                    <a v-if="access.content_class_edit" class="_link" @click="handleEdit(record, '编辑分类')">编辑</a>
                </template>
            </a-table>
        </div>
        <model-edit ref="edit" @suc="listData" />
    </div>
</template>

<script>
import mixinTable from 'common/mixins/table';
import modelEdit from './model-edit';
import calendar from 'lib/util/calendar';

export default {
    name: 'Content',
    mixins: [mixinTable],
    components: {
        modelEdit
    },
    data() {
        return {
            // 表头
            columns: [
                {
                    title: '名称',
                    dataIndex: 'name'
                },
                {
                    title: '说明',
                    dataIndex: 'description'
                },
                {
                    title: '状态',
                    dataIndex: 'status',
                    scopedSlots: { customRender: 'status' },
                    width: 100
                },
                {
                    title: '权重',
                    dataIndex: 'sort',
                    sorter: true,
                    width: 100
                },
                {
                    title: '更新时间',
                    dataIndex: 'updateTime',
                    width: 180,
                    customRender(val) {
                        return calendar.format(val, 'yyyy-MM-dd HH:mm:ss');
                    }
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    fixed: 'right',
                    scopedSlots: { customRender: 'action' },
                    width: 130
                }
            ],
            params: {
                name: '',
                sort: '',
            },
            urls: {
                list: this.$api.classifyList
            }
        };
    },
    methods: {
        // 表格翻页
        handleTableChange(opt) {
            // 是否切换了排序
            if (opt.current === this.pagination.current && opt.pageSize === this.pagination.pageSize) {
                if (this.params.sort === '') {
                    this.params.sort = 'asc';
                } else if (this.params.sort === 'asc') {
                    this.params.sort = 'desc';
                } else {
                    this.params.sort = '';
                }
            }
            this.pagination.current = opt.current;
            this.pagination.pageSize = opt.pageSize;
            this.listData();
        },
        // 启用，禁用
        async handleStatus(obj, type) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.lock.post(this.$api.addClassify, Object.assign({}, obj, { status: type }))
            );

            if (err) {
                return;
            }

            obj.status = type;

            this.$layer.success(type === 1 ? '已启用成功' : '已关闭成功');
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
