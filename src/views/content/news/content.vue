<template>
    <div class="content">
        <!-- 查询区域-->
        <search-box>
            <template slot="form">
                <a-form-item label="分类">
                    <a-select class="u-select" allow-clear placeholder="请选择" v-model="params.category">
                        <a-select-option v-for="(item, i) in map.typeList" :key="i" :value="item.value">
                            {{ item.label }}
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
                <a-button type="primary" v-href="'content/news/add'">
                    <a-icon type="plus"></a-icon>
                    新建新闻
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
                    slot="newTitle"
                    slot-scope="text, record"
                    class="_link"
                    :to="`/content/news/detail/${record.id}`"
                >
                    {{ text }}
                </router-link>
                <model-box-text slot="description" slot-scope="text">
                    <a class="_link">描述</a>
                    <template slot="content">{{ text }}</template>
                </model-box-text>
                <template slot="pinned" slot-scope="text">
                    <a-tag color="red" v-if="!text">否</a-tag>
                    <a-tag color="green" v-else>是</a-tag>
                </template>
                <template slot="action" slot-scope="text, record">
                    <router-link :to="`/content/news/edit/${record.id}`" class="_link"> 编辑 </router-link>
                    <a-divider type="vertical"></a-divider>
                    <a-popconfirm title="确定要置顶吗?" @confirm="() => handlePin(record)">
                        <a class="_link">置顶</a>
                    </a-popconfirm>
                </template>
            </a-table>
        </div>
    </div>
</template>

<script>
import mixinTable from 'common/mixins/table';

export default {
    name: 'Content',
    mixins: [mixinTable],
    data() {
        const vm = this;
        return {
            map: {
                typeList: [
                    { label: '公司新闻', value: 1 },
                    { label: '行业资讯', value: 2 },
                    { label: '媒体报道', value: 3 }
                ],
                typeMap: {
                    1: '公司新闻',
                    2: '行业资讯',
                    3: '媒体报道'
                }
            },
            // 表头
            columns: [
                {
                    title: 'ID',
                    dataIndex: 'id',
                    width: 80
                },
                {
                    title: '标题',
                    dataIndex: 'title',
                    scopedSlots: { customRender: 'newTitle' }
                },
                {
                    title: '描述',
                    dataIndex: 'description',
                    width: 120,
                    scopedSlots: { customRender: 'description' }
                },
                {
                    title: '分类',
                    dataIndex: 'category',
                    width: 140,
                    customRender(val) {
                        return vm.map.typeMap[val];
                    }
                },
                {
                    title: '置顶',
                    dataIndex: 'pinned',
                    width: 100,
                    scopedSlots: { customRender: 'pinned' }
                },
                {
                    title: '作者',
                    dataIndex: 'author',
                    width: 120
                },
                {
                    title: '发布时间',
                    dataIndex: 'date',
                    width: 180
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
                category: undefined
            },
            urls: {
                list: this.$api.newsList
            }
        };
    },
    mounted() {},
    methods: {
        // 置顶
        async handlePin(obj) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.put(this.$api.newsPin, null, { params: { id: obj.id } })
            );

            if (err) {
                return false;
            }
            this.$layer.success('置顶成功');
            this.listData();
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
