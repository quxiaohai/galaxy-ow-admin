<template>
    <div>
        <div ref="editor"></div>
        <model-image ref="image" />
        <model-code ref="code" />
        <select-material @selected="handleUpload" ref="material" type="both" :multiple="100" />
        <model-tiny ref="tiny"/>
    </div>
</template>

<script>
import { bus } from 'lib/comp/bus';
import 'common/util/wang-editor';
import { FontSizeMenu, PaddingExtend, CustomColor, CustomBgColor, EditCode, EditWord } from './editor-extend';
import { getUploadPrivate } from 'common/util/upload-private';
import modelImage from './model-image';
import selectMaterial from 'common/components/select-material';
import modelTiny from 'common/components/editor/model-tiny';
import modelCode from './model-code';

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
            isFullscreen: false
        };
    },
    components: {
        modelImage,
        modelCode,
        selectMaterial,
        modelTiny
    },
    watch: {
        content(v) {
            if (v !== this.lastHtml) {
                this.editor?.txt.html(v || '');
            }
        }
    },
    beforeDestroy() {
        bus.$off('EDITOR.IMAGE', this.handleImage);
        bus.$off('EDITOR.CODE', this.handleCode);
        bus.$off('EDITOR.WORD', this.handleWord);
    },
    mounted() {
        this.initEditor();
        bus.$off('EDITOR.IMAGE', this.handleImage);
        bus.$off('EDITOR.CODE', this.handleCode);
        bus.$off('EDITOR.WORD', this.handleWord);
        bus.$on('EDITOR.IMAGE', this.handleImage);
        bus.$on('EDITOR.CODE', this.handleCode);
        bus.$on('EDITOR.WORD', this.handleWord);
    },
    methods: {
        handleImage({ editor, node }) {
            if (editor.id === this.editor.id) {
                this.$refs.image.showDrawer(node);
            }
        },
        handleCode({ editor }) {
            if (editor.id === this.editor.id) {
                this.$refs.code.showDrawer(editor, this.content);
            }
        },
        handleWord({ editor }) {
            if (editor.id === this.editor.id) {
                this.$refs.tiny.showDrawer(editor, this.content);
            }
        },
        initEditor() {
            const editor = new window.wangEditor(this.$refs.editor);
            editor.config.height = this.height || 300;
            editor.config.showLinkImg = false;
            editor.config.showLinkVideo = false;
            editor.config.zIndex = 8;
            editor.config.placeholder = this.placeholder || '请输入';
            editor.config.uploadImgAccept = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'jfif'];
            editor.config.uploadImgFromMedia = this.uploadImgFromMedia;
            // editor.config.customUploadVideo = this.customUploadVideo;
            editor.config.onchange = this.onchange;
            editor.config.menus = [
                'head',
                'bold',
                'fontName',
                'italic',
                'underline',
                'strikeThrough',
                'indent',
                'lineHeight',
                'foreColor',
                'backColor',
                'link',
                'list',
                'todo',
                'justify',
                'quote',
                'emoticon',
                'image',
                'table',
                'code',
                'splitLine',
                'undo',
                'redo'
            ];
            editor.config.fontSize = {
                '10px': { name: '10px', value: '10px' },
                '12px': { name: '12px', value: '12px' },
                '14px': { name: '14px', value: '14px' },
                '16px': { name: '16px', value: '16px' },
                '18px': { name: '18px', value: '18px' },
                '20px': { name: '20px', value: '20px' },
                '24px': { name: '24px', value: '24px' },
                '28px': { name: '28px', value: '28px' },
                '32px': { name: '32px', value: '32px' },
                '36px': { name: '36px', value: '36px' },
                '40px': { name: '40px', value: '40px' },
                '44px': { name: '44px', value: '44px' },
                '48px': { name: '48px', value: '48px' },
                '56px': { name: '56px', value: '56px' },
                '64px': { name: '64px', value: '64px' },
                '72px': { name: '72px', value: '72px' }
            }
            // 扩展填充设置
            window.wangEditor.registerMenu('customFontSize', FontSizeMenu);
            window.wangEditor.registerMenu('customColor', CustomColor);
            window.wangEditor.registerMenu('customBgColor', CustomBgColor);
            window.wangEditor.registerMenu('paddingExtend', PaddingExtend);
            window.wangEditor.registerMenu('editCode', EditCode);
            window.wangEditor.registerMenu('editWord', EditWord);
            editor.create();

            this.editor = editor;

            const full = document.querySelector(`#${editor.toolbarElemId}`)?.querySelector('.w-e-icon-fullscreen')
                ?.parentNode;
            if (full) {
                full.addEventListener('click', ev => {
                    this.isFullscreen = !this.isFullscreen;
                    bus.$emit('toggle.collapse', !this.isFullscreen);
                });
            }

            if (this.content) {
                this.editor?.txt.html(this.content || '');
            }
        },
        onchange(html) {
            this.lastHtml = html;
            this.$emit('change', html);
        },
        handleUpload(list) {
            let tpl = '';
            list.forEach(item => {
                if (item.type === 1) {
                    // 视频
                    tpl += `<video controls src="${item.resourceUrl}"/>`;
                } else if (item.type === 2) {
                    // 图片
                    tpl += `<img alt="${item.name}" src="${item.resourceUrl}"/>`;
                }
            });

            this.editor.cmd.do('insertHTML', '<br />');
            this.editor.cmd.do('insertHTML', tpl);
        },
        // 从素材库选
        uploadImgFromMedia() {
            this.$refs.material.show();
        },
        // 自定义上传图片
        customUploadImg(resultFiles, insertImgFn) {
            // resultFiles 是 input 中选中的文件列表
            // insertVideoFn 是获取图片 url 后，插入到编辑器的方法
            resultFiles.forEach(file => {
                const formData = new FormData();
                formData.append('file', file);

                this.$http
                    .post(this.$api.fileUpload, formData, {
                        wait: '上传中...',
                        timeout: 2000000,
                        headers: getUploadPrivate(this.$api.fileUpload.url)
                    })
                    .then(res => {
                        // 上传图片，返回结果，将视频地址插入到编辑器中
                        insertImgFn(res.data.url);
                    });
            });
        },
        // 自定义上传视频
        customUploadVideo(resultFiles, insertVideoFn) {
            // resultFiles 是 input 中选中的文件列表
            // insertVideoFn 是获取视频 url 后，插入到编辑器的方法
            resultFiles.forEach(file => {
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
                        insertVideoFn(res.data.url);
                    });
            });
        }
    }
};
</script>

<style scoped></style>
