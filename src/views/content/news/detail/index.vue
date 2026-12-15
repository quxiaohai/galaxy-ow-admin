<template>
    <div class="m-views-problem-detail">
        <text-box>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">标题</span>
                    <span class="text">{{newsInfo.title }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">内容</span>
                    <p class="text rich" v-html="newsInfo.content"></p>
                </div>
            </div>
        </text-box>
    </div>
</template>

<script>
    export default {
        name: 'news-detail',
        data() {
            return {
                newsInfo: {}
            };
        },

        mounted() {
            this.loadNewsInfo();
        },

        methods: {
            handleClose() {
                const obj = this.$route;
                this.$router.push('/content/news');
                setTimeout(() => {
                    this.$store.commit('delTab', obj);
                }, 200);
            },
            async loadNewsInfo() {
                const [res, err] = await this.$http.awaitTo(
                    this.$http.wait.get(this.$api.newsInfo, {
                        params: {id: this.$route.params.id}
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
    @import "common/style/static";
</style>
