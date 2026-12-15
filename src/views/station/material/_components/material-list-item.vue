<template>
    <div class="material-list-item">
        <div slot="header">
            <div class="header">
                <table-custom-checkbox-all class="mr-5">
                    <span>当页全选</span>
                </table-custom-checkbox-all>
                <span class="mr-5">|</span>
                <span class="mr-5">已选{{ selectNumber }}项</span>
                <span class="mr-5">|</span>
                <span class="mr-5">批量操作</span>
                <a-button size="small" @click="materialGroup">批量分组</a-button>
                <a-button size="small" @click="downloadGroup">批量下载</a-button>
                <a-popconfirm
                    overlayClassName="material-list-item-popconfirm-delete"
                    ok-text="删除"
                    cancel-text="取消"
                    @confirm="materialDeleteGroup"
                >
                    <template slot="title">
                        <div class="title">
                            确认删除所选素材吗？
                        </div>
                        <div class="sub-title">
                            删除图片不会对已使用素材的业务造成影响。
                        </div>
                    </template>
                    <a-button size="small">批量删除</a-button>
                </a-popconfirm>
            </div>
        </div>
        <div class="table-content">
            <div class="table-item" v-for="record in gridList" :key="record.id">
                <div class="compress" v-if="isAlreadyCompress(record)">已压缩</div>
                <!--                -->
                <div class="image-cover" @click="previewMaterial(record)">
                    <img :src="getIsVideo(record) ? record.frontUrl : record.resourceUrl" alt="" />
                </div>
                <!--                -->
                <div class="name" :title="record.name">
                    <a-checkbox class="checkbox" :value="record.id">
                        {{ record.name }}
                    </a-checkbox>
                </div>
                <div v-if="record.type === MATERIAL_TYPE.img" class="info">
                    {{ getImageWidth(record.resourceUrl) }} / {{ getImageSize(record.size) }} /
                    {{ getImgType(record.name) }}
                </div>
                <div v-else-if="record.type === MATERIAL_TYPE.video" class="info">
                    {{ getImageSize(record.size) }} / {{ getImgType(record.name) }}
                </div>
                <!--                -->
                <div class="handler">
                    <span class="_link mr-5" @click="materialEdit(record)" v-if="access.station_material_editpic">
                        编辑
                    </span>
                    <span class="mr-5" v-if="access.station_material_editpic && access.station_material_link">|</span>
                    <a-popconfirm overlayClassName="material-list-item-popconfirm-empty"
                                  v-if="access.station_material_link">
                        <template slot="title">
                            <a-input class="url-copy-box" :value="record.resourceUrl" disabled>
                                <span slot="addonAfter" @click="copyText(record.resourceUrl)">
                                    文件链接复制
                                </span>
                            </a-input>
                            <a-input class="url-copy-box" :value="getPreviewUrl(record.resourceUrl)" disabled>
                                <span slot="addonAfter" @click="copyText(getPreviewUrl(record.resourceUrl))">
                                    预览链接复制
                                </span>
                            </a-input>
                        </template>
                        <span class="_link mr-5">
                            链接
                        </span>
                    </a-popconfirm>
                    <span class="mr-5" v-if="access.station_material_link && access.station_material_crop">|</span>
                    <template v-if="record.type === MATERIAL_TYPE.img && access.station_material_crop">
                        <span class="clip-handler _link mr-5" @click="handleClipImage(record)">
                            裁图
                        </span>
                        <span class="mr-5">|</span>
                    </template>
                    <template v-if="isCanCompress(record) && access.station_material_zip">
                        <span class="webp-handler _link mr-5" @click="handleImageToWebp(record)">
                            压缩
                        </span>
                        <span class="mr-5">|</span>
                    </template>
                    <a-popconfirm
                        overlayClassName="material-list-item-popconfirm-delete"
                        ok-text="删除"
                        cancel-text="取消"
                        @confirm="materialDelete(record)"
                        v-if="access.station_material_del"
                    >
                        <template slot="title">
                            <div class="title">
                                确认删除所选素材吗？
                            </div>
                            <div class="sub-title">
                                删除图片不会对已使用素材的业务造成影响。
                            </div>
                        </template>
                        <span class="_link">
                            删除
                        </span>
                    </a-popconfirm>
                </div>
                <!--                -->
                <div class="top-right">
                    <!--                    -->
                    <span class="icon-button" v-if="getIsVideo(record) && access.station_material_set" title="设置封面"
                          @click="setVideoCover(record)">
                        <a-icon type="picture" />
                    </span>
                    <span class="icon-button" @click="downloadMaterial(record)" title="下载素材"
                          v-if="access.station_material_download">
                        <a-icon type="download" />
                    </span>
                </div>
                <!--                -->
                <a-icon
                    type="play-circle"
                    class="play-icon"
                    v-if="getIsVideo(record)"
                    @click="previewMaterial(record)"
                />
            </div>
        </div>
        <material-edit ref="materialEdit" @refresh="$emit('refresh')" />
        <material-group ref="materialGroup" @refresh="$emit('refresh')" />
        <select-material ref="selectMaterial" type="img" :multiple="1" @selected="coverImgQuery" />
    </div>
</template>

<script>
import TableCustomCheckboxAll from 'common/components/table-custom-checkbox-all';
import MaterialEdit from 'views/station/material/_components/material-edit';
import copyText from 'lib/util/copyText';
import MaterialGroup from 'views/station/material/_components/material-group';
import fileSaver from 'lib/util/file-saver';
import axios from 'axios';
import SelectMaterial from 'common/components/select-material';
import { MATERIAL_TYPE } from 'common/util/enum-map';
import base64 from 'lib/str/base64';
import { imageToWebp, clipImage, isWebp, getImageWidth, getImageSize, getImgType } from 'lib/util/image';

export default {
    name: 'material-list-item',
    inject: ['tableCustom'],
    components: { SelectMaterial, MaterialGroup, MaterialEdit, TableCustomCheckboxAll },
    props: {
        gridList: Array,
        current: Object,
        groupList: Array
    },
    data() {
        return {
            cacehMaterial: null,
            MATERIAL_TYPE
        };
    },
    computed: {
        access() {
            return this.$store.state.access;
        },
        /// 当前选中数量
        selectNumber() {
            return this.tableCustom.selectedRows?.length;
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
        /// 预览链接
        getPreviewUrl(url) {
            return `${process.env.ECHAT_URL}/#/views/proxy/index?type=preview&url=${encodeURIComponent(url)}`;
        },
        /// 编辑素材
        materialEdit(material) {
            this.$refs.materialEdit.show(this.groupList, material);
        },
        /// 批量组合
        materialGroup() {
            const list = this.tableCustom.selectedRows || [];
            if (!list.length) return this.$layer.toast('请选择素材');
            this.$refs.materialGroup.show(this.groupList, list.join(','));
        },
        /// 删除素材
        materialDelete(material) {
            const params = { id: material.id };
            this.$http.post(this.$api.materialDelete, {}, { params, wait: '正在删除...' }).then(() => {
                this.$emit('refresh');
                this.$layer.toast('删除成功');
            });
        },
        /// 批量删除素材
        materialDeleteGroup() {
            const list = this.tableCustom.selectedRows || [];
            if (!list.length) return this.$layer.toast('请选择素材');
            const params = { ids: list.join(',') };
            this.$http.post(this.$api.materialBatchDelete, {}, { params, wait: '正在删除...' }).then(() => {
                this.$emit('refresh');
                this.$layer.toast('删除成功');
            });
        },
        /// 下载素材
        downloadMaterial(material) {
            fileSaver.saveAs(material.resourceUrl, material.name);
        },
        /// 预览素材
        previewMaterial(material) {
            this.$preview.media([
                { url: material.resourceUrl, type: material.type === MATERIAL_TYPE.video ? 'video' : 'image' }
            ]);
        },
        /// 设置封面
        setVideoCover(material) {
            this.cacehMaterial = material;
            this.$refs.selectMaterial?.show();
        },
        // 上传图片
        coverImgQuery(list) {
            const map = list[0];
            if (map && this.cacehMaterial) {
                const params = { id: this.cacehMaterial.id, frontUrl: map.resourceUrl };
                this.$http.post(this.$api.materialAddOrUpdate, params, { wait: '正在保存...' }).then(() => {
                    this.$emit('refresh');
                    this.$layer.toast('保存成功');
                });
            }
        },
        // 获取base64
        getBase64(file) {
            return new Promise(resolve => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => {
                    const img = new Image();
                    img.src = reader.result;
                    img.onload = () => resolve([img, null]);
                    img.onerror = err => resolve([null, err]);
                };
                reader.onerror = error => resolve([null, error]);
            });
        },
        // dataURL转文件
        dataURLToFile(dataURL, filename) {
            // 获取到base64编码
            const base64 = dataURL.split(',')[1];
            // 将base64编码转为字符串
            const bStr = window.atob(base64);
            let n = bStr.length;
            const u8arr = new Uint8Array(n); // 创建初始化为0的，包含length个元素的无符号整型数组
            while (n--) {
                u8arr[n] = bStr.charCodeAt(n);
            }
            return new File([u8arr], filename, {
                type: 'image/jpeg'
            });
        },
        /// 批量下载
        downloadGroup() {
            const list = this.tableCustom.selectedRows || [];
            if (!list.length) return this.$layer.toast('请选择素材');
            const gridMap = {};
            this.gridList.forEach(item => (gridMap[item.id] = item));
            let requests = [];
            let fail = [];
            let zip = new window.JSZip();
            list.forEach(id => {
                const info = gridMap[id];
                const suix = (info.resourceUrl?.indexOf('?') > -1 ? '&' : '?') + `_=${Date.now()}`;
                requests.push(
                    axios({
                        method: 'get',
                        url: info.resourceUrl + suix,
                        responseType: 'blob'
                    })
                        .then(res => {
                            zip.file(info.name, res.data);
                        })
                        .catch(() => {
                            fail.push(info.name);
                            return Promise.reject();
                        })
                );
            });
            const hide = this.$message.loading('素材下载中，请耐心等待..', 0);
            Promise.all(requests)
                .then(() => {
                    return zip.generateAsync({ type: 'blob' }).then(content => {
                        fileSaver.saveAs(window.URL.createObjectURL(content), '素材下载.zip');
                    });
                })
                .catch(() => {
                    if (fail.length < requests.length) {
                        this.$confirm({
                            title: '操作提示',
                            content: '文件【' + fail.join(',') + '】下载失败，是否继续保存其他文件',
                            onOk: () => {
                                zip.generateAsync({ type: 'blob' }).then(content => {
                                    fileSaver.saveAs(window.URL.createObjectURL(content), '素材下载.zip');
                                });
                            }
                        });
                    } else {
                        this.$layer.toast('下载失败');
                    }
                    return Promise.reject();
                })
                .finally(() => {
                    hide();
                });
        },
        /// 获取是否是video
        getIsVideo(record) {
            return record.type === MATERIAL_TYPE.video;
        },
        /// 复制内容
        copyText(text) {
            try {
                copyText(text);
                this.$layer.toast('复制成功');
            } catch (e) {
                this.$layer.toast('复制失败');
            }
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
        // 判断是否是WEBP
        isWebp,
        getImageWidth,
        getImageSize,
        getImgType
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/_variable.scss';

.material-list-item {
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

    .header {
        padding: 16px 0;
        line-height: 25px;
        font-size: 12px;
        color: #85878a;
    }

    .header-title {
        padding-top: 16px;
        color: $c0;
        font-size: 16px;
        font-weight: 700;
    }

    .table-item {
        position: relative;
        width: 260px;
        height: 360px;
        margin-right: 15px;
        margin-bottom: 15px;
        border: 1px solid #eee;
        overflow: hidden;

        display: inline-flex;
        flex-direction: column;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;

        .image-cover {
            width: 240px;
            height: 240px;
            cursor: pointer;
            overflow: hidden;
            background-color: $white-light;

            img {
                width: 100%;
                height: 100%;
                object-fit: contain;
            }
        }

        .name {
            box-sizing: border-box;
            width: 100%;
            padding: 10px;
            padding-bottom: 0;

            .checkbox {
                width: 100%;
                white-space: nowrap;
                text-overflow: ellipsis;
                overflow: hidden;
            }
        }

        .info {
            box-sizing: border-box;
            width: 100%;
            padding-left: 40px;
        }

        .handler {
            padding: 10px 10px 0 10px;
        }

        .top-right {
            display: none;
            position: absolute;
            top: 0;
            right: 0;
            z-index: 10;

            .icon-button {
                position: relative;
                display: inline-block;
                width: 20px;
                height: 20px;
                line-height: 20px;
                text-align: center;
                color: $c1;
                font-size: 14px;
                cursor: pointer;
                background-color: rgba(0, 0, 0, 0.3);

                .file-input {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    opacity: 0;
                    cursor: pointer;
                    font-size: 0;
                    z-index: 10;
                }
            }
        }

        &:hover .top-right {
            display: block;
        }

        .play-icon {
            position: absolute;
            top: 140px;
            left: 50%;
            font-size: 40px;
            transform: translate3d(-50%, -50%, 0);
            color: $c1;
            z-index: 10;
        }
    }

    .mr-5 {
        margin-right: 5px;
    }
}

.url-copy-box {
    width: 400px;
    display: block;
    margin-bottom: 12px;

    &:last-of-type {
        margin-bottom: 0;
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
