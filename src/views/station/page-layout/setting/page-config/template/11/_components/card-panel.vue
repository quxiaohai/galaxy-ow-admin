<template>
    <div class="banner-panel template-box">
        <form-box v-if="current" ref="formBox" class="_small" :form="current" :rules="rules">
            <div class="scroll-view" ref="scrollView" :style="boxStyle">
                <div class="_cols1 top">
                    <a-form-model-item label="模块名称" prop="name">
                        <a-input allow-clear v-model="current.name" placeholder="最多30个字" :max-length="30"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="标题" prop="title">
                        <a-input v-model="current.title" />
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="Desktop背景图片" ref="backgroundImg" prop="backgroundImg">
                        <image-upload
                            type="img"
                            ref="upload"
                            @upload="handleUpload($event, 'backgroundImg')"
                            :src="backgroundImg"
                            :option="fileOption"
                        >
                            <div class="upload-num" slot="text" slot-scope="data">背景图片({{ data.file.num }}/1)</div>
                        </image-upload>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="Mobile背景图片" ref="mbBackgroundImg" prop="mbBackgroundImg">
                        <image-upload
                            type="img"
                            ref="upload"
                            @upload="handleUpload($event, 'mbBackgroundImg')"
                            :src="mbBackgroundImg"
                            :option="fileOption"
                        >
                            <div class="upload-num" slot="text" slot-scope="data">背景图片({{ data.file.num }}/1)</div>
                        </image-upload>
                    </a-form-model-item>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        主题样式
                        <span class="dark">（{{ current.theme === 'style-2' ? '样式二' : '样式一' }}）</span>
                    </div>
                    <div class="action">
                        <a-radio-group v-model="current.theme">
                            <a-radio-button value="style-1"> 样式一 </a-radio-button>
                            <a-radio-button value="style-2"> 样式二 </a-radio-button>
                        </a-radio-group>
                    </div>
                </div>
                <div class="style-box flex-between">
                    <div class="name flex-left">
                        背景颜色
                        <span class="dark">（{{ current.backgroundColor }}）</span>
                    </div>
                    <div class="action">
                        <a-dropdown :trigger="['click']">
                            <div class="color-box" :style="{ backgroundColor: current.backgroundColor }"></div>
                            <color-picker slot="overlay" color-type="hex" v-model="current.backgroundColor" />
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
                title: [{ required: true, message: '请输入标题' }]
            },
            backgroundImg: '',
            mbBackgroundImg: ''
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
        this.initChange();
    },
    beforeDestroy() {
        unbind('PAGE.CONFIG.SAVE', this.handleSubmit);
        unbind('CHANGE.MENU.BEFORE', this.handleComparison);
        unbind('CHANGE.MODULE.BEFORE', this.handleComparison);
    },
    watch: {
        selected() {
            this.initChange();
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
        // 初始化数据变更
        initChange() {
            if (this.current.status === 'change' && !this.current.change) {
                const data = clone(this.current);
                delete data.children;
                this._cache_data = data;
                this.backgroundImg = data.backgroundImg;
                this.mbBackgroundImg = data.mbBackgroundImg;
            }
        },
        /********
         * 上传回调
         */
        handleUpload(opt, field) {
            this.current[field] = opt.fileList[0]?.url || '';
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
