<template>
    <div class="content">
        <!-- 查询区域-->
        <search-box>
            <template slot="form">
                <a-form-item label="关键字">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.keyword"
                        @keyup.enter="listData('search')"
                        placeholder="请输入页面关键字"
                    ></a-input>
                </a-form-item>
                <a-form-item label="页面类型">
                    <a-select class="u-select" allow-clear placeholder="请选择" v-model="params.type">
                        <a-select-option v-for="(item, i) in map.pageTypeList" :key="i" :value="item.value"
                            >{{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
            </template>
            <template slot="search">
                <a-button type="primary" @click="listData('search')">查询</a-button>
                <a-button @click="resetSearch" class="_reset">重置</a-button>
            </template>
        </search-box>
        <!-- 表格区域-->
        <div class="page-table-box">
            <div class="btn-group" ref="btnGroup">
                <a-button type="primary" v-href="'station/page-layout/add'">
                    <a-icon type="plus"></a-icon>
                    新建页面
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
                <template slot="status" slot-scope="text, record">
                    <a-tag v-if="text === 1" color="green"> 启用 </a-tag>
                    <a-tag v-else color="red"> 禁用 </a-tag>
                </template>
                <template slot="action" slot-scope="text, record">
                    <router-link :to="`/station/page-layout/edit/${record.id}`" class="_link">编辑</router-link>
                    <a-divider type="vertical"></a-divider>
                    <router-link :to="`/station/page-layout/setting/page-config/${record.id}`" class="_link">
                        配置
                    </router-link>
                </template>
            </a-table>
        </div>
    </div>
</template>

<script>
import mixinTable from 'common/mixins/table';
import { PAGE_CONFIG_TYPE_MAP, PAGE_CONFIG_TYPE_LIST } from 'common/util/enum-map';

export default {
    name: 'Content',
    mixins: [mixinTable],
    data() {
        return {
            map: {
                pageTypeList: PAGE_CONFIG_TYPE_LIST
            },
            // 表头
            columns: [
                {
                    title: 'ID',
                    dataIndex: 'id',
                    width: 80
                },
                {
                    title: '页面标题',
                    dataIndex: 'title'
                },
                {
                    title: '页面描述',
                    dataIndex: 'description'
                },
                {
                    title: '页面类型',
                    dataIndex: 'type',
                    customRender(val) {
                        return PAGE_CONFIG_TYPE_MAP[val] || val;
                    },
                    width: 150
                },
                {
                    title: '页面路径',
                    dataIndex: 'path',
                    width: 250,
                    customRender(val, obj) {
                        if (obj.type === 'index') {
                            return val;
                        }
                        return `/${obj.type}/${val}`;
                    }
                },
                {
                    title: '页面状态',
                    dataIndex: 'status',
                    scopedSlots: { customRender: 'status' },
                    width: 100
                },
                {
                    title: '更新时间',
                    dataIndex: 'createdAt',
                    sorter: true,
                    width: 180
                },
                {
                    title: '生效时间',
                    dataIndex: 'updatedAt',
                    sorter: true,
                    width: 180
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    fixed: 'right',
                    scopedSlots: { customRender: 'action' },
                    width: 120
                }
            ],
            params: {
                keyword: '',
                type: undefined
            },
            urls: {
                list: this.$api.templateList
            }
        };
    },
    methods: {
        // 启用，禁用
        async handleStatus(obj, type) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.lock.post(this.$api.templateList, {
                    id: obj.id,
                    status: type === 1 ? 0 : 1
                })
            );

            if (err) {
                return;
            }

            obj.status = type === 1 ? 0 : 1;

            this.$layer.success(type === 1 ? '已禁用' : '已启用');
        },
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
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
