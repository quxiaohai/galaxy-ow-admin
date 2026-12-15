<template>
    <form-box ref="formBox" class="home-mask" :form="form" :rules="rules">
        <div class="_cols2 flex-between">
            <a-form-model-item
                label="视频"
                ref="videoUrl"
                prop="jsonData.videoUrl">
                <image-upload
                    type="video"
                    @upload="handleUpload($event, 'videoUrl')"
                    :src="form.jsonData.videoUrl"
                    :option="fileOption"
                ></image-upload>
            </a-form-model-item>
            <a-form-model-item
                label="视频封面图"
                ref="videoCoverUrl"
                prop="jsonData.videoCoverUrl">
                <image-upload
                    type="img"
                    @upload="handleUpload($event, 'videoCoverUrl')"
                    :src="form.jsonData.videoCoverUrl"
                    :option="fileOption"
                ></image-upload>
            </a-form-model-item>
        </div>
    </form-box>
</template>

<script>
import imageUpload from 'common/components/image-upload/index.vue';
import convertData from '../convert'

export default {
    name: 'home-dynamic',
    components: {imageUpload},
    props: {
        defaultForm: Object,
        activeId: String
    },
    watch: {
        defaultForm() {
            this.initData();
        },
        form: {
            deep: true,
            handler(v) {
                this.$emit('change', v)
            }
        }
    },
    data() {
        return {
            // 上传限制
            fileOption: {
                max: 1
            },
            form: {
                jsonData: {
                    videoUrl: '',
                    videoCoverUrl: ''
                }
            },
            rules: {
                jsonData:{
                    videoUrl: [{required: true, message: '请上传视频'}],
                    videoCoverUrl: [{required: true, message: '请上传视频封面图'}]
                }
            }
        }
    },
    mounted() {
        this.initData();
    },
    methods: {
        initData() {
            if (this.defaultForm) {
                this.form = convertData(this.activeId, this.defaultForm)
            }
        },
        /********
         * 上传回调
         */
        handleUpload(opt, key) {
            this.form.jsonData[key] = opt.fileList[0]?.url || '';
            this.$nextTick(() => {
                this.$refs[key]?.onFieldChange();
            });
        }
    }
}
</script>

<style lang="scss" scoped>
::v-deep ._cols1 .ant-form-item .ant-col {
    width: 100%;
}
</style>
