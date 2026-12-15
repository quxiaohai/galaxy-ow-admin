<template>
    <div class="material-list-item">
        <div class="table-content">
            <div
                class="table-item"
                v-for="record in gridList"
                :key="record.id"
                :class="{ selected: !!selectMap[record.id] }"
            >
                <div class="compress" v-if="isAlreadyCompress(record)">已压缩</div>
                <div class="image-cover">
                    <img :src="getIsVideo(record) ? record.frontUrl : record.resourceUrl" alt=""/>
                </div>
                <!--                -->
                <div class="name" :title="record.name">
                    {{ record.name }}
                </div>
                <div class="file-info flex-left">
                    {{ getFileType(record.resourceUrl).toLocaleUpperCase() }} / {{ getImageSize(record.size) }}s
                    <template v-if="record.type === MATERIAL_TYPE.img">/ {{
                            getImageWidth(record.resourceUrl)
                        }}
                    </template>
                </div>
                <div class="action flex-right">
                    <span
                        class="_link mr-5"
                        v-if="record.type === MATERIAL_TYPE.img"
                        @click="handleClipImage(record)">
                        裁图
                    </span>
                    <span
                        class="_link mr-5"
                        v-if="isCanCompress(record)"
                        @click="handleImageToWebp(record)">
                        压缩
                    </span>
                </div>
                <a-checkbox
                    class="checkbox pl-20"
                    :value="record.id"
                    :title="record.name"
                    :disabled="(!selectMap[record.id] && cannextSelect && multiple > 1) || isCanSelect(record)"/>
                <!--                -->
                <span class="sort-box" v-if="selectMap[record.id]">
                    {{ selectMap[record.id] }}
                </span>
            </div>
        </div>
    </div>
</template>

<script>
import { MATERIAL_TYPE } from 'common/util/enum-map';
import base64 from 'lib/str/base64';
import { imageToWebp, clipImage, getImageWidth, getImageSize } from 'lib/util/image';
import { getFileType } from 'common/util/utils';

export default {
    name: 'material-select-list',
    inject: ['tableCustom'],
    props: {
        gridList: Array,
        current: Object,
        groupList: Array,
        /// 最多选几个
        multiple: {
            type: Number,
            default: 1
        },
        /// 类型，img, both, video
        type: {
            type: String,
            default: 'both'
        }
    },
    data() {
        this.MATERIAL_TYPE = MATERIAL_TYPE;
        return {};
    },
    computed: {
        /// 当前选中数量
        selectNumber() {
            return this.tableCustom.selectedRows?.length;
        },
        /// 是否可以继续选择
        cannextSelect() {
            return this.selectNumber >= this.multiple;
        },
        /// 当前选中的map
        selectMap() {
            const rows = this.tableCustom.selectedRows || [];
            let map = {};
            rows.forEach((id, i) => (map[id] = i + 1));
            return map;
        }
    },
    methods: {
        // 是否可以压缩
        isCanCompress(obj) {
            return obj.type === MATERIAL_TYPE.img && !/.webp|.gif/.test(obj.resourceUrl);
        },
        // 是否已经压缩
        isAlreadyCompress(obj) {
            return obj.type === MATERIAL_TYPE.img && /.webp/.test(obj.resourceUrl) && obj.resourceUrl?.includes('jpg_url=');
        },
        /// 获取是否是video
        getIsVideo(record) {
            return record.type === MATERIAL_TYPE.video;
        },
        /// 预览素材
        previewMaterial(material) {
            this.$preview.media([
                { url: material.resourceUrl, type: material.type === MATERIAL_TYPE.video ? 'video' : 'image' }
            ]);
        },
        /// 转成WEBP
        async handleImageToWebp(material) {
            const { type, msg, data, size, base64Image } = await imageToWebp(material.resourceUrl);
            if (type === '0') {
                return this.$layer.toast(msg);
            }
            let imgUrl =
                data?.url +
                `?size=${base64Image.width}-${base64Image.height}&jpg_url=${base64.encode(data?.thumbnailUrl)}`;

            /// 保存
            const params = [
                {
                    frontUrl: data?.thumbnailUrl,
                    groupId: material.groupId,
                    name: material.name.replace(/\.(png|jpg|jpeg)/, '.webp'),
                    resourceUrl: imgUrl,
                    size: size || material.size,
                    type: MATERIAL_TYPE.img,
                    createTime: material.createTime
                }
            ];
            this.submitMaterial(params, '正在生成...');
        },
        /// 裁剪图片
        async handleClipImage(material) {
            const { type, msg, data, size, base64Image } = await clipImage(material.resourceUrl);
            if (type === '0') {
                return msg && this.$layer.toast(msg);
            }

            let imgUrl = data?.url + `?size=${base64Image.width}-${base64Image.height}`;
            if (base64Image.suffix === 'webp') {
                imgUrl += `&jpg_url=${base64.encode(data?.thumbnailUrl)}`;
            }

            /// 保存
            const params = [
                {
                    frontUrl: data?.thumbnailUrl,
                    groupId: material.groupId,
                    name: 'clip-' + material.name,
                    resourceUrl: imgUrl,
                    size: size || material.size,
                    type: MATERIAL_TYPE.img,
                    createTime: material.createTime
                }
            ];
            this.submitMaterial(params, '正在保存...');
        },
        submitMaterial(params, wait) {
            this.$http.post(this.$api.materialAddList, params, { wait }).then(() => {
                this.$emit('refresh');
                this.$layer.toast('添加成功');
            });
        },
        // 获取当前选项是否可选
        isCanSelect(record) {
            if (this.type === 'both') {
                return false;
            } else if (this.type === 'img' && record.type === MATERIAL_TYPE.img) {
                return false;
            } else if (this.type === 'video' && record.type === MATERIAL_TYPE.video) {
                return false;
            } else {
                return true;
            }
        },
        getImageWidth,
        getImageSize,
        getFileType
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/_variable.scss';

.material-list-item {
    .table-item {
        position: relative;
        display: inline-block;
        width: 196px;
        height: 230px;
        margin-right: 15px;
        margin-bottom: 15px;
        border: 1px solid #eee;
        vertical-align: top;
        overflow: hidden;

        .compress {
            font-size: 12px;
            background-color: rgba($blue, 0.8);
            color: $c1;
            padding: 2px 8px;
            position: absolute;
            left: 0;
            top: 0;
            z-index: 10;
            border-radius: 0 0 10px 0;
        }

        &:nth-child(3n) {
            margin-right: 0;
        }

        &.selected {
            border-color: $blue;

            &:before {
                content: '';
                position: absolute;
                top: -30px;
                right: -30px;
                width: 0;
                height: 0;
                border-style: solid;
                border-width: 30px;
                border-top-color: $blue;
                border-left-color: transparent;
                border-right-color: transparent;
                border-bottom-color: transparent;
                transform: rotate(225deg);
                z-index: 8;
            }

            &:after {
                content: '';
                position: absolute;
                top: 5px;
                right: 5px;
                width: 15px;
                height: 15px;
                background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAAAXNSR0IArs4c6QAAARlJREFUSEvt1bFOAkEQxvHv/xAUdnY8BC9iY2VhLLCxsuLorAyExlhY0fg6VoaGxzBUYy45zHoux9zeLSTC1bvzu5md2UVH+jiSqzN8sMr/71KbWSFpLOkTGJVlzZ5xhU6CMxwCq6xwBJ0CZfb5Mm5Cs8H70CywB+0d9qK/YDO7kDQAPlJukTZoHbYKfAeu2uBt0R/YzC4lrQNsCVx78BS0nnE5X+GgvwE3TXgq+qe5IoFegLsY3gWNdnUk4AK4D/Gu6M5xigR+Bh7KDX2gjXMcAZ4kbWp9UABTTxPW1zQ+EhE83J+Mum6uHXgn1AVX5zqXtG2wV+A2pbzhHvd7bGaPkr6AWVfUnXEfUKvmygFuY7pL3fdPnB78DRAggx9G7P3kAAAAAElFTkSuQmCC');
                background-size: 100% 100%;
                z-index: 10;
            }
        }

        .image-cover {
            width: 196px;
            height: 160px;
            cursor: pointer;
            overflow: hidden;
            background-color: $white-light;
            position: relative;

            img {
                width: 100%;
                height: 100%;
                object-fit: contain;
            }
        }

        .name {
            padding: 5px 10px 0;
            width: 100%;
            white-space: nowrap;
            text-overflow: ellipsis;
            overflow: hidden;
            color: $c0;
            font-size: 14px;
        }

        .file-info {
            font-size: 12px;
            color: $gray-light;
            padding-left: 10px;
        }

        .action {
            opacity: 0;
            transition: all 0.5s;
            position: relative;
            z-index: 10;
            line-height: 1.5;
        }

        &:hover {
            .action {
                opacity: 1;
            }
        }

        .info-box {
            padding: 0 10px;
        }

        .checkbox {
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            opacity: 0;
            z-index: 5;
        }

        .sort-box {
            position: absolute;
            top: 0;
            left: 0;
            padding: 5px 10px;
            font-size: 12px;
            color: $white;
            background-color: #49a0fe;
            z-index: 10;
        }
    }

    .mr-5 {
        margin-right: 5px;
    }
}
</style>
<style lang="scss">
@import 'common/style/_variable.scss';

.material-list-item-popconfirm-empty {
    .anticon.anticon-exclamation-circle,
    .ant-popover-buttons {
        display: none;
    }

    .ant-popover-message-title {
        padding-left: 0;
    }

    .ant-input-group-addon {
        color: $c1;
        cursor: pointer;
        background-color: $blue;
    }
}

.material-list-item-popconfirm-delete {
    .sub-title {
        color: $gray-light;
    }
}
</style>
