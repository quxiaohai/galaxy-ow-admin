<template>
    <loading :visible="!info || !info.mediaUrl" :style="boxStyle" class="phone-template-27">
        <div class="page-width" v-if="info">
            <media-show :url="info.mediaUrl" />
        </div>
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
        info() {
            return this.list?.[0];
        },
        boxStyle() {
            if (this.info) {
                return {
                    background: this.info.backgroundColor,
                    '--aspect-ratio': this.info.desktopHeight > 0 ? `1280 / ${this.info.desktopHeight}` : '1280 / 640',
                    '--mb-aspect-ratio': this.info.mobileHeight > 0 ? `670 / ${this.info.mobileHeight}` : '670 / 450'
                };
            }
            return null;
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-27 {
    padding: 80px 0 0;

    .media-wrap {
        width: 100%;
        height: 100%;
        aspect-ratio: var(--aspect-ratio);

        .media {
            width: 100%;
            height: 100%;
        }
        :deep .play-button {
            width: 100px;
            height: 100px;
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-27 {
        padding: 50px 0 0;

        .media-wrap {
            aspect-ratio: var(--mb-aspect-ratio);

            :deep .play-button {
                width: 80px;
                height: 80px;
            }
        }
    }
}
</style>
