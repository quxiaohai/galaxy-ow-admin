<template>
    <a-modal title="上传素材" :visible="visible" :confirm-loading="loading" @ok="handleOk" @cancel="close" :width="620">
        <div class="material-upload-wrap">
            <!--            -->
            <div class="material-upload-item flex-top">
                <span class="label">
                    <span class="require">*</span>
                    上传方式
                </span>
                <div class="content-wrap flex-1">
                    <a-radio-group value="1">
                        <a-radio value="1">本地上传</a-radio>
                    </a-radio-group>
                </div>
            </div>
            <div class="material-upload-item flex-top">
                <span class="label">
                    <span class="require">*</span>
                    本地素材
                </span>
                <div class="content-wrap flex-1">
                    <image-upload
                        class="img-upload"
                        ref="upload"
                        :option="fileOption"
                        type="both"
                        :move="true"
                        mode="upload"
                        thumbnail
                        @upload="uploadCallback"
                    />
                    <div class="sub-tips">
                        <div class="text">支持的素材类型：</div>
                        <div class="text">
                            ·&nbsp;图片支持jpg，jpeg，png，gif格式，单个图片大小不超过10M
                        </div>
                        <div class="text">
                            ·&nbsp;视频支持mp4格式，单个视频不超过50M
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </a-modal>
</template>

<script>
import ImageUpload from 'common/components/image-upload';
export default {
    name: 'material-upload',
    components: { ImageUpload },
    data() {
        return {
            visible: false,
            loading: false,
            groupList: [],
            fileOption: {
                imgSize: 10,
                videoSize: 50,
                poster: true,
                max: 2000
            },
            images: []
        };
    },
    methods: {
        /// 显示弹窗
        show(list) {
            this.images = [];
            this.groupList = list;
            this.visible = true;
        },
        /// 关闭弹窗
        close() {
            this.visible = false;
        },
        /// 上传回调
        uploadCallback(opt) {
            this.images = opt.fileList;
        },
        /// 保存
        handleOk() {
            if (!this.images?.length) return this.$layer.toast('请上传图片/视频');
            this.$emit('ok', this.images);
            this.close();
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/_variable.scss';
.material-upload-wrap {
    .material-upload-item {
        margin-bottom: 15px;
        .label {
            width: 120px;
            line-height: 32px;
            .require {
                color: #fc0303;
            }
        }
        .content-wrap {
            width: 0;
            line-height: 32px;
            .sub-tips {
                line-height: 1;
                color: $gray-light;
                font-size: 12px;
                .text {
                    margin-bottom: 5px;
                }
            }
            .img-upload {
                ::v-deep .upload-box {
                    flex-wrap: wrap;
                    ul.items {
                        flex-wrap: wrap;
                    }
                }
            }
        }
        .select-box {
            width: 100%;
        }
    }
}
</style>
