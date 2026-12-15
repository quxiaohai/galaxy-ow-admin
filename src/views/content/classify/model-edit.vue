<template>
    <a-drawer :title="title" placement="right" width="800" :visible="visible" @close="handleClose">
        <a-spin :spinning="loading">
            <form-box class="_drawer" ref="formBox" :form="form" :rules="rules">
                <div class="_cols1">
                    <a-form-model-item label="分类名称" prop="name">
                        <a-input v-model="form.name" allow-clear :max-length="30" placeholder="最多30个字符"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="说明" prop="description" class="textarea-box">
                        <a-textarea
                            :auto-size="{ minRows: 4, maxRows: 4 }"
                            allow-clear
                            v-model="form.description"
                            placeholder="请输入说明"
                        ></a-textarea>
                        <div class="text-num" v-if="form.description">{{ byteLength(form.description) }}/100</div>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="权重" prop="sort">
                        <a-input-number
                            :precision="0"
                            :min="0"
                            v-model="form.sort"
                            placeholder="请输入权重"
                        ></a-input-number>
                    </a-form-model-item>
                </div>

                <div class="btn-group flex-left">
                    <a-button type="primary" @click="handleSubmit">{{ type === 1 ? '提交' : '更新' }}</a-button>
                    <a-button class="_reset" @click="handleClose">取消</a-button>
                </div>
            </form-box>
        </a-spin>
    </a-drawer>
</template>

<script>
import byteLength from 'lib/str/byteLength';
import formMixin from 'common/mixins/form';
import loadingMixin from 'common/mixins/loading';

export default {
    name: 'model-edit',
    mixins: [formMixin, loadingMixin],
    data() {
        return {
            byteLength,
            visible: false,
            title: '',
            type: 1,
            form: {},
            // 表单验证
            rules: {
                name: [{ required: true, message: '请输入分类名称' }],
                description: [{ required: true, max: 100, msg: '请输入说明', validator: this.validator }],
                sort: [{ required: true, message: '请输入权重' }]
            }
        };
    },
    methods: {
        /*********
         * 验证规则
         * @param rule
         * @param value
         * @param callback
         */
        validator(rule, value, callback) {
            if (value === '') {
                callback(rule.msg);
            } else if (byteLength(value) > rule.max) {
                callback(`最多只能输入${rule.max}个字符`);
            } else {
                callback();
            }
        },
        showDrawer(obj, title) {
            this.title = title;
            this.visible = true;
            this.type = obj ? 2 : 1;

            // 新增
            if (this.type === 1) {
                this.form = {
                    name: '',
                    description: '',
                    sort: 0
                };
            } else {
                this.form = obj;
            }

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        handleClose() {
            this.visible = false;
        },
        // 更新|新建
        async changeClassify() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.addClassify, this.form, {
                    loading: this.setLoading
                })
            );

            this.confirmLoading = false;
            if (err) {
                return;
            }

            this.handleClose();
            this.$layer.success(this.type === 1 ? '新建成功' : '更新成功');
            this.$emit('suc');
        },
        /**********
         * 提交表单
         */
        async handleSubmit() {
            const res = await this.$refs.formBox.validate();

            if (res) {
                this.changeClassify();
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.btn-group {
    padding-left: 100px;
}

.m-form-box {
    ::v-deep .ql-container {
        height: 200px;
    }
}
</style>
