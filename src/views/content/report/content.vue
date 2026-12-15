<template>
    <div class="content">
        <!-- 查询区域-->
        <search-box>
            <template slot="form">
                <a-form-item label="用户ID">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.userId"
                        @keyup.enter="listData('search')"
                        placeholder="请输入用户ID"
                    ></a-input>
                </a-form-item>
                <a-form-item label="手机号">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.userMobile"
                        @keyup.enter="listData('search')"
                        placeholder="请输入手机号"
                    ></a-input>
                </a-form-item>
                <a-form-item label="订单号">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.bigOrderNo"
                        @keyup.enter="listData('search')"
                        placeholder="请输入订单号"
                    ></a-input>
                </a-form-item>
                <a-form-item label="审核状态">
                    <a-select class="u-select" allow-clear placeholder="请选择" v-model="params.status">
                        <a-select-option v-for="(item, i) in map.statusList" :key="i" :value="item.value"
                        >{{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item label="上传时间">
                    <search-datepicker
                        ref="searchDatepicker"
                        :start.sync="params.startTime"
                        :end.sync="params.endTime"
                    />
                </a-form-item>
                <a-form-item label="展示状态">
                    <a-select class="u-select" placeholder="请选择" v-model="params.isShow">
                        <a-select-option v-for="(item, i) in map.showList" :key="i" :value="item.value"
                        >{{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
                <a-form-item label="商品ID">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.productId"
                        @keyup.enter="listData('search')"
                        placeholder="请输入商品编码"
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
            <div class="btn-group" ref="btnGroup">
                <a-button type="primary" v-if="access.content_report_add" v-href="'content/report/add'">
                    <a-icon type="plus"></a-icon>
                    上传试用报告
                </a-button>
                <template v-if="access.content_report_add">
                    <a-popconfirm title="确定导出吗" @confirm="() => handleExport()">
                        <a-button type="primary">
                            <a-icon type="export"></a-icon>
                            导出试用报告
                        </a-button>
                    </a-popconfirm>
                </template>
            </div>
            <a-table
                :columns="columns"
                row-key="id"
                size="middle"
                :loading="loading"
                :scroll="{ x: 1600, y: tableHeight }"
                :data-source="gridList"
                :pagination="pagination"
                @change="handleTableChange"
                bordered
                ref="table"
            >
                <router-link
                    slot="productTitle"
                    slot-scope="text, record"
                    class="_link"
                    :to="`/content/problem/detail/${record.id}`"
                >{{ text }}
                </router-link>
                <template slot="status" slot-scope="text">
                    <span v-if="text === 0">未审核</span>
                    <span v-if="text === 1">审核通过</span>
                    <span v-if="text === 2">审核不通过</span>
                </template>
                <template slot="isShow" slot-scope="text, record">
                    <a-switch
                        size="small"
                        @change="handleStatus(record, text)"
                        :checked="text === 1"
                        :disabled="record.status === 0 || record.status === 2"
                    />
                </template>
                <template slot="action" slot-scope="text, record">
                    <router-link
                        class="_link"
                        :to="`/content/report/detail/${record.id}`"
                        v-if="access.content_report_detail"
                    >
                        查看报告
                    </router-link>
                    <a-divider
                        type="vertical"
                        v-if="access.finance_trial_report && (access.report_review || access.report_anti_audit)"
                    ></a-divider>
                    <template v-if="record.status === 0 && access.report_review">
                        <a class="_link" @click="handlePass(record)">审核通过 </a>
                        <a-divider type="vertical"></a-divider>
                        <a class="_link" @click="handleNoPass(record)">审核不通过 </a>
                    </template>
                    <template v-if="record.status !== 0 && access.report_anti_audit">
                        <a class="_link" @click="handleReview(record)">反审核 </a>
                    </template>
                </template>
            </a-table>
        </div>
        <modal-review ref="review" @finish="listData" />
    </div>
</template>

<script>
import mixinTable from 'common/mixins/table';
import ModalReview from 'views/content/report/detail/modal-review';
import SearchDatepicker from 'common/components/search-datepicker';
import downFile from 'common/util/down-file';

export default {
    name: 'Content',
    components: { SearchDatepicker, ModalReview },
    mixins: [mixinTable],
    data() {
        return {
            map: {
                statusList: [
                    { label: '全部', value: '' },
                    { label: '未审核', value: 0 },
                    { label: '审核通过', value: 1 },
                    { label: '审核未通过', value: 2 }
                ],
                // statusDisplayList: [
                //     { label: '全部', value: '' },
                //     { label: '不展示', value: 0 },
                //     { label: '普通展示', value: 1 },
                //     { label: '精选展示', value: 2 },
                //     { label: '置顶展示', value: 3 }
                // ],
                showList: [
                    { label: '全部', value: '' },
                    { label: '是', value: 1 },
                    { label: '否', value: 0 }
                ]
            },
            // 表头
            columns: [
                {
                    title: '报告ID',
                    dataIndex: 'id'
                },
                {
                    title: '用户ID',
                    dataIndex: 'userId',
                    width: 180
                },
                {
                    title: '用户手机号',
                    dataIndex: 'userMobile',
                    width: 180
                },
                {
                    title: '订单号',
                    dataIndex: 'bigOrderNo',
                    width: 180
                },
                {
                    title: '商品ID',
                    dataIndex: 'productId',
                    width: 180
                },
                {
                    title: '状态',
                    dataIndex: 'status',
                    scopedSlots: { customRender: 'status' },
                    width: 100
                },
                {
                    title: '展示状态',
                    dataIndex: 'isShow',
                    scopedSlots: { customRender: 'isShow' },
                    width: 100
                },
                {
                    title: '创建时间',
                    dataIndex: 'createTime',
                    width: 180
                },
                {
                    title: '审核时间',
                    dataIndex: 'reviewTime',
                    width: 180
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    fixed: 'right',
                    scopedSlots: { customRender: 'action' },
                    width: 250
                }
            ],
            params: {
                userId: this.$route.query.userId || '',
                userMobile: '',
                bigOrderNo: '',
                status: '',
                isShow: '',
                productId: ''
            },
            urls: {
                list: this.$api.reportList
            }
        };
    },
    methods: {
        // 导出
        handleExport() {
            downFile(
                {
                    url: this.$api.exportTrialReport.proxy + this.$api.exportTrialReport.url,
                    params: Object.assign({}, this.params || {}, {
                        pageSize: this.pagination.pageSize,
                        pageNo: this.pagination.current
                    })
                },
                '用户试用报告.csv'
            );

            this.$layer.success('导出成功');
        },
        // 审核通过
        handlePass(obj) {
            this.$confirm({
                title: '审核提示',
                content: '是否审核通过该报告，审核后用户侧可见该报告为审核通过',
                onOk: async () => {
                    const [, err] = await this.$http.awaitTo(
                        this.$http.lock.post(this.$api.reportOperate, {
                            id: obj.id,
                            review: true
                        })
                    );

                    if (err) return;

                    this.listData();

                    this.$layer.success('审核通过！');
                },
                onCancel() {
                }
            });
        },
        // 审核不通过
        handleNoPass(obj) {
            this.$refs.review.onShow(obj.id);
        },
        // 反审核
        handleReview(obj) {
            this.$confirm({
                title: '反审核提示',
                content: '是否对之前的审核结果进行反审核，此操作可能会带来用户投诉，请慎用',
                onOk: async () => {
                    const [, err] = await this.$http.awaitTo(
                        this.$http.lock.post(this.$api.reportOperate, {
                            id: obj.id,
                            back: true
                        })
                    );

                    if (err) return;

                    this.listData();

                    this.$layer.success('反审核通过！');
                },
                onCancel() {
                }
            });
        },
        // 启用，禁用
        async handleStatus(obj, type) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.lock.post(this.$api.reportOperate, {
                    id: obj.id,
                    show: type === 1 ? 0 : 1
                })
            );

            if (err) {
                return;
            }

            obj.show = type === 1 ? 0 : 1;

            this.$layer.success(type === 1 ? '已禁用' : '已启用');
            this.listData();
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
