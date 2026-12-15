<template>
    <div class="phone-template-18 flex-center" :style="boxStyle">
        <div class="about-content page-width flex-between">
            <div class="about-title flex-column">
                <i class="iconfont icon-logo"></i>
                <div class="title-xl">{{ galaxyInfo.title }}</div>
            </div>
            <div v-if="galaxyInfo.desc" class="intro" v-html="galaxyInfo.desc.replace(/\n/g, '<br/>')"></div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'template-18',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    computed: {
        galaxyInfo() {
            return this.list?.[0] || {};
        },
        boxStyle() {
            return {
                background: this.galaxyInfo.backgroundColor
            };
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';
.phone-template-18 {
    width: 100%;
    background-color: #ffffff;
    padding: 80px 0 0;

    .about-title {
        width: 50%;
        .iconfont {
            font-size: 74px;
            color: #e1e1e1;
            margin-bottom: 4px;
        }
    }

    .intro {
        width: 50%;
        font-size: $fs16;
        line-height: 1.5;
        color: rgba($black, 0.7);
    }
}

@media screen and (max-width: 799px) {
    .phone-template-18 {
        padding: 96px 0 0;

        .about-content {
            flex-direction: column;
        }

        .about-title {
            width: 100%;
            .iconfont {
                margin-bottom: 0;
                color: #efefef;
            }

            .title-xl {
                transform: translateY(-44px);
            }
        }

        .intro {
            margin-top: -6px;
            width: 100%;
            font-size: $fs24;
        }
    }
}
</style>
