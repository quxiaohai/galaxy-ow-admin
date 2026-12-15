<template>
    <a-drawer title="编辑文档" placement="right" :width="modelWidth" :visible="visible" @close="handleClose">
        <textarea ref="editor"></textarea>
        <div class="btn-group flex-right">
            <a-button type="primary" @click="handleSubmit">保存</a-button>
            <a-button class="_reset" @click="handleClose">取消</a-button>
        </div>
    </a-drawer>
</template>

<script>
import 'common/plugin/tinymce/tinymce.min';
import { getUploadPrivate } from 'common/util/upload-private';

const richTemp = [
    {
        title: 'H5 Blog模板', description: 'H5模板', content: `
    <div style="font-size:36px;color:#423f3f;text-align:center;margin:50px 0;"><strong>标题</strong></div>
    <div style="margin-bottom:50px;text-align:center;"><img src="https://cdn.shopify.com/s/files/1/0578/8110/0480/articles/Blog_s_720x.png?v=1639972752" alt=""></div>
    <div style="font-size:24px;color:#423f3f;text-align:center;margin-bottom:20px;"><strong>副标题</strong></div>
    <div style="font-size:16px;letter-spacing:0.1em;text-align:center;margin-bottom:20px;">时间</div>
    <div style="font-size:16px;color:#423f3f;text-align:left;margin:0 20px 20px;">正文</div>
    <div style="font-size:16px;color:#423f3f;text-align:left;text-decoration: underline;margin:0 20px 50px;">Read more</div>
    `
    }
];
export default {
    name: 'model-tiny',
    props: {
        placeholder: String
    },
    data() {
        return {
            visible: false
        };
    },
    computed: {
        modelWidth() {
            return this.$store.state.screenWidth - 100;
        }
    },
    beforeDestroy() {
        this.editor?.destroy();
    },
    methods: {
        showDrawer(editor, content) {
            this._editor = editor;
            this.visible = true;
            this.$nextTick(() => {
                this.initEditor(content);
            });
        },
        handleClose() {
            this.visible = false;
        },
        initEditor(content) {
            const vm = this;
            const height = this.$store.state.screenHeight - 140;
            window.tinymce.init({
                target: this.$refs.editor,
                //skin:'oxide-dark',
                language: 'zh_CN',
                base_url: process.env.NODE_ENV === 'development' ? '/src/common/plugin/tinymce' : '/tinymce',
                suffix: '.min',
                menubar: '',
                convert_urls: false,
                placeholder: this.placeholder || '请输入内容',
                plugins: 'print preview searchreplace autolink directionality visualblocks visualchars fullscreen image link media template code codesample table charmap hr pagebreak nonbreaking anchor insertdatetime advlist lists wordcount imagetools textpattern help emoticons autosave autoresize',
                toolbar: 'code undo redo restoredraft | cut copy paste pastetext | forecolor backcolor bold italic underline strikethrough link anchor | alignleft aligncenter alignright alignjustify outdent indent | lineheight | \
    styleselect formatselect fontselect fontsizeselect | bullist numlist | blockquote subscript superscript removeformat | table | \
    image media charmap emoticons hr pagebreak insertdatetime print template preview | fullscreen',
                height: height, //编辑器高度
                min_height: height,
                max_height: height,
                branding: false,
                fontsize_formats: '12px 14px 16px 18px 24px 36px 48px 56px 72px',
                font_formats: '微软雅黑=Microsoft YaHei,Helvetica Neue,PingFang SC,sans-serif;苹果苹方=PingFang SC,Microsoft YaHei,sans-serif;宋体=simsun,serif;仿宋体=FangSong,serif;黑体=SimHei,sans-serif;Arial=arial,helvetica,sans-serif;Arial Black=arial black,avant garde;Book Antiqua=book antiqua,palatino;',
                link_list: [
                    { title: 'Narwal商城', value: 'https://store.narwal.com' }
                ],
                importcss_append: true,
                //自定义文件选择器的回调内容
                file_picker_callback: function(callback, value, meta) {
                    if (meta.filetype === 'media') {
                        const input = document.createElement('input');
                        input.setAttribute('type', 'file');
                        input.setAttribute('accept', 'video/*');
                        input.click();
                        input.onchange = function() {
                            var file = this.files[0];
                            vm.customUploadVideo(file, callback);
                        };
                    }
                },
                toolbar_mode: 'wrap',
                toolbar_sticky: true,
                file_picker_types: 'image media',
                autosave_ask_before_unload: false,
                // 图片自定义上传
                images_upload_handler: this.customUploadImg,
                init_instance_callback: function(editor) {
                    vm.editor = editor;
                    if (content) {
                        editor.setContent(content);
                    }

                    editor.on('nodeChange input change setContent', function() {
                        // const html = editor.getContent();
                        // vm.$emit('change', html);
                    });
                },
                setup(editor) {
                    editor.on('fullscreenStateChanged', e => {
                        console.log('e.state', e.state);
                    });
                },
                templates: richTemp
            });
        },
        onChange(html) {
            this.$emit('change', html);
        },
        handleSubmit() {
            this._editor?.txt.html(this.editor.getContent());
            this.visible = false;
        },
        // 自定义上传图片
        customUploadImg(blobInfo, success, failure, progress) {
            const formData = new FormData();
            formData.append('file', blobInfo.blob(), blobInfo.filename());
            this.$http.post(this.$api.fileUpload, formData, {
                timeout: 2000000,
                wait: '上传中...',
                headers: getUploadPrivate(this.$api.fileUpload.url),
                onUploadProgress(ev) {
                    progress(ev.loaded / ev.total * 100);
                }
            }).then(res => {
                // 上传图片，返回结果，将视频地址插入到编辑器中
                success(res.data.url);
            }).catch(res => {
                failure(res.msg, { remove: true });
            });
        },
        // 自定义上传视频
        customUploadVideo(file, success) {
            const formData = new FormData();
            formData.append('file', file);

            this.$http
                .post(this.$api.fileUpload, formData, {
                    wait: '上传中...',
                    timeout: 2000000,
                    headers: getUploadPrivate(this.$api.fileUpload.url)
                })
                .then(res => {
                    // 上传视频，返回结果，将视频地址插入到编辑器中
                    success(res.data.url, { title: file.name });
                });
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.btn-group {
    padding-top: 20px;
}

</style>
