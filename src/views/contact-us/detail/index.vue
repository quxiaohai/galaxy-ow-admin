<template>
    <div class="m-views-news-detail">
        <text-box title="联系我们-详情">
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">电子邮箱</span>
                    <span class="text">{{ newsInfo.email }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">联系电话</span>
                    <span class="text">{{ newsInfo.mobile }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">公司地址</span>
                    <span class="text">{{ newsInfo.companyAddress }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">在线留言</span>
                    <span class="text">{{ newsInfo.content }}</span>
                </div>
            </div>
        </text-box>
    </div>
</template>

<script>
export default {
    name: 'contact-us-detail',
    data() {
        return {
            newsInfo: {}
        };
    },

    mounted() {
        this.loadContactInfo();
    },

    methods: {
        handleClose() {
            const obj = this.$route;
            this.$router.push('/contact-us');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        async loadContactInfo() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.contactInfo, {
                    params: { id: this.$route.params.id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.newsInfo = res.data;
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
.image {
    width: 104px;
    height: 104px;
    cursor: pointer;
}
</style>
