<template>
    <div class="template-9-box template-box">
        <form-box v-if="form" ref="formBox" class="_small" :form="form" :rules="rules">
            <div class="scroll-view" ref="scrollView" :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="模块名称" prop="name">
                        <a-input allow-clear v-model="current.name" placeholder="最多30个字" :max-length="30"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="主题" prop="theme">
                        <a-radio-group v-model="form.theme">
                            <a-radio value="dark">深色</a-radio>
                            <a-radio value="light">浅色</a-radio>
                        </a-radio-group>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="标题" prop="title">
                        <a-input allow-clear v-model="form.title"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="描述" prop="desc">
                        <a-textarea allow-clear v-model="form.desc"></a-textarea>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="副标题" prop="subtitle">
                        <a-input allow-clear v-model="form.subtitle"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="按钮文案" prop="buttonText">
                        <a-input allow-clear v-model="form.buttonText" placeholder="请输入按钮文案"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="按钮URL" prop="buttonUrl">
                        <a-input allow-clear v-model="form.buttonUrl" placeholder="请输入按钮URL"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="图片/视频" ref="mediaUrl" prop="mediaUrl">
                        <image-upload
                            type="both"
                            ref="upload"
                            thumbnail
                            @upload="handleUpload($event, 'mediaUrl')"
                            :src="form.mediaUrl"
                            :option="fileOption"
                        >
                            <div class="upload-num" slot="text" slot-scope="data">
                                图片/视频({{ data.file.num }}/1)
                            </div>
                        </image-upload>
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
import clone from 'lib/json/clone';
import { bind, unbind } from 'lib/comp/bus';
import dataComparison from 'common/util/data-comparison';
import colorPicker from 'common/plugin/color-picker/components/Sketch';
import formMixin from 'common/mixins/form';
import imageUpload from 'common/components/image-upload/index.vue';

export default {
    name: 'template-9',
    mixins: [formMixin],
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
                desc: [{ required: true, message: '请输入描述' }],
                mediaUrl: [{ required: true, message: '请上传媒体' }]
            }
        };
    },
    mounted() {
        this.initData();
        bind('PAGE.CONFIG.SAVE', this.handleSubmit);
        bind('CHANGE.MENU.BEFORE', this.handleComparison);
        bind('CHANGE.MODULE.BEFORE', this.handleComparison);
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
            return this.$store.getters.getPageConfigSelect || {};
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
                videoSize: 100,
                poster: true,
                crop: {width: 640, height: 400},
            };
        }
    },
    components: {
        imageUpload,
        colorPicker
    },
    methods: {
        initData() {
            if (this.current.children.length === 0) {
                this.current.children.push({
                    id: '',
                    backgroundColor: '#000201',
                    title: '品牌故事',
                    desc: '',
                    theme: 'dark',
                    subtitle: '愿景与使命：让绿色出行触手可及',
                    buttonText: '了解更多',
                    buttonUrl: '',
                    mediaUrl: ''
                });
            }

            this.$nextTick(() => {
                this.initChange();
            });
        },
        // 初始化数据变更
        initChange() {
            if (this.current.status === 'change' && !this.current.change) {
                this._cache_data = clone(this.form);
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
        handleComparison({ oldId }) {
            if (
                this.current.id === oldId &&
                this.current.status === 'change' &&
                !this.current.change &&
                this._cache_data
            ) {
                this.current.change = !dataComparison(this.form, this._cache_data);
            }

            if (this.$refs.scrollView) {
                this.$refs.scrollView.scrollTop = 0;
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
