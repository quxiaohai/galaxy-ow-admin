<template>
    <div class="content">
        <search-box>
            <template slot="form">
                <a-form-item label="用户id">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.userId"
                        @keyup.enter="listData('search')"
                        placeholder="请输入用户id"
                    ></a-input>
                </a-form-item>
                <a-form-item label="用户手机号">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.userMobile"
                        @keyup.enter="listData('search')"
                        placeholder="请输入用户手机号"
                    ></a-input>
                </a-form-item>
                <a-form-item label="活动名称">
                    <a-select v-model="params.activityId" class="u-select">
                        <a-select-option value="">全部</a-select-option>
                        <a-select-option v-for="(item, i) in map.activityList" :key="i" :value="item.value">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item label="时间">
                    <search-datepicker
                        :start.sync="params.startTime"
                        :end.sync="params.endTime"
                    />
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
                <template v-if="access.content_report_add">
                    <a-popconfirm title="确定导出吗" @confirm="() => handleExport()">
                        <a-button type="primary">
                            <a-icon type="export"></a-icon>
                            导出问卷
                        </a-button>
                    </a-popconfirm>
                </template>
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
                :scroll="{ x: 1200, y: tableHeight }"
                :data-source="gridList"
                :pagination="pagination"
                @change="handleTableChange"
                bordered
            >
                <template slot="activityName" slot-scope="text,record">
                    <span>{{ map.activityMap[record.activityId] }}</span>
                </template>
                <template slot="userId" slot-scope="text, record">
                    <router-link class="_link" v-if="text !== '/'" :to="`/cdp/user/detail/${record.userId}`">
                        {{ text }}
                    </router-link>
                    <template v-else>-</template>
                </template>
                <template slot="action" slot-scope="text, record">
                    <router-link
                        class="_link"
                        :to="`/content/questionnaire/detail/${record.activityId}?userId=${record.userId}`"
                        v-if="access.content_questionnaire_detail"
                    >查看问卷
                    </router-link
                    >
                </template>
            </a-table>
        </div>
    </div>
</template>

<script>
import mixinTable from 'common/mixins/table';
import searchDatepicker from 'common/components/search-datepicker';
import { LIST_TO_MAP } from 'common/util/enum-map';
import downFile from 'common/util/down-file';

export default {
    name: 'Content',
    mixins: [mixinTable],
    data() {
        return {
            // 表头
            columns: [
                {
                    title: '活动ID',
                    dataIndex: 'activityId',
                    width: 140
                },
                {
                    title: '活动名称',
                    dataIndex: 'activityName',
                    scopedSlots: { customRender: 'activityName' },
                    width: 300
                },
                {
                    title: '用户ID',
                    dataIndex: 'userId',
                    scopedSlots: { customRender: 'userId' },
                    width: 150
                },
                {
                    title: '用户UUID',
                    dataIndex: 'userUuid'
                },
                {
                    title: '用户手机号',
                    dataIndex: 'userMobile',
                    width: 150
                },
                {
                    title: '上传时间',
                    dataIndex: 'createTime',
                    width: 180
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    scopedSlots: { customRender: 'action' },
                    fixed: 'right',
                    width: 140
                }
            ],
            map: {
                activityList: [],
                activityMap: {}
            },
            params: {
                userId: '',
                userMobile: '',
                activityId: '',
                startTime: '',
                endTime: ''
            },
            urls: {
                list: this.$api.questionnaireList
            }
        };
    },
    components: {
        searchDatepicker
    },
    mounted() {
        this.loadTrialList();
    },
    methods: {
        // 导出
        handleExport() {
            if (this.params.activityId === '') {
                return this.$layer.toast('请选择活动名称');
            } else if (!this.params.startTime) {
                return this.$layer.toast('请选择时间');
            }

            downFile(
                {
                    url: this.$api.exportQuestionnaire.proxy + this.$api.exportQuestionnaire.url,
                    params: Object.assign({}, this.params || {}, {
                        pageSize: this.pagination.pageSize,
                        pageNo: this.pagination.current
                    })
                },
                '用户问卷报告.csv'
                , () => {
                    this.$layer.success('导出成功');
                });
        },
        // 加载活动列表
        async loadTrialList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.trialList, {
                    loading: this.setLoading
                })
            );

            if (err) {
                return false;
            }

            // this.map.activityList = res.data?.list.map(r => {
            //     return {
            //         label: r.name,
            //         value: r.id
            //     };
            // });
            const list = res.data?.list.map(r => {
                return {
                    label: r.name,
                    value: r.id
                };
            });
            this.map.activityList = [...list];
            this.map.activityMap = LIST_TO_MAP(list);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
