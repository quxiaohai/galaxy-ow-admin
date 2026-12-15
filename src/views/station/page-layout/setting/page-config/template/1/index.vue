<template>
    <div class="template-1-box template-box">
        <form-box v-if="form" ref="formBox" class="_small" :form="form" :rules="rules">
            <div class="scroll-view" ref="scrollView" :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="模块名称" prop="name">
                        <a-input allow-clear v-model="current.name" placeholder="最多30个字" :max-length="30"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="标题" prop="title">
                        <a-textarea allow-clear placeholder="请输入标题" v-model="form.title" />
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="描述" prop="desc">
                        <a-textarea allow-clear placeholder="请输入描述" v-model="form.desc" />
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="Deskop高度">
                        <a-input-number v-model="form.desktopHeight" />
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="Mobile高度">
                        <a-input-number v-model="form.mobileHeight" />
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="Deskop图片/视频" ref="mediaUrl" prop="mediaUrl">
                        <image-upload
                            type="both"
                            ref="upload"
                            thumbnail
                            @upload="handleUpload($event, 'mediaUrl')"
                            :src="mediaUrl"
                            :option="fileOption"
                        >
                            <div class="upload-num" slot="text" slot-scope="data">图片/视频({{ data.file.num }}/1)</div>
                        </image-upload>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="Mobile图片/视频" ref="mbMediaUrl" prop="mbMediaUrl">
                        <image-upload
                            type="both"
                            ref="upload"
                            thumbnail
                            @upload="handleUpload($event, 'mbMediaUrl')"
                            :src="mbMediaUrl"
                            :option="fileOption"
                        >
                            <div class="upload-num" slot="text" slot-scope="data">图片/视频({{ data.file.num }}/1)</div>
                        </image-upload>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="链接" prop="link">
                        <a-textarea allow-clear placeholder="请输入链接" v-model="form.link" />
                    </a-form-model-item>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        背景颜色
                        <span class="dark">（{{ form.backgroundColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: form.backgroundColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="form.backgroundColor" />
                        </a-dropdown>
                    </div>
                </div>
            </div>
        </form-box>
    </div>
</template>

<script>
import { bind, unbind } from 'lib/comp/bus';
import clone from 'lib/json/clone';
import dataComparison from 'common/util/data-comparison';
import colorPicker from 'common/plugin/color-picker/components/Sketch';
import imageUpload from 'common/components/image-upload/index.vue';

export default {
    name: 'card-panel',
    data() {
        return {
            rules: {
                name: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (!this.current.name) {
                                callback('请输入模块名称');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                title: [{ required: true, message: '请输入标题' }],
                mediaUrl: [{ required: true, message: '请上传图片/视频' }],
                mbMediaUrl: [{ required: true, message: '请上传图片/视频' }]
            },
            mediaUrl: '',
            mbMediaUrl: ''
        };
    },
    components: {
        imageUpload,
        colorPicker
    },
    mounted() {
        bind('PAGE.CONFIG.SAVE', this.handleSubmit);
        bind('CHANGE.MENU.BEFORE', this.handleComparison);
        bind('CHANGE.MODULE.BEFORE', this.handleComparison);
        this.initData();
    },
    beforeDestroy() {
        unbind('PAGE.CONFIG.SAVE', this.handleSubmit);
        unbind('CHANGE.MENU.BEFORE', this.handleComparison);
        unbind('CHANGE.MODULE.BEFORE', this.handleComparison);
    },
    watch: {
        selected() {
            this.initData();
        }
    },
    computed: {
        boxStyle() {
            const height = this.$store.state.screenHeight;
            return {
                height: height - 200 + 'px'
            };
        },
        current() {
            return this.$store.getters.getPageConfigSelect;
        },
        form() {
            return this.current.children?.[0];
        },
        selected() {
            return this.$store.state.pageConfig.selected;
        },
        fileOption() {
            return {
                imgSize: 7,
                videoSize: 20,
                poster: true
            };
        }
    },
    methods: {
        initData() {
            if (this.current.children.length === 0) {
                this.current.children.push({
                    title: '',
                    desc: '',
                    desktopHeight: 0,
                    mobileHeight: 0,
                    mediaUrl: '',
                    mbMediaUrl: '',
                    link: '',
                    backgroundColor: '#ffffff'
                });
                this.mediaUrl = '';
                this.mbMediaUrl = '';
            }
            this.$nextTick(() => {
                this.initChange();
            });
        },
        // 初始化数据变更
        initChange() {
            if (this.current.status === 'change' && !this.current.change) {
                const data = clone(this.form);
                this._cache_data = data;
                this.mediaUrl = data.mediaUrl;
                this.mbMediaUrl = data.mbMediaUrl;
            }
        },
        /********
         * 上传回调
         */
        handleUpload(opt, field) {
            this.form[field] = opt.fileList[0]?.url || '';
            this.$nextTick(() => {
                this.$refs[field].onFieldChange();
            });
        },
        // 对比
        handleComparison({ oldId }) {
            if (
                this.current.id === oldId &&
                this.current.status === 'change' &&
                !this.current.change &&
                this._cache_data
            ) {
                const data = clone(this.current);
                delete data.children;
                this.current.change = !dataComparison(data, this._cache_data);
            }
            this.formVerify(this.current);
        },
        /**********
         * 验证是否通过
         */
        async formVerify(data) {
            if (!data.change) {
                return false;
            }

            const res = await this.$refs.formBox.validate();
            if (res) {
                data.__verify__ = true;
            } else {
                data.__verify__ = false;
                this.$el.querySelectorAll('.ant-form-item-with-help')?.forEach((item) => {
                    item.classList.remove('ant-form-item-with-help');
                });

                this.$el.querySelectorAll('.has-error')?.forEach((item) => {
                    item.classList.remove('has-error');
                    item.querySelector('.ant-form-explain').style.display = 'none';
                });
            }
        },
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit({ onSubmit }) {
            const res = await this.$refs.formBox.validate();

            if (res) {
                onSubmit({
                    data: clone(this.current),
                    type: 0,
                    done: () => {
                        this.initChange();
                    }
                });
            }
        }
    }
};
</script>
