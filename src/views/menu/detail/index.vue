<template>
    <div class="m-views-news-detail">
        <text-box title="推送信息">
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">产品类型</span>
                    <span class="text">{{ newsInfo.productPids }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">通知形式</span>
                    <span class="text">{{ pushChannelMap[newsInfo.pushChannel] }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">发送时间</span>
                    <span class="text">{{ newsInfo.pushTime }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">是否启用</span>
                    <span class="text">{{ newsInfo.status === 1 ? '启用' : '禁用' }}</span>
                </div>
            </div>
        </text-box>
        <text-box title="推送形式">
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name long">消息跳转页面</span>
                    <span class="text">{{ map.pageTypeMap[newsInfo.pageType] }}</span>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name long">落地页路径</span>
                    <span class="text">{{ newsInfo.pageUrl }}</span>
                </div>
            </div>
        </text-box>
        <text-box title="推送内容">
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">消息主图</span>
                    <div class="text _cols3 flex-between-top">
                        <div>
                            <div class="name">中文简体</div>
                            <span class="image">
                                <media-show :url="newsInfo.msgPictureCn" />
                            </span>
                        </div>
                        <div>
                            <div class="name">中文繁体</div>
                            <span class="image" v-if="newsInfo.msgPictureTc">
                                <media-show :url="newsInfo.msgPictureTc" />
                            </span>
                        </div>
                        <div>
                            <div class="name">英语</div>
                            <span class="image" v-if="newsInfo.msgPictureEn">
                                <media-show :url="newsInfo.msgPictureEn" />
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="_cols1">
                <div class="text-item flex-top">
                    <span class="name">消息内容</span>
                    <div style="flex:1">
                        <div class="nl-normal-table">
                            <table>
                                <thead>
                                    <th class="title">语言</th>
                                    <th class="title">标题</th>
                                    <th class="title">内容</th>
                                </thead>
                                <tr>
                                    <td>中文简体</td>
                                    <td>{{ newsInfo.msgTitleCn }}</td>
                                    <td>{{ newsInfo.msgContentCn }}</td>
                                </tr>
                                <tr>
                                    <td>中文繁体</td>
                                    <td>{{ newsInfo.msgTitleTc || '/' }}</td>
                                    <td>{{ newsInfo.msgContentTc || '/' }}</td>
                                </tr>
                                <tr>
                                    <td>英语</td>
                                    <td>{{ newsInfo.msgTitleEn || '/' }}</td>
                                    <td>{{ newsInfo.msgContentEn || '/' }}</td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </text-box>
    </div>
</template>

<script>
import MediaShow from 'common/components/media-show';
export default {
    name: 'problem-detail',
    components: { MediaShow },
    data() {
        return {
            newsInfo: {},
            pushChannelMap: {
                1: '活动消息'
            },
            map: {
                pageTypeList: [],
                pageTypeMap: []
            }
        };
    },

    mounted() {
        this.loadPageTypeList();
        this.loadNewsInfo();
    },

    methods: {
        // 加载资源列表
        async loadPageTypeList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.systemGetConf, { params: { type: 11 } })
            );

            if (err) {
                return;
            }

            this.map.pageTypeList = res.data.map(r => {
                const code = Number(r.code);
                const result = {
                    label: r.name,
                    value: code
                };
                this.map.pageTypeMap[code] = r.name;
                return result;
            });
        },
        handleClose() {
            const obj = this.$route;
            this.$router.push('/news');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        async loadNewsInfo() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.newsList, {
                    params: { id: this.$route.params.id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.newsInfo = res.data?.list[0];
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
