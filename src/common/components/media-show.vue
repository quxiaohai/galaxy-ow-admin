<template>
    <img alt="" class="image" v-if="mediaType === 'image'" @click="handleMediaPreview" :src="this.url" />
    <div class="video-warp flex-center" v-else-if="mediaType === 'video'">
        <video :src="this.url" :poster="poster" @click="handleMediaPreview" class="video" preload="auto">
            Your browser does not support the video tag.
        </video>
        <span class="tag">视频</span>
    </div>
    <div v-else-if="mediaType === 'other'" class="name-box">
        <a-icon class="icon-file" type="file" />
    </div>
</template>

<script>
import mediaFileType from 'common/util/media-file-type';
import { getFileType } from 'common/util/utils';
import base64 from 'lib/str/base64';
export default {
    name: 'media-show',
    props: {
        url: {
            type: String
        },
        // 仅显示图片
        onlyImage: {
            type: Boolean,
            default: false
        },
        list: {
            type: Array,
            default() {
                return [];
            }
        },
        preview: {
            type: Boolean,
            default: true
        }
    },
    computed: {
        mediaType() {
            return mediaFileType(this.url);
        },
        poster() {
            if (this.mediaType === 'video') {
                return this.getThumbnailImg(this.url);
            }
            return '';
        },
        getUrl() {
            if (this.mediaType === 'image') {
                return this.errorUrl || this.url;
            } else if (this.mediaType === 'other') {
                return this.$global.imgApi.video;
            } else if (this.mediaType === 'video') {
                return this.poster;
            }

            return this.url;
        },
        mediaSuix() {
            return getFileType(this.url || '');
        }
    },
    methods: {
        handleMediaPreview() {
            if (!this.preview) {
                return false;
            }

            if (this.list.length > 0) {
                const sources = [];
                this.list.forEach(url => {
                    const type = mediaFileType(url);
                    if (type === 'video') {
                        sources.push({
                            url,
                            type,
                            poster: this.getThumbnailImg(url)
                        });
                    } else {
                        sources.push({ url, type });
                    }
                });
                this.$preview.media({
                    sources,
                    current: sources.findIndex(r => r.url === this.url)
                });
            } else {
                this.$preview.media([
                    {
                        url: this.url,
                        type: this.mediaType
                    }
                ]);
            }
        },
        /// 解析地址，看是否需要显示缩略图
        getThumbnailImg(url) {
            const def = this.$global.imgApi.video;
            if (!url) return def;
            const sign = 'thumbnailUrl=';
            const key = url.indexOf(sign);
            if (key > -1) {
                const array = url.split(sign);
                let value = array[1];
                let other = value.indexOf('&');
                if (other > -1) value = value.slice(0, other);
                return base64.decode(value);
            } else {
                return def;
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.video-warp {
    position: relative;
    max-width: 100%;
    max-height: 100%;

    .tag {
        background-color: $red;
        color: $c1;
        padding: 0 4px;
        font-size: $fs12;
        position: absolute;
        right: 0;
        top: 0;
        line-height: 14px;
        border-radius: 0 0 0 7px;
    }
}

.video {
    max-width: 100%;
    max-height: 100%;
}

.image {
    max-width: 100%;
    max-height: 100%;
    cursor: pointer;
    object-fit: cover;
}

.name-box {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    .icon-file {
        font-size: 50px;
    }
}
</style>
