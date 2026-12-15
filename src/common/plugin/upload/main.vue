<template>
    <transition name="scale" @after-leave="afterLeave">
        <div class="m-upload" v-show="show" :style="style">
            <div class="upload-panel" v-show="!fileList.length">
                <div class="title flex-center">上传文档</div>
                <a-upload-dragger
                    class="panel"
                    name="file"
                    :multiple="true"
                    :show-upload-list="false"
                    :customRequest="fileUploadRequest"
                >
                    <p class="ant-upload-drag-icon">
                        <a-icon type="cloud-upload" :style="{fontSize: '80px', color: '#cccccc'}"></a-icon>
                    </p>
                    <p class="ant-upload-text">
                        将文件拖动到此处上传或<a class="file" href="javascript:void(0)">选择文件</a>
                    </p>
                </a-upload-dragger>
                <l-button type="light" @click="hide">取消</l-button>
            </div>
            <div class="upload-list" v-show="fileList.length">
                <div class="title flex-between">
                    <span class="name">{{ progress < fileList.length ? '上传中' : '上传完成' }} {{
                            progress - cancelCount
                        }}/{{ fileList.length - cancelCount }}</span>
                    <span class="box flex-right">
                    <l-icon :icon="isFold ? 'arrow-up' : 'arrow-down'" @click="togglePanel" class="_hover" :size="20"
                            :data-hover="isFold ? '展开' : '折叠'"/>
                    <l-icon icon="del" @click="closeUpload" class="icon _hover"
                            :data-hover="progress < fileList.length ? '取消上传' : '关闭'" :size="20"/>
                </span>
                </div>
                <ul class="list" :style="{
                height: isFold ? '0px' : 69 * Math.min(3, fileList.length) + 'px',
                overflow: isFold ? 'hidden' : 'auto'
            }">
                    <upload
                        @finish="uploadFinish"
                        @suc="createFileSuc"
                        @cancel="cancelCount++"
                        v-for="(item, i) in fileList"
                        :key="i"
                        :file="item"/>
                </ul>
            </div>
        </div>
    </transition>

</template>

<script>
import overlay from 'lib/layer/overlay';
import upload from './upload';

export default {
    name: 'index',
    props: {
        type: {
            type: Number,
            default: 5
        }
    },
    model: {
        prop: 'show',
        event: 'change'
    },
    components: {
        upload
    },
    beforeDestroy() {
        document.body.removeChild(this.$el);
        overlay.close(this.option);
    },
    mounted() {
        document.body.appendChild(this.$el);
        setTimeout(() => {
            this.show = true;
            overlay.open(this.option);
        }, 20);
    },
    data() {
        return {
            show: false,
            isFold: false,
            option: {
                initIndex: 999,
                type: 'create'
            },
            fileList: [],
            style: {height: '395px', width: '600px'},
            progress: 0,
            cancelCount: 0
        };
    },
    methods: {
        afterLeave() {
            this.$destroy();
        },
        fileUploadRequest({onSuccess, onError, file}) {
            this.fileList.push({
                success: onSuccess,
                error: onError,
                file: file,
                type: this.type
            });

            this.style = {
                width: '366px',
                margin: '0',
                right: '34px',
                bottom: '34px'
            };

            overlay.close(this.option);
        },
        togglePanel() {
            this.isFold = !this.isFold;
        },
        // 是否上传完成
        isUploadFinish() {
            return this.progress === this.fileList.length;
        },
        // 上传完成
        uploadFinish() {
            this.progress++;
            this.progress = Math.min(this.fileList.length, this.progress);
        },
        createFileSuc() {
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                this.$emit('suc');
            }, 300);
        },
        // 关闭上传
        closeUpload() {
            if (this.isUploadFinish()) {
                this.hide();
            } else {
                this.$layer.confirm('还有文件在上传中，确定要取消吗?')
                    .then(res => {
                        this.progress = 0;
                        this.fileList = [];
                        this.hide();
                    });
            }
        },
        // 关闭
        hide() {
            this.show = false;
            overlay.close(this.option);
            this.$emit('hide');
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static.scss";

.m-upload {
    position: fixed;
    z-index: 1000;
    width: 600px;
    height: auto;
    background-color: $c1;
    border-radius: 4px;
    box-shadow: 0 14px 25px 0 rgba(0, 0, 0, 0.06);
    border: solid 0.5px $gray-light;
    right: 50%;
    bottom: 50%;
    margin: 0 -300px -198px 0;
    @include transition(all 0.5s);
}

.upload-panel {
    .title {
        font-size: 18px;
        padding: 32px 0 37px;
        color: $gray-dark;
    }

    .panel {
        width: 400px;
        height: 200px;
        display: block;
        margin: 0 auto 32px;
    }

    .ant-upload-text {
        font-size: 14px;
        color: $gray;

        .file {
            color: $blue;
        }
    }

    text-align: center;
}

.upload-list {
    .title {
        height: 38px;
        padding: 0 16px;
        border-bottom: 1px solid $white-dark;

        .icon {
            margin-left: 16px;
        }

        .name {
            font-size: 12px;
            color: $gray-dark;
            font-weight: 500;
        }
    }

    .list {
        max-height: 208px;
        overflow: auto;
        @include transition(all 0.3s);
    }
}

.scale-enter-active, .scale-leave-active {
    transition: all .3s;
}

.scale-enter, .scale-leave-to {
    transform: scale(0.8) !important;
    opacity: 0.5 !important;
}
</style>
