<template>
    <model-box v-model="visible" :offset="{top: -30}">
        <a-spin :spinning="confirmLoading">
            <a-form-model
                ref="ruleForm"
                :model="form"
                :rules="rules"
                :label-col="labelCol"
                :wrapper-col="wrapperCol"
            >
                <a-form-model-item label="原密码" prop="old_pass">
                    <a-input-password allow-clear v-model.trim="form.old_pass" placeholder="请输入原密码"></a-input-password>
                </a-form-model-item>
                <a-form-model-item label="新密码" prop="new_pass">
                    <a-input-password allow-clear v-model.trim="form.new_pass" placeholder="请输入新密码"></a-input-password>
                </a-form-model-item>
                <a-form-model-item label="确认密码" prop="password">
                    <a-input-password allow-clear v-model.trim="form.password" placeholder="请输入确认密码"></a-input-password>
                </a-form-model-item>
                <a-form-model-item :wrapper-col="{ span: 16, offset: 5 }">
                    <a-button type="primary" @click="onSubmit">
                        更新
                    </a-button>
                    <a-button class="_reset" @click="onClose">
                        取消
                    </a-button>
                </a-form-model-item>
            </a-form-model>
        </a-spin>
    </model-box>
</template>

<script>
import CryptoJS from 'crypto-js';

export default {
    name: 'update-pwd',
    data() {
        return {
            visible: false,
            confirmLoading: false,
            form: {sort: ''},
            labelCol: {
                xs: {span: 24},
                sm: {span: 5}
            },
            wrapperCol: {
                xs: {span: 24},
                sm: {span: 16}
            },
            // 表单验证
            rules: {
                new_pass: [
                    {required: true, message: '请输入新密码!'}
                ],
                old_pass: [
                    {required: true, message: '请输入原密码!'}
                ],
                password: [
                    {
                        required: true, validator: (rules, value, callback) => {
                            if (value === '') {
                                callback('请输入确认密码!');
                            } else if (value !== this.form.new_pass) {
                                callback('两次密码输入不一致!');
                            } else {
                                callback();
                            }
                        }
                    }
                ]
            }
        };
    },
    watch: {
        $route() {
            this.onClose();
        }
    },
    methods: {
        onShow() {
            this.form = {
                new_pass: '',
                old_pass: '',
                password: ''
            };
            this.visible = true;
            this.$nextTick(() => {
                this.$refs.ruleForm.clearValidate();
            });
        },
        onClose() {
            this.visible = false;
        },
        // 更新
        async changePwd() {
            const vm = this;
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.updatePwd,
                    this.form,
                    {
                        before(opts) {
                            opts.data.old_pass = vm.getEncrypt(vm.form.old_pass, opts.headers['APP-TIMESTAMP']);
                            opts.data.password = vm.getEncrypt(vm.form.password, opts.headers['APP-TIMESTAMP']);
                            return opts;
                        }
                    }
                )
            );

            this.confirmLoading = false;
            if (err) {
                return;
            }

            this.onClose();
            this.$layer.toast('更新成功')
                .then(res => {
                    this.$store.commit('logout');
                    this.$router.push({path: '/login', query: {url: location.hash.substr(1)}});
                });
        },
        getEncrypt(word, time) {
            const key = CryptoJS.enc.Utf8.parse(time + '8vGXNh89O5iQpb0KbUipzYXNxZXk94lx'); // 密钥
            const iv = CryptoJS.enc.Utf8.parse('20200930');   //八位数作为密钥偏移量
            let encrypted = CryptoJS.TripleDES.encrypt(word, key, {
                iv: iv,
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7
            });
            return encrypted.toString(); //  加密出来为
        },
        onSubmit() {
            this.$refs.ruleForm.validate(valid => {
                if (valid) {
                    this.confirmLoading = true;
                    this.changePwd();
                } else {
                    return false;
                }
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.ant-spin-nested-loading {
    width: 500px;
    padding: 30px 15px 10px;
    box-shadow: 3px 3px 12px rgba($c0, 0.2);
    background-color: $c1;
    border-radius: 8px;

    .form-desc {
        padding-left: 0;
    }
}
</style>
