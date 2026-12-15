<template>
    <a-drawer :title="title" placement="right" width="800" :visible="visible" @close="handleClose">
        <a-spin :spinning="loading">
            <form-box class="_drawer" ref="formBox" :form="form" :rules="rules">
                <div class="_cols1">
                    <a-form-model-item label="菜单名称" prop="name">
                        <a-input v-model="form.name" allow-clear :max-length="30" placeholder="最多30个字符"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="菜单权限" prop="code">
                        <a-input v-model="form.code" allow-clear :max-length="30" placeholder="最多20个字符"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols2 flex-between">
                    <a-form-model-item label="菜单类型" prop="type">
                        <a-radio-group v-model="form.type">
                            <a-radio :value="1">菜单</a-radio>
                            <a-radio :value="2">按钮</a-radio>
                        </a-radio-group>
                    </a-form-model-item>
                    <a-form-model-item label="菜单排序" prop="sort">
                        <a-input-number
                            :precision="0"
                            :min="0"
                            v-model="form.sort"
                            placeholder="请输入排序"
                        ></a-input-number>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="菜单图标" prop="icon">
                        <a-input v-model="form.icon" allow-clear :max-length="20" placeholder="最多20个字符"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="菜单URL" prop="url">
                        <a-input v-model="form.url" allow-clear :max-length="120" placeholder="最多120个字符"></a-input>
                    </a-form-model-item>
                </div>
                <div class="_cols1">
                    <a-form-model-item label="接口URI" prop="uri">
                        <a-input v-model="form.uri" allow-clear :max-length="120" placeholder="最多120个字符"></a-input>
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
import formMixin from 'common/mixins/form';
import loadingMixin from 'common/mixins/loading';

export default {
    name: 'model-edit',
    mixins: [formMixin, loadingMixin],
    data() {
        return {
            visible: false,
            isEdit: false,
            title: '',
            type: 1,
            form: {},
            // 表单验证
            rules: {
                name: [{ required: true, message: '请输入菜单名称' }],
                code: [{ required: true, message: '请输入菜单权限' }],
                type: [{ required: true, message: '请选择菜单类型' }],
                sort: [{ required: true, message: '请输入菜单排序' }]
            }
        };
    },
    methods: {
        showDrawer(obj, title, type, isParent) {
            this.title = title;
            this.visible = true;
            this.type = type;

            // 新增
            if (type === 1) {
                this.form = {
                    name: '',
                    code: '',
                    icon: '',
                    type: 1,
                    url: '',
                    uri: '',
                    sort: 0,
                    parentId: isParent ? obj.parentId : obj.id
                };
            } else if (type === 2) {
                this.form = obj;
            } else if (type === 3) {
                this.form = {
                    name: obj.name,
                    code: obj.code,
                    icon: obj.icon,
                    type: obj.type,
                    url: obj.url,
                    uri: obj.uri,
                    sort: obj.sort,
                    parentId: isParent ? obj.parentId : obj.id
                };

                this.type = 1;
            }

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        handleClose() {
            this.visible = false;
        },
        // 更新|新建
        async changeMenu() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.addMenu, this.form, {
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
                this.changeMenu();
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
