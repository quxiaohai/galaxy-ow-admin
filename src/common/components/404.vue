<template>
    <div class="module-404">
        <img class="img" src="../../../assets/images/404.jpg" alt=""/>
        <div class="text">您访问的页面不存在</div>
    </div>
</template>

<script>
export default {
    name: 'module-404'
};
</script>

<style lang="scss" scoped>
@import "common/style/static.scss";

.module-404 {
    text-align: center;
    width: 396px;
    margin: 0 auto;

    .img {
        width: 396px;
        height: 335px;
    }

    .text {
        padding-top: 38px;
        font-size: 12px;
        color: $gray-light;
    }
}
</style>