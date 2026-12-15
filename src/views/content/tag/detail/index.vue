<template>
    <text-box title="标签信息">
        <template slot="title">
            <a-button
                v-if="access.content_tag_edit"
                type="primary"
                v-href="`content/tag/edit/${tagInfo.id}`">
                <a-icon type="edit"></a-icon>
                编辑
            </a-button>
        </template>
        <div class="_cols1">
            <div class="text-item flex-left">
                <span class="name">内容标签名称</span>
                <span class="text">{{ tagInfo.name }}</span>
            </div>
        </div>
        <div class="_cols1">
            <div class="text-item flex-top">
                <span class="name">内容标签概述</span>
                <span class="text">
                    {{ tagInfo.instruction }}
                </span>
            </div>
        </div>
        <div class="_cols1">
            <div class="text-item flex-top">
                <span class="name">内容标签banner图</span>
                <span class="text" v-if="tagInfo.bannerUrl">
                    <media-show :url="tagInfo.bannerUrl" />
                </span>
            </div>
        </div>
        <div class="_cols1">
            <div class="text-item flex-top">
                <span class="name">是否在试用活动专区页展示</span>
                <span class="text" v-if="tagInfo.name">
                    <a-tag color="green" v-if="tagInfo.isShowInTrial === 1">是</a-tag>
                    <a-tag color="red" v-else>否</a-tag>
                </span>
            </div>
        </div>
    </text-box>
</template>

<script>
import mediaShow from 'common/components/media-show';

export default {
    name: 'content-tag-detail',
    components: {
        mediaShow
    },
    data() {
        return {
            tagInfo: {}
        };
    },
    computed: {
        access() {
            return this.$store.state.access || {};
        }
    },
    mounted() {
        this.handleInfo();
    },
    methods: {
        handleClose() {
            const obj = this.$route;
            this.$router.push('/content/tag');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        // 加载详情
        async handleInfo() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.contentTagInfo, {
                    params: { id: this.$route.params.id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.tagInfo = res.data;
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.text-item {
    .image {
        width: 100px;
        height: 100px;
        margin-right: 10px;
    }

    .name {
        width: 240px;
    }
}
</style>
