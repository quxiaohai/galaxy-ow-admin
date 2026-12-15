<template>
    <loading :visible="!bannerInfo || !bannerInfo.mediaUrl" :style="boxStyle" class="phone-template-1">
        <div class="content flex-column" v-if="bannerInfo">
            <div class="title-xl" v-html="bannerInfo.title.replace(/\n/g, '<br/>')"></div>
            <div v-if="bannerInfo.desc" v-html="bannerInfo.desc.replace(/\n/g, '<br/>')" class="intro"></div>
        </div>
        <media-show v-if="bannerInfo" :url="bannerInfo.mediaUrl" />
    </loading>
</template>

<script>
import mediaShow from 'common/components/media-show';
import loading from 'common/components/loading';

export default {
    name: 'template-1',
    components: { mediaShow, loading },
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    computed: {
        bannerInfo() {
            return this.list?.[0];
        },
        boxStyle() {
            if (this.bannerInfo) {
                return {
                    background: this.bannerInfo.backgroundColor,
                    '--aspect-ratio':
                        this.bannerInfo.desktopHeight > 0 ? `1920 / ${this.bannerInfo.desktopHeight}` : '1920 / 640',
                    '--mb-aspect-ratio':
                        this.bannerInfo.mobileHeight > 0 ? `750 / ${this.bannerInfo.mobileHeight}` : '750 / 1000'
                };
            }
            return null;
        }
    }
};
</script>

<style lang="scss">
@import 'common/style/device-static';

.phone-template-1 {
    width: 100%;
    position: relative;
    aspect-ratio: var(--aspect-ratio);

    .content {
        max-width: $page-width;
        @include center;
        width: 100%;
        gap: 32px;
        align-items: flex-start;
    }

    .title-xl {
        color: $white;
        line-height: 1.333;
    }

    .intro {
        color: rgba($white, 0.7);
        line-height: 1.5;
        margin-top: -18px;
        font-size: 16px;
    }
}

@media screen and (max-width: 799px) {
    .main-banner {
        width: 100%;
        position: relative;
        aspect-ratio: 750 / 500;

        .content {
            gap: 32px;
            left: 0;
            bottom: 0;
            top: auto;
            transform: translate3d(0, 0, 0);
            padding: 40px;
        }

        .title-xl {
            font-size: $fs48;
        }
    }
}
</style>
