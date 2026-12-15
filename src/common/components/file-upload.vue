<template>
    <a-upload
        name="file"
        :multiple="false"
        :accept="accept"
        :disabled="uploading"
        :file-list="fileList"
        :remove="handleRemoveFile"
        :custom-request="handleUploadRequest"
    >
        <a-button type="primary" v-if="!uploading">
            <a-icon type="upload"></a-icon>
            {{ fileList.length > 0 ? '重新' : '' }}{{ uploadText }}
        </a-button>
        <a-button type="primary" v-else loading>{{ uploadText }}中</a-button>
    </a-upload>
</template>

<script>
export default {
    name: 'file-upload',
    props: {
        accept: {
            type: String,
            default: '*'
        },
        fileUrl: String,
        fileName: String,
        uploadText: {
            type: String,
            default: '上传'
        }
    },
    model: {
        prop: 'fileUrl',
        event: 'change'
    },
    data() {
        return {
            uploading: false,
            fileList: []
        };
    },
    watch: {
        fileUrl(v) {
            if (v && this.fileList[0]?.url !== v) {
                this.fileList = [{
                    uid: Math.random() * 10000,
                    name: this.fileName || this.fileUrl,
                    status: 'done',
                    url: this.fileUrl
                }];
            }
        }
    },
    methods: {
        // 删除文件
        handleRemoveFile() {
            this.clearFile();
            return true;
        },
        // 删除文件
        clearFile() {
            setTimeout(() => {
                this.fileList = [];

            }, 100);
        },
        // 开始上传
        startUpload(file) {
            const formData = new FormData();
            formData.append('file', file);
            return this.$http.awaitTo(this.$http.post(this.$api.fileUpload, formData));
        },
        // 文件上传
        async handleUploadRequest({ onSuccess, file }) {
            const reg = new RegExp(this.accept.replace(/,/g, '|').replace(/\./g, '\\.'));
            console.log(res, file.name);
            if (!reg.test(file.name)) {
                this.$layer.toast(`只能上传${this.accept}文件`);
                this.clearFile();
                return false;
            }

            this.uploading = true;
            let [res, err] = await this.startUpload(file);
            this.uploading = false;

            if (err) {
                this.clearFile();
                return;
            }
            onSuccess();
            this.fileList = [
                {
                    uid: Math.random() * 10000,
                    name: file.name,
                    status: 'done',
                    url: res.data.url
                }
            ];
            this.$emit('change', res.data.url);
        }
    }
};
</script>

<style scoped>

</style>
