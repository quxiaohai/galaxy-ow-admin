<template>
    <div class="content">
        <!-- 表格区域-->
        <div class="page-table-box">
            <div class="btn-group" ref="btnGroup">
                <a-button type="primary" v-href="'content/tag/add'" v-if="access.content_tag_add">
                    <a-icon type="plus"></a-icon>
                    新建
                </a-button>
                <a-button @click="resetSearch" class="_reset">刷新</a-button>
            </div>
            <a-table
                :columns="columns"
                row-key="id"
                size="middle"
                :loading="loading"
                :scroll="{ x: 1000, y: tableHeight }"
                :data-source="gridList"
                :pagination="false"
                @change="handleTableChange"
                bordered
            >
                <template
                    slot="name"
                    slot-scope="text, record">
                    <router-link
                        class="_link"
                        :to="`/content/tag/detail/${record.id}`"
                        v-if="access.content_tag_detail">
                        {{ text }}
                    </router-link>
                    <template v-else>{{ text }}</template>
                </template>
                <template slot="instruction" slot-scope="text, record">
                    {{ text }}
                </template>
                <template slot="status" slot-scope="status, record">
                    <a-switch
                        v-if="access.content_tag_edit"
                        size="small"
                        @change="handleStatus(record, status)"
                        :checked="status === 1"
                    ></a-switch>
                    <template v-else>
                        <a-tag color="green" v-if="status === 1">是</a-tag>
                        <a-tag color="red" v-else>否</a-tag>
                    </template>
                </template>
                <template slot="action" slot-scope="text, record, index">
                    <template v-if="index > 0">
                        <a class="_link" @click="handleSort(record, index, 'up')">上移</a>
                        <a-divider type="vertical" />
                    </template>
                    <template v-if="index < gridList.length - 1">
                        <a class="_link" @click="handleSort(record, index, 'down')">下移</a>
                        <a-divider type="vertical" />
                    </template>
                    <template v-if="index > 0">
                        <a class="_link" @click="handleTagTop(record)">置顶</a>
                        <a-divider type="vertical" />
                    </template>
                    <router-link
                        v-if="access.content_tag_edit"
                        :to="`/content/tag/edit/${record.id}?id=${record.id}`"
                        class="_link">编辑
                    </router-link>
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
            pagination: {
                current: 1,
                pageSize: 200
            },
            // 表头
            columns: [
                {
                    title: '内容标签ID',
                    dataIndex: 'id',
                    width: 120
                },
                {
                    title: '内容标签名称',
                    dataIndex: 'name',
                    width: 200,
                    scopedSlots: { customRender: 'name' }
                },
                {
                    title: '内容标签概述',
                    dataIndex: 'instruction',
                    scopedSlots: { customRender: 'instruction' }
                },
                {
                    title: '是否在试用活动专区展示',
                    dataIndex: 'isShowInTrial',
                    width: 200,
                    scopedSlots: { customRender: 'status' }
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    fixed: 'right',
                    scopedSlots: { customRender: 'action' },
                    width: 230
                }
            ],
            urls: {
                list: this.$api.contentTagList
            }
        };
    },
    computed: {
        isNow() {
            return calendar.format(calendar.getDate(), 'yyyy-MM-dd HH:mm:ss');
        }
    },
    methods: {
        // 启用，禁用
        async handleStatus(obj, type) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.lock.post(this.$api.contentTagUpdate, {
                    id: obj.id,
                    isShowInTrial: type === 0 ? 1 : 0
                })
            );

            if (err) {
                return;
            }

            obj.isShowInTrial = type === 0 ? 1 : 0;

            this.$layer.success(type === 1 ? '已禁用展示' : '已启用展示');
        },
        // 排序
        async handleSort(obj, index, type) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.lock.post(this.$api.contentTagSort, {
                    operateId: obj.id,
                    referenceId: type === 'up' ? this.gridList[index - 1]?.id : this.gridList[index + 1]?.id
                })
            );

            if (err) {
                return;
            }

            this.listData();
        },
        // 置顶
        async handleTagTop(obj) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.lock.post(this.$api.contentTagTop, {
                    operateId: obj.id
                })
            );

            if (err) {
                return;
            }

            this.$layer.success('已置顶');
            this.listData();
        }
    }
};
</script>
<style lang="scss" scoped>
.page-table-box {
    padding-bottom: 8px;
}
</style>
