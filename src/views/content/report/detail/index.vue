<template>
    <div class="m-views-problem-detail">
        <text-box class="content-box">
            <div class="_cols2 flex-between">
                <div class="text-item flex-top">
                    <span class="name">审核状态</span>
                    <span class="text">{{ statusMap[reportInfo.status] }}</span>
                </div>
                <div class="text-item flex-top">
                    <span class="name">精选状态</span>
                    <span class="text">{{ statusDisplay[reportInfo.statusDisplay] }}</span>
                </div>
            </div>
            <div class="_cols3 flex-left">
                <div class="text-item flex-top">
                    <span class="name">用户ID</span>
                    <span class="text">{{ reportInfo.userId }}</span>
                </div>
                <div class="text-item flex-top">
                    <span class="name">手机号</span>
                    <span class="text">{{ reportInfo.userMobile }}</span>
                </div>
                <div class="text-item flex-top">
                    <span class="name">订单号</span>
                    <span class="text">{{ reportInfo.bigOrderNo }}</span>
                </div>
            </div>
            <div class="_cols3 flex-left">
                <div class="text-item flex-top">
                    <span class="name">上传时间</span>
                    <span class="text">{{ reportInfo.createTime }}</span>
                </div>
                <div class="text-item flex-top">
                    <span class="name">活动ID</span>
                    <span class="text">{{ reportInfo.tableId }}</span>
                </div>
                <div class="text-item flex-top">
                    <span class="name">商品ID</span>
                    <span class="text">{{ reportInfo.productId }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">图片/视频</span>
                    <ul class="text flex pictures">
                        <li class="image" v-for="(item, i) in reportInfo.pictureUrls" :key="i">
                            <media-show :url="item" :list="reportInfo.pictureUrls" />
                        </li>
                    </ul>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">其他社媒平台发布链接</span>
                    <span class="text">{{ reportInfo.otherPlatformUrl }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">截图</span>
                    <ul class="text flex pictures">
                        <li class="image" v-for="(item, i) in reportInfo.screenshotUrls" :key="i">
                            <media-show :url="item" :list="reportInfo.screenshotUrls" />
                        </li>
                    </ul>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">试用标题</span>
                    <span class="text">{{ reportInfo.title }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">内容</span>
                    <span class="text content">{{ reportInfo.content }}</span>
                </div>
            </div>
            <div class="_cols1" v-if="reportInfo.status === 2">
                <div class="text-item flex-top">
                    <span class="name">审核不通过原因</span>
                    <span class="text">{{ reportInfo.reviewRecord }}</span>
                </div>
            </div>
        </text-box>
        <div class="footer-info flex-center">
            <template v-if="reportInfo.status === 0">
                <a-button type="primary" @click="handlePass(reportInfo)">审核通过</a-button>
                <a-button class="_reset" @click="handleNoReview(reportInfo)">审核不通过</a-button>
            </template>
            <template v-if="reportInfo.status === 1">
                <template v-if="reportInfo.type === 1">
                    <a-button v-if="reportInfo.sort !== 0" type="primary" @click="handleSort(reportInfo,false)">
                        取消置顶
                    </a-button>
                    <a-button v-else type="primary" @click="handleSort(reportInfo,true)">置顶</a-button>
                </template>
                <template v-if="reportInfo.sort === 0">
                    <a-button v-if="reportInfo.type === 1" type="primary" @click="handleSelect(reportInfo,true)">加精
                    </a-button>
                    <a-button v-if="reportInfo.type === 2" type="primary" @click="handleSelect(reportInfo,false)">
                        取消加精
                    </a-button>
                </template>
                <a-button class="_reset" @click="handleReview(reportInfo)">反审核</a-button>
            </template>
            <template v-if="reportInfo.status === 2">
                <a-button class="_reset" @click="handleReview(reportInfo)">反审核</a-button>
            </template>
            <template v-if="reportInfo.status === 1">
                <a-button v-if="reportInfo.isShow === 0" type="primary" @click="handleShow(reportInfo,0)">展示
                </a-button>
                <a-button v-if="reportInfo.isShow === 1" class="_reset" @click="handleShow(reportInfo,1)">不展示
                </a-button>
            </template>
            <a-button type="primary" @click="handleNextReport(reportInfo)">下一篇</a-button>
            <a-button type="primary" @click="handleNext(reportInfo)">下一篇待审核</a-button>
        </div>
        <modal-review ref="review" @finish="loadReportInfo" />
    </div>
</template>

<script>
import ModalReview from 'views/content/report/detail/modal-review';
import MediaShow from 'common/components/media-show';

export default {
    name: 'report-detail',
    components: { MediaShow, ModalReview },
    data() {
        return {
            nextId: '', // 下一篇报告ID
            reportInfo: {},
            statusMap: {
                0: '未审核',
                1: '审核通过',
                2: '审核不通过'
            },
            statusDisplay: {
                0: '不展示',
                1: '普通报告',
                2: '精选报告',
                3: '置顶报告'
            }
        };
    },

    mounted() {
        this.loadReportInfo();
    },
    methods: {
        handleClose() {
            const obj = this.$route;
            this.$router.push('/content/report');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        // 获取详情
        async loadReportInfo() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.reportInfo, {
                    params: { id: this.$route.params.id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.reportInfo = res.data;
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

                    this.loadReportInfo();

                    this.$layer.success('审核通过！');
                },
                onCancel() {
                }
            });
        },
        // 审核不通过
        handleNoReview(obj) {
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

                    this.$layer.success('反审核通过！');
                    this.loadReportInfo();
                },
                onCancel() {
                }
            });
        },
        // 置顶
        handleSort(obj, type) {
            this.$confirm({
                title: type === true ? '置顶操作' : '取消置顶',
                content: type === true ? '试用报告置顶后，该报告将优先于其他普通报告展示' : '取消后，该报告将按照正常逻辑进行展示',
                onOk: async () => {
                    const [res, err] = await this.$http.awaitTo(
                        this.$http.lock.post(this.$api.reportOperate, {
                            id: obj.id,
                            sort: type
                        })
                    );

                    if (err) {
                        return;
                    }

                    this.$layer.success('设置成功');
                    this.loadReportInfo();
                },
                onCancel() {
                }
            });
        },
        //  加精
        handleSelect(obj, type) {
            this.$confirm({
                title: type === true ? '加精操作' : '取消加精',
                content: type === true ? '试用报告加精后，该报告将优先于其他普通报告展示' : '取消后，该报告将按照正常逻辑进行展示',
                onOk: async () => {
                    const [res, err] = await this.$http.awaitTo(
                        this.$http.lock.post(this.$api.reportOperate, {
                            id: obj.id,
                            select: type
                        })
                    );

                    if (err) {
                        return;
                    }

                    this.$layer.success('设置成功');
                    this.loadReportInfo();
                },
                onCancel() {
                }
            });
        },
        // 是否展示
        async handleShow(obj, type) {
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

            this.$layer.success(type === 1 ? '已取消展示' : '已展示');
            this.loadReportInfo();
        },
        // 下一篇待审核报告
        async handleNext() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.getNextReportInfo, {
                    params: { reportId: this.$route.params.id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.nextId = res.data;
            this.$router.replace({
                path: `/content/report/detail/${this.nextId}`
            });
        },
        // 下一篇待审核报告
        async handleNextReport() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.getNextReport, {
                    params: { reportId: this.$route.params.id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.nextId = res.data;
            this.$router.replace({
                path: `/content/report/detail/${this.nextId}`
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.pictures {
    flex-wrap: wrap;

    .image {
        width: 104px;
        height: 104px;
        margin-right: 16px;
        margin-bottom: 16px;
        border: 1px solid $white-light;
        cursor: pointer;
        object-fit: cover;
        overflow: hidden;
    }
}

.content-box {
    margin-bottom: 80px;
}

.content {
    white-space: pre-line;
}

.footer-info {
    position: absolute;
    width: 100%;
    bottom: 0;
    right: 0;
    background-color: $c1;
    box-shadow: 0px -3px 8px 0px rgba(0, 0, 0, 0.1);
    height: 80px;
    z-index: 9;

    .ant-btn {
        margin: 0 4px;
    }
}
</style>
