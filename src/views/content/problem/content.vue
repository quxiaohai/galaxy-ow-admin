<template>
    <div class="content">
        <!-- 查询区域-->
        <search-box>
            <template slot="form">
                <a-form-item label="标题">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.title"
                        @keyup.enter="listData('search')"
                        placeholder="请输入标题"
                    ></a-input>
                </a-form-item>
                <a-form-item label="分类">
                    <a-select class="u-select" allow-clear placeholder="请选择" v-model="params.classId">
                        <a-select-option v-for="(item, i) in map.typeList" :key="i" :value="item.value"
                            >{{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item label="展示">
                    <a-select class="u-select" placeholder="请选择" v-model="params.isShow">
                        <a-select-option v-for="(item, i) in map.statusList" :key="i" :value="item.value"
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
                <a-button type="primary" v-if="access.content_problem_add" v-href="'content/problem/add'">
                    <a-icon type="plus"></a-icon>
                    新建问题
                </a-button>
                <a-button v-if="access.content_problem_class" type="primary" v-href="'content/classify'">
                    <a-icon type="property-safety"></a-icon>
                    分类管理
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
                <router-link
                    slot="productTitle"
                    slot-scope="text, record"
                    class="_link"
                    :to="`/content/problem/detail/${record.id}`"
                    >{{ text }}
                </router-link>
                <template slot="isShow" slot-scope="text">
                    <a-tag color="red" v-if="text === 0">否</a-tag>
                    <a-tag color="green" v-else>是</a-tag>
                </template>
                <template slot="isHot" slot-scope="text">
                    <a-tag color="red" v-if="text === 0">否</a-tag>
                    <a-tag color="green" v-else>是</a-tag>
                </template>
                <template slot="action" slot-scope="text, record">
                    <router-link
                        v-if="access.content_problem_edit"
                        :to="`/content/problem/edit/${record.id}`"
                        class="_link"
                        >编辑
                    </router-link>
                    <a-divider
                        v-if="access.content_problem_edit && access.content_problem_delete"
                        type="vertical"
                    ></a-divider>
                    <a-popconfirm
                        v-if="access.content_problem_delete"
                        title="确定要删除吗?"
                        @confirm="() => handleDelete(Object.assign(record, { status: -1 }))"
                    >
                        <a class="_link">删除</a>
                    </a-popconfirm>
                </template>
            </a-table>
        </div>
    </div>
</template>

<script>
import mixinTable from 'common/mixins/table';
import calendar from 'lib/util/calendar';
import { LIST_TO_MAP } from 'common/util/enum-map';

export default {
    name: 'Content',
    mixins: [mixinTable],
    data() {
        return {
            map: {
                typeList: [],
                typeMap: {},
                statusList: [
                    { label: '全部', value: '' },
                    { label: '是', value: 1 },
                    { label: '否', value: 0 }
                ]
            },
            // 表头
            columns: [
                {
                    title: '标题',
                    dataIndex: 'title',
                    scopedSlots: { customRender: 'productTitle' }
                },
                {
                    title: '分类',
                    dataIndex: 'className',
                    width: 180
                },
                {
                    title: '展示',
                    dataIndex: 'isShow',
                    scopedSlots: { customRender: 'isShow' },
                    width: 100
                },
                {
                    title: '热门',
                    dataIndex: 'isHot',
                    scopedSlots: { customRender: 'isHot' },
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
                title: '',
                classId: '',
                isShow: '',
                sort: ''
            },
            urls: {
                list: this.$api.problemList,
                del: this.$api.addProblem
            }
        };
    },
    mounted() {
        this.loadClassifyList();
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
        // 加载分类列表
        async loadClassifyList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.classifyList, { pageSize: 1000, pageNo: 1 })
            );

            if (err) {
                return;
            }

            const list = res.data.list.map(item => {
                return {
                    label: item.name,
                    value: item.id
                };
            });

            this.map.typeList = [{ label: '全部', value: '' }, ...list];
            this.map.typeMap = LIST_TO_MAP(list);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
