<template>
    <li class="upload-item flex-between" :class="'state-' + state" v-if="state > -1">
        <div class="flex-left">
            <file-icon :name="file.file.name"/>
            <div class="info">
                <div class="name">{{ file.file.name }}</div>
                <div class="type">{{ stateMap[state] }}</div>
            </div>
        </div>
        <div class="state flex-center">
            <i class="iconfont suc icon-suc" v-if="state === 2"></i>
            <i class="iconfont fail icon-fail" v-else-if="state === 3"></i>
            <l-icon :size="20" icon="del" @click="cancelUpload" v-else/>
            <a :href="`/#/preview/${fileId}`" @click="openFile" target="_blank" class="box" v-if="state === 2">
                <i class="iconfont icon-folder-open"></i>
                <div class="label">查看</div>
            </a>
            <div class="box" @click="startUpload('reset')" v-else-if="state === 3">
                <i class="iconfont icon-refresh"></i>
                <div class="label">重试</div>
            </div>
        </div>
        <div class="progress-bar" v-if="state !== 3">
            <div class="progress" :style="{'width': percent+'%'}"></div>
        </div>
    </li>
</template>

<script>
import fileIcon from 'common/components/file-icon';

export default {
    name: 'upload',
    props: {
        file: Object
    },
    data() {
        return {
            percent: 0,
            stateMap: {0: '等待上传', 1: '上传中...', 2: '上传成功', 3: '上传失败'},
            fileId: 0,
            state: 0,// 0等待上传， 1上传中，2成功，3失败
            path: ''
        };
    },
    beforeDestroy() {
        if (this.state === 1) {
            this.state = -1;
            this._cancel('上传已取消');
        } else if (this.state === 0) {
            this.$http.clearMQ(this._mq_key);
        }
    },
    components: {
        fileIcon
    },
    mounted() {
        this._projectId = this.$route.params.id;
        this._folder = this.$route.params.folder || 0;
        this.startUpload();
    },
    methods: {
        openFile(e) {
            const suffix = this.path.substr(this.path.lastIndexOf('.'));
            if (new RegExp(suffix).test('.gif,.png,.jpg,.jpeg,.heic,.svg')) {
                e.preventDefault();
                this.$http.wait.get(this.$api.previewFile, {
                    params: {id: this.fileId}
                }).then(res => {
                    this.$preview.media([res.data.source]);
                });
            }
        },
        removeSuffix(name = '') {
            const index = name.lastIndexOf('.');
            if (index === -1) {
                return name;
            }
            return name.substr(0, index);
        },
        createFile(path) {
            this.$http.post(this.$api.projectFiles, {
                is_dir: 0,
                name: this.removeSuffix(this.file.file.name),
                pid: this._folder,
                path: path,
                project_id: this.$route.params.id,
                type: this.file.type
            }).then(res => {
                this.fileId = res.data.id;
                this.$emit('suc');
            });
        },
        // 开始上传
        startUpload(type) {
            this.$http.post(this.$api.bigUpload, {
                project_id: this._projectId,
                type: this.file.type,
                filename: this.file.file.name
            })
                .then(res => {
                    this.uploadFile(res.data, type);
                })
                .catch(res => {
                    this.state = 2;
                    if (type !== 'reset') {
                        this.$emit('finish');
                    }
                });
        },
        startProgress() {
            this.percent = 0;
            this.state = 1;
            this._cut = 2;
            this._timer = setInterval(() => {
                this.increase(this._cut * Math.random());
                if (this.percent > 50) {
                    this._cut = 1;
                } else if (this.percent > 70) {
                    this._cut = 0.5;
                } else if (this.percent > 85) {
                    this._cut = 0.1;
                }
            }, 100);
        },
        uploadFile(obj, type) {
            const vm = this;
            const formData = new FormData();
            formData.append('file', this.file.file);
            Object.keys(obj.body).forEach(key => {
                formData.append(key, obj.body[key]);
            });

            const CancelToken = this.$http.cancelToken();

            return this.$http.post(obj.request.action, formData, {
                afterMQ: opts => {
                    vm._mq_key = opts.t;
                },
                cancelToken: new CancelToken(function executor(c) {
                    // executor 函数接收一个 cancel 函数作为参数
                    vm._cancel = c;
                }),
                timeout: 10 * 60 * 1000,
                before: opts => {
                    this.startProgress();
                    return opts;
                }
            })
                .then(res => {
                    if (this.state === -1) {// 已取消上传
                        return;
                    }
                    this.finish();
                    this.path = obj.path;
                    this.createFile(obj.path);
                })
                .catch(res => {
                    clearInterval(this._timer);
                    if (this.state > -1) {
                        this.state = 3;
                    }
                })
                .finally(_ => {
                    if (type !== 'reset') {
                        this.$emit('finish');
                    }
                });
        },
        increase(num) {
            this.percent = Math.min(95, this.percent + num);
        },
        finish() {
            clearInterval(this._timer);
            this.state = 2;
            this.percent = 100;
        },
        // 取消上传
        cancelUpload() {
            this.$layer.confirm('文件还在上传中，确定要取消吗?')
                .then(res => {
                    this.state = -1;
                    this._cancel('上传已取消');
                    this.$emit('cancel');
                });
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static.scss";

.progress-bar {
    position: absolute;
    bottom: 0;
    height: 2px;
    background-color: rgba($blue, 0.5);
    width: 100%;
    left: 0;

    .progress {
        background-color: $blue;
        width: 0;
        height: 2px;
        transition: all 0.2s;
    }
}

.upload-item {
    height: 69px;
    border-bottom: 1px solid $white-dark;
    padding: 0 14px 0 12px;
    position: relative;
    box-sizing: border-box;

    &.state-2, &.state-3 {
        &:hover {
            .suc, .fail {
                display: none;
            }

            .box {
                display: block;
            }
        }

    }

    &:last-of-type {
        border-bottom: 0 none;

    }

    .iconfont {
        font-size: 20px;
    }

    .suc {
        color: $green;
    }

    .fail {
        color: $red;
    }

    .info {
        padding-left: 10px;
    }

    .name {
        font-size: 12px;
        font-weight: 500;
        color: $gray-dark;
        line-height: 24px;
        max-width: 265px;
        @extend %ellipsis-basic;
    }

    .type {
        font-size: 12px;
        line-height: 16px;
        color: $gray-light;
    }

    .box {
        cursor: pointer;
        text-align: center;
        display: none;

        .iconfont {
            font-size: 20px;
            color: $blue;
        }

        .label {
            font-size: 12px;
            color: $blue;
            line-height: 17px;
        }
    }
}
</style>
