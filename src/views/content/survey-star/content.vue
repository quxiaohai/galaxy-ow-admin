<template>
    <div class="content">
        <!-- 表格区域-->
        <div class="page-table-box">
            <div class="btn-group" ref="btnGroup">
                <a-button type="primary" v-href="'/content/survey-star/add'" v-if="access.content_star_add">
                    <a-icon type="plus"></a-icon>
                    新建
                </a-button>
            </div>
            <a-table
                :columns="columns"
                :row-key="
                    (record, index) => {
                        return index;
                    }
                "
                size="middle"
                :loading="loading"
                :scroll="{ x: 1000, y: tableHeight }"
                :data-source="gridList"
                :pagination="pagination"
                @change="handleTableChange"
                bordered
            >
                <template slot="placeUrl" slot-scope="text">
                    {{ text }}
                    <a-tag class="_link" @click="handleCopy(text)">复制</a-tag>
                </template>
                <template slot="action" slot-scope="text, record">
                    <router-link class="_link" :to="`/content/survey-star/edit/${record.id}`"
                                 v-if="access.content_star_edit">编辑
                    </router-link>
                    <a-divider type="vertical"
                               v-if="access.content_star_edit && access.content_star_detail"></a-divider>
                    <router-link
                        class="_link"
                        :to="`/content/survey-star/detail/${record.id}`"
                        v-if="access.content_star_detail"
                    >查看
                    </router-link>
                </template>
            </a-table>
        </div>
    </div>
</template>

<script>
import mixinTable from 'common/mixins/table';
import copyText from 'lib/util/copyText';

export default {
    name: 'Content',
    mixins: [mixinTable],
    data() {
        return {
            // 表头
            columns: [
                {
                    title: '问卷ID',
                    dataIndex: 'id',
                    width: 140
                },
                {
                    title: '原始路径',
                    dataIndex: 'originalUrl'
                },
                {
                    title: '投放路径',
                    dataIndex: 'placeUrl',
                    scopedSlots: { customRender: 'placeUrl' }
                },
                {
                    title: '更新时间',
                    dataIndex: 'updateTime',
                    width: 230
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    scopedSlots: { customRender: 'action' },
                    fixed: 'right',
                    width: 200
                }
            ],
            urls: {
                list: this.$api.questionnaireStarList
            }
        };
    },
    methods: {
        // 复制链接
        handleCopy(text) {
            copyText(text);
            this.$layer.success('复制成功');
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
