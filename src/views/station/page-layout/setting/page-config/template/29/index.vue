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
                    <a-form-model-item label="按钮1文案" prop="button1Text">
                        <a-input allow-clear v-model="form.button1Text" placeholder="请输入按钮文案"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="按钮1URL" prop="button1Url">
                        <a-input allow-clear v-model="form.button1Url" placeholder="请输入按钮URL"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="按钮2文案" prop="button2Text">
                        <a-input allow-clear v-model="form.button2Text" placeholder="请输入按钮文案"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="按钮2URL" prop="button2Url">
                        <a-input allow-clear v-model="form.button2Url" placeholder="请输入按钮URL"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="Desktop背景图片" ref="mediaUrl" prop="mediaUrl">
                        <image-upload
                            type="img"
                            ref="upload"
                            @upload="handleUpload($event, 'mediaUrl')"
                            :src="form.mediaUrl"
                            :option="fileOption"
                        >
                            <div class="upload-num" slot="text" slot-scope="data">图片({{ data.file.num }}/1)</div>
                        </image-upload>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="Mobile背景图片" ref="mbMediaUrl" prop="mbMediaUrl">
                        <image-upload
                            type="img"
                            ref="upload"
                            @upload="handleUpload($event, 'mbMediaUrl')"
                            :src="form.mbMediaUrl"
                            :option="fileOption"
                        >
                            <div class="upload-num" slot="text" slot-scope="data">图片({{ data.file.num }}/1)</div>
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
    name: 'template-29',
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
                imgSize: 7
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
                    backgroundColor: '#ffffff',
                    title: '携手同行，让绿色 出行“骑”得更远',
                    desc: '期待与连锁商、供应商伙伴共创价值。\n欢迎充满热爱的年轻人加入GALAXY家族。',
                    button1Text: '商务合作',
                    button1Url: '',
                    button2Text: '加入星途',
                    button2Url: '',
                    mediaUrl: '',
                    mbMediaUrl: ''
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
