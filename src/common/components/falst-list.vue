<template>
    <div class="nl-fast-list">
        <div class="compont-wrap">
            <slot name="content" :gridList="tableList" />
        </div>
        <!--    加载更多    -->
        <template v-if="loadingStatus === 1">
            <div class="bottom-box">
                正在加载...
            </div>
        </template>
        <!--    没有更多了    -->
        <template v-if="loadingStatus === 2">
            <div class="bottom-box">
                -没有更多了-
            </div>
        </template>
        <!--    列表为空提示    -->
        <template v-if="loadingStatus === 3">
            <div class="bottom-box">暂未找到相关数据~</div>
        </template>
    </div>
</template>

<script>
import { isFunction } from 'lib/util/dataType';
export default {
    name: 'fast-list',
    props: {
        /// 请求地址
        url: Object,
        /// 请求参数
        params: Object,
        /// 进入即请求
        enterLoaded: {
            type: Boolean,
            default: true
        },
        /// 页面大小
        pageSize: {
            type: Number,
            default: 5
        },
        /// 是否分页
        pagination: {
            type: Boolean,
            default: true
        },
        /// extra额外参数
        extra: Object,
        /// 为空文案
        emptyText: String,
        /// 数据处理
        handler: Function
    },
    data() {
        return {
            tableList: [],
            init: false,
            loading: false,
            refresherTriggered: false,
            page: {
                pageNo: 1,
                pageSize: this.pageSize,
                count: 0
            }
        };
    },
    computed: {
        // 加载状态，1-正在加载中，2-没有更多了，3-空提示
        loadingStatus() {
            if (!this.init) {
                return 1;
            } else if (!this.tableList.length) {
                return 3;
            } else {
                return this.page.count > this.tableList.length ? 1 : 2;
            }
        }
    },
    mounted() {
        if (this.enterLoaded) this.load(true);
        window.addEventListener('scroll', this.scroll);
    },
    beforeDestroy() {
        window.removeEventListener('scroll', this.scroll);
    },
    methods: {
        /// 加载数据
        load(refresh, callback) {
            if (this.loading) return;
            if (this.loadingStatus !== 1 && !refresh) return;
            this.loading = true;
            if (refresh) this.page.pageNo = 1;
            const page = this.pagination ? this.page : {};
            const params = { ...this.params, ...page };
            this.page.pageNo = this.page.pageNo + 1;
            this.$http
                .get(this.url, { params: params })
                .then(res => {
                    if (this.pagination) {
                        const data = res.data || {};
                        const list = this.handler ? this.handler(data.list || []) : data.list || [];

                        this.page.count = data.count;
                        if (refresh) {
                            this.tableList = list;
                            if (this.refresherTriggered) this.refresherTriggered = false;
                        } else {
                            this.tableList = this.tableList.concat(list);
                        }
                    } else {
                        const list = this.handler ? this.handler(res.data || []) : res.data || [];
                        this.tableList = list;
                        if (this.refresherTriggered) this.refresherTriggered = false;
                    }
                    if (isFunction(callback)) callback(res);
                })
                .finally(() => {
                    this.init = true;
                    this.loading = false;
                });
        },
        /// 滚动到底部
        lower() {
            this.load();
        },
        /// 下拉刷新
        refresh() {
            this.refresherTriggered = true;
            this.load(true);
        },
        /// 变更某一行的数据
        update(index, value) {
            this.$set(this.tableList, index, value);
        },
        /// 滚动
        scroll() {
            const scrollTop = document.documentElement.scrollTop;
            const fullHeight = this.$el.clientHeight - 100;
            const screenHeight = window.screen.availHeight;
            if (scrollTop + screenHeight >= fullHeight) {
                this.lower();
            }
        }
    }
};
</script>

<style lang="scss">
@import 'common/style/_variable';

.nl-fast-list {
    .loading-box {
        padding-top: 20px;
        padding-bottom: 60px;
    }
    .bottom-box {
        padding: 20px;
        font-size: 14px;
        color: #999;
        text-align: center;
    }
    .compont-wrap {
        overflow: hidden;
    }
}
</style>
