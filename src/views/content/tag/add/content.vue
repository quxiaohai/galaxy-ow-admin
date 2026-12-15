<template>
    <form-box ref="formBox" title="标签信息设置" :form="form" :rules="rules">
        <div class="_cols1">
            <a-form-model-item label="内容标签名称" prop="name">
                <a-input
                    class="input"
                    allow-clear
                    v-model="form.name"
                    :max-length="20"
                    placeholder="请输入内容标签名称(20字以内)"
                ></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="内容标签概述" class="textarea-box" prop="instruction">
                <a-textarea
                    :auto-size="{ minRows: 2, maxRows: 2 }"
                    allow-clear
                    v-model="form.instruction"
                    :max-length="80"
                    placeholder="请输入内容标签概述(80字以内)"
                ></a-textarea>
                <div class="text-num">{{ form.instruction ? form.instruction.length : 0 }}/80</div>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="内容标签banner图" ref="bannerUrl" prop="bannerUrl">
                <image-upload
                    :src="bannerUrl"
                    @upload="handleUrl($event, 'bannerUrl')"
                    type="img">
                    <div class="upload-num" slot="text" slot-scope="data">图片({{ data.file.num }}/1)</div>
                </image-upload>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="是否在试用活动专区页展示" prop="isShowInTrial">
                <a-radio-group v-model="form.isShowInTrial">
                    <a-radio :value="1">是</a-radio>
                    <a-radio :value="0">否</a-radio>
                </a-radio-group>
            </a-form-model-item>
        </div>
        <template slot="footer">
            <a-button type="primary" @click="handleSubmit">{{ type === 1 ? '保存' : '更新' }}</a-button>
            <a-button class="_reset" @click="handleClose">取消</a-button>
        </template>
    </form-box>
</template>

<script>
import formMixin from 'common/mixins/form';
import clone from 'lib/json/clone';
import imageUpload from 'common/components/image-upload';
import reflectMap from 'common/util/reflect-map';

export default {
    name: 'buy-gifts-content',
    mixins: [formMixin],
    components: {
        imageUpload
    },
    data() {
        return {
            bannerUrl: null,
            type: 1,
            form: {
                name: '',
                isShowInTrial: 1,
                instruction: '',
                bannerUrl: null
            },
            rules: {
                name: [{ required: true, message: '请输入内容标签名称' }],
                instruction: [{ required: true, message: '请输入内容标签概述' }],
                bannerUrl: [{ required: true, message: '请上传内容标签banner图' }],
                isShowInTrial: [{ required: true, message: '请选择是否在试用活动专区页展示' }]
            }
        };
    },
    mounted() {
        this.loadTagInfo();
    },
    methods: {
        /********
         * 上传回调
         */
        handleUrl(opt, type) {
            this.form[type] = opt.fileList[0]?.url || '';
            this.$refs[type]?.onFieldChange();
        },
        // 显示
        async initData(obj) {
            if (!obj) {
                this.type = 1;
            } else {
                this.type = 2;
                this.form = reflectMap(this.form, obj);
                this.form.id = obj.id;
                this.bannerUrl = obj.bannerUrl;
            }

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        // 加载详情
        async loadTagInfo() {
            const id = this.$route.params.id;
            if (!id) {
                return this.initData();
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.contentTagInfo, {
                    params: {
                        id
                    }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.initData(res.data);
        },
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit() {
            const res = await this.$refs.formBox.validate();

            if (res) {
                const form = clone(this.form);
                form.type = 1;
                this.changeContentTag(form);
            }
        },
        // 新建 | 更新
        async changeContentTag(form) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.contentTagAdd, form, {
                    wait: this.type === 1 ? '新建中' : '更新中'
                })
            );

            if (err) {
                return;
            }

            this.handleClose();
            this.$layer.success(this.type === 1 ? '新建成功' : '更新成功');
            this.$emit('suc');
        },
        handleClose() {
            const obj = this.$route;
            this.$router.push('/content/tag');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.m-form-unit {
    ._cols1,
    ._cols2,
    ._cols3 {
        .ant-form-item {
            ::v-deep .ant-form-item-label {
                width: 220px !important;
            }
        }
    }


}

</style>
