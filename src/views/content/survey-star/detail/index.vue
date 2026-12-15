<template>
    <div class="m-views-problem-detail">
        <text-box>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name long">问卷原始路径</span>
                    <span class="text">{{ surveyInfo.originalUrl }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name long">是否需要登录</span>
                    <span class="text">{{ surveyInfo.loginFlag === 1 ? '是' : '否' }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">备注</span>
                    <span class="text">{{ surveyInfo.remark }}</span>
                </div>
            </div>
        </text-box>
    </div>
</template>

<script>
export default {
    name: 'survey-detail',
    data() {
        return {
            surveyInfo: {}
        };
    },
    mounted() {
        this.loadSurveyInfo();
    },
    methods: {
        handleClose() {
            const obj = this.$route;
            this.$router.push('/content/survey-star');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        async loadSurveyInfo() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.getQuestionnaireStarInfo, {
                    params: { id: this.$route.params.id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.surveyInfo = res.data;
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";
</style>
