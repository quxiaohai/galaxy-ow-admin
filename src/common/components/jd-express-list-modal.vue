<template>
    <a-modal
        title="快递信息"
        cancelText="关闭"
        :visible="visible"
        width="800px"
        centered
        @ok="visible = false"
        @cancel="visible = false">
        <a-spin :spinning="loading">
            <ul class="express-list" v-if="expressList.length">
                <li
                    class="item flex-top"
                    :class="{ first: i === 0, last: expressList.length === i + 1 }"
                    v-for="(item, i) in expressList"
                    :key="i"
                >
                    <span class="time">{{ item.operationTime }}</span>
                    <span class="text">{{ item.categoryName }}</span>
                    <span class="info">{{ item.operationRemark }}</span>
                </li>
            </ul>
            <div class="flex-center" v-else-if="!loading">暂无轨迹信息</div>
        </a-spin>
    </a-modal>
</template>

<script>
export default {
    name: 'jd-express-list-modal',
    data() {
        return {
            visible: false,
            loading: false,
            expressList: []
        };
    },
    methods: {
        onShow(recycleExpressNo) {
            this.loading = true;
            this.visible = true;
            this.expressList = [];
            this.loadExpressList(recycleExpressNo);
        },
        async loadExpressList(recycleExpressNo) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.queryJdExpressInfo, {
                    params: { waybillCode: recycleExpressNo }
                })
            );

            this.loading = false;

            this.expressList = res.data?.traceDetails || [];
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.express-list {
    padding-bottom: 40px;
    max-height: 70vh;
    overflow: auto;

    .item {
        font-size: $fs14;
        color: $gray-light;
        padding-bottom: 16px;
        padding-left: 20px;
        position: relative;
        text-align: left;

        &:before {
            content: '';
            width: 2px;
            height: 100%;
            background-color: rgba($page-bg, 0.4);
            position: absolute;
            left: 3px;
            top: 0;
        }

        &:after {
            content: '';
            width: 8px;
            height: 8px;
            background-color: $page-bg;
            border-radius: 8px;
            position: absolute;
            left: 0;
            top: 5px;
        }
    }

    .time {
        width: 170px;
        font-weight: 500;
    }

    .text {
        width: 80px;
        @extend %ellipsis-basic;
    }

    .info {
        max-width: 400px;
        word-break: break-word;
        line-height: 20px;
    }

    .last {
        &:before {
            height: 8px;
        }
    }

    .first {
        color: $gray-dark;

        &:before {
            top: 5px;
        }

        &:after {
            background-color: $blue;
        }
    }
}
</style>
