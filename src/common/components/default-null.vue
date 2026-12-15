<template>
    <div class="module-null">
        <div v-if="type === 'share'" class="share-img"></div>
        <div v-else class="img"></div>
        <div class="text">{{ textMap[type] || text }}</div>
    </div>
</template>

<script>
export default {
    name: 'module-null',
    props: {
        type: String,
        text: {
            type: String,
            default: '暂无数据~'
        }
    },
    data() {
        return {
            textMap: {
                product: '当前页面无产品原型，产品原型预览，请将Axure导出原型后以zip格式进行压缩后再上传',
                interaction: '当前页面无交互稿，建议交互稿为PDF格式的文件',
                design: '当前页面无设计稿，请通过sketch插件进行设计稿上传',
                test: '当前页面无测试相关文档',
                repository: '支持 word、excel、ppt、pdf、图片 等办公文件批量上传及预览，开始上传第一个文件吧'
            }
        };
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static.scss";

.module-null {
    margin: 0 auto;
    text-align: center;
    width: 408px;

    .img {
        width: 96px;
        height: 87px;
        background: url("../../../assets/images/not-data.png") no-repeat;
        background-size: 100%;
        margin: 0 auto;
    }

    .share-img {
        width: 76px;
        height: 98px;
        background: url("../../../assets/images/fail.png") no-repeat;
        background-size: 100%;
        margin: 0 auto;
    }

    .text {
        font-size: 16px;
        font-weight: 500;
        color: $gray;
        line-height: 28px;
        padding-top: 50px;
        word-break: break-word;
        width: 100%;

    }
}
</style>
