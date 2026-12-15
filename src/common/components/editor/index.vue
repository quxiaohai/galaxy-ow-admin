<template>
    <div>
        <textarea ref="editor"></textarea>
        <material-upload ref="materialUpload" @ok="handleUpload" />
        <model-image @change="handleChangeHtml" ref="image" />
        <model-code ref="code" />
    </div>
</template>

<script>
import { bus } from 'lib/comp/bus';
import 'common/plugin/tinymce/tinymce.min';
import modelImage from './model-image';
import modelCode from './model-code';
import materialUpload from 'views/station/material/_components/material-upload';

const richTemp = [
    {
        title: 'H5 Blog模板',
        description: 'H5模板',
        content: `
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
    name: 'editor',
    model: {
        prop: 'content',
        event: 'change'
    },
    props: {
        height: Number,
        content: [String, Number],
        placeholder: String
    },
    data() {
        return {
            isFullscreen: false,
            editor: null
        };
    },
    components: {
        materialUpload,
        modelImage,
        modelCode
    },
    watch: {
        content(v) {
            if (v !== this.lastHtml) {
                if (this._resolve != null) {
                    this._resolve.then(() => {
                        this.editor?.setContent(v || '');
                        this._resolve = null;
                    });
                } else {
                    this.editor?.setContent(v || '');
                }
            }
        }
    },
    activated() {
        this.initEditor(this.content);
    },
    deactivated() {
        this.editor?.off('EDITOR.UPLOAD.IMAGE', this.handleUploadImage);
        this.editor?.off('EDITOR.SETTING.IMAGE', this.handleSettingImage);
        this.editor?.off('EDITOR.CODE', this.handleCode);
        this.editor?.off('EDITOR.UPLOAD.VIDEO', this.handleUploadVideo);
        this.editor?.destroy();
    },
    mounted() {
        this.initEditor(this.content);
    },
    methods: {
        // 上传
        handleUploadImage({ node }) {
            this.currentMedia = node;
            this.$refs.materialUpload.show(this.canUseGroup);
        },
        handleSettingImage({ node }) {
            this.$refs.image.showDrawer(node);
        },
        // 上传视频
        handleUploadVideo() {},
        handleUpload(list) {
            list.forEach((item) => {
                var beforeObjects = this.editor.dom.select('*[data-mce-object]');
                if (item.type === 'video') {
                    // 视频
                    if (this.currentMedia) {
                        const video = document.createElement('VIDEO');
                        video.muted = true;
                        video.controls = true;
                        video.style.width = '100%';
                        video.src = item.resourceUrl;
                        const parent = this.currentMedia.parentNode;
                        parent.insertBefore(video, this.currentMedia);
                        this.currentMedia.parentNode.removeChild(this.currentMedia);
                        return true;
                    }

                    this.editor.insertContent(`<video style="width: 100%" muted controls src="${item.url}"/>`);
                } else if (item.type === 'image') {
                    // 图片
                    this.editor.insertContent(`<img style="width: 100%" alt="${item.name}" src="${item.url}"/>`);
                }
                var afterObjects = this.editor.dom.select('*[data-mce-object]');
                for (var i = 0; i < beforeObjects.length; i++) {
                    for (var y = afterObjects.length - 1; y >= 0; y--) {
                        if (beforeObjects[i] === afterObjects[y]) {
                            afterObjects.splice(y, 1);
                        }
                    }
                }
                this.editor.selection.select(afterObjects[0]);
                this.editor.nodeChanged();
            });
        },
        handleCode() {
            this.$refs.code.showDrawer(this.editor, this.editor.getContent({ source_view: true }));
        },
        initEditor(content) {
            const vm = this;
            const height = this.height || 400;
            vm._resolve = new Promise((resolve) => {
                window.tinymce.init({
                    target: this.$refs.editor,
                    language: 'zh_CN',
                    base_url: process.env.NODE_ENV === 'development' ? '/src/common/plugin/tinymce' : '/tinymce',
                    // suffix: '.min',
                    convert_urls: false,
                    placeholder: this.placeholder || '请输入内容',
                    plugins:
                        'padding mobile preview searchreplace autolink directionality visualblocks visualchars fullscreen image link template code codesample table charmap hr pagebreak nonbreaking anchor insertdatetime advlist lists wordcount imagetools textpattern emoticons autosave autoresize',
                    toolbar:
                        'undo redo | forecolor backcolor bold italic underline strikethrough link anchor | alignleft aligncenter alignright alignjustify outdent indent lineheight | mobile padding fullscreen',
                    height: height, //编辑器高度
                    min_height: height,
                    max_height: height,
                    branding: false,
                    fontsize_formats: '12px 14px 16px 18px 24px 36px 48px 56px 72px',
                    font_formats:
                        '微软雅黑=Microsoft YaHei,Helvetica Neue,PingFang SC,sans-serif;苹果苹方=PingFang SC,Microsoft YaHei,sans-serif;宋体=simsun,serif;仿宋体=FangSong,serif;黑体=SimHei,sans-serif;Arial=arial,helvetica,sans-serif;Arial Black=arial black,avant garde;Book Antiqua=book antiqua,palatino;',
                    link_list: [
                        { title: 'Heybike', value: 'https://www.heybike.com' },
                        { title: 'Jasion', value: 'https://www.jasionbike.com/' },
                        { title: 'Yozma', value: 'https://yozmasport.com/' }
                    ],
                    importcss_append: true,
                    //自定义文件选择器的回调内容
                    file_picker_callback: function (callback, value, meta) {
                        if (meta.filetype === 'media') {
                            // vm.metaType = 'video';
                            // vm.$refs.material.show();

                            var beforeObjects = vm.editor.dom.select('*[data-mce-object]');
                            vm.editor.insertContent(
                                `<video src="https://narwal-mall-test-public.obs.cn-south-1.myhuaweicloud.com:443/75c0b083e8ee8a4d55f79ac4b3fd838767.mp4?thumbnailUrl=aHR0cHM6Ly9uYXJ3YWwtbWFsbC10ZXN0LXB1YmxpYy5vYnMuY24tc291dGgtMS5teWh1YXdlaWNsb3VkLmNvbTo0NDMvYmE3ZjAwZWMyYzRkODJkNGM0NmVmMjYwODgyNGZiMmQ2Ny5qcGc="></video>`
                            );
                            var afterObjects = vm.editor.dom.select('*[data-mce-object]');
                            for (var i = 0; i < beforeObjects.length; i++) {
                                for (var y = afterObjects.length - 1; y >= 0; y--) {
                                    if (beforeObjects[i] === afterObjects[y]) {
                                        afterObjects.splice(y, 1);
                                    }
                                }
                            }
                            vm.editor.selection.select(afterObjects[0]);
                            vm.editor.nodeChanged();
                            // const input = document.createElement('input');
                            // input.setAttribute('type', 'file');
                            // input.setAttribute('accept', 'video/*');
                            // input.click();
                            // input.onchange = function() {
                            //     var file = this.files[0];
                            //     vm.customUploadVideo(file, callback);
                            // };
                        }
                    },
                    toolbar_mode: 'wrap',
                    toolbar_sticky: true,
                    file_picker_types: 'image media',
                    autosave_ask_before_unload: false,
                    // 图片自定义上传
                    images_upload_handler: this.customUploadImg,
                    init_instance_callback: function (editor) {
                        vm.editor = editor;
                        resolve();
                        editor.on('EDITOR.UPLOAD.IMAGE', vm.handleUploadImage);
                        editor.on('EDITOR.SETTING.IMAGE', vm.handleSettingImage);
                        editor.on('EDITOR.CODE', vm.handleCode);
                        editor.on('EDITOR.UPLOAD.VIDEO', vm.handleUploadVideo);

                        if (content) {
                            editor.setContent(content);
                        }

                        editor.on('nodeChange input change setContent', function () {
                            vm.onChange(editor.getContent());
                        });
                    },
                    setup(editor) {
                        editor.on('fullscreenStateChanged', (e) => {
                            console.log('e.state', e.state);
                            this.isFullscreen = e.state;
                            bus.$emit('toggle.collapse', !this.isFullscreen);
                        });
                    },
                    templates: richTemp
                });
            });
        },
        // 更新代码
        handleChangeHtml() {
            const html = this.editor.getContent();
            this.lastHtml = html;
            this.$emit('change', html);
        },
        onChange(html) {
            this.lastHtml = html;
            this.$emit('change', html);
        },
        // 自定义上传图片
        customUploadImg(blobInfo, success, failure, progress) {
            const formData = new FormData();
            formData.append('file', blobInfo.blob(), blobInfo.filename());
            this.$http
                .post(this.$api.fileUpload, formData, {
                    timeout: 2000000,
                    wait: '上传中...',
                    onUploadProgress(ev) {
                        progress((ev.loaded / ev.total) * 100);
                    }
                })
                .then((res) => {
                    // 上传图片，返回结果，将视频地址插入到编辑器中
                    success(res.data.fileUrl);
                })
                .catch((res) => {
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
                    timeout: 2000000
                })
                .then((res) => {
                    // 上传视频，返回结果，将视频地址插入到编辑器中
                    success(res.data.fileUrl, { title: file.name });
                });
        }
    }
};
</script>

<style lang="scss">
.tox-sidebar-wrap {
    display: flex;
    justify-content: center;
    .tox-edit-area {
        max-width: 1280px;
        border: 1px solid #3b9a9e;
    }
}
</style>
