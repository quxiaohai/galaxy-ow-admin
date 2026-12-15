<template>
    <div
        class="m-login-wrapper"
        :class="{frame: isIframe}"
        v-if="showPage">
        <div class="content flex-right">
            <div class="form-box">
                <a-form layout="horizontal" :form="form" @submit="handleSubmit">
                    <a-form-item :validate-status="userNameError() ? 'error' : ''" :help="userNameError() || ''">
                        <a-input
                            v-decorator="['username', { rules: [{ required: true, message: '请输入用户名!' }] }]"
                            placeholder="请输入用户名"
                        >
                            <a-icon slot="prefix" type="user" style="color:rgba(0,0,0,.25)"></a-icon>
                        </a-input>
                    </a-form-item>
                    <a-form-item
                        class="form-item"
                        :validate-status="passwordError() ? 'error' : ''"
                        :help="passwordError() || ''"
                    >
                        <a-input
                            v-decorator="['password', { rules: [{ required: true, message: '请输入密码!' }] }]"
                            type="password"
                            placeholder="请输入密码"
                        >
                            <a-icon slot="prefix" type="lock" style="color:rgba(0,0,0,.25)"></a-icon>
                        </a-input>
                    </a-form-item>
                    <a-form-item class="form-item">
                        <a-checkbox v-model="checkAccount">
                            记住账号
                        </a-checkbox>
                    </a-form-item>
                    <a-form-item>
                        <a-button type="primary" html-type="submit" :disabled="hasErrors(form.getFieldsError())" block>
                            登录
                        </a-button>
                    </a-form-item>
                </a-form>
            </div>
        </div>
    </div>
</template>

<script>
import { ACCOUNT, USER, TABS } from 'common/util/constant';
import storage from 'lib/util/storage';
import { isArray } from 'lib/util/dataType';
import { overseaMallUrl } from 'common/util/mall-url';
import query from 'lib/json/query';

function hasErrors(fieldsError) {
    return Object.keys(fieldsError).some(field => fieldsError[field]);
}

export default {
    data() {
        return {
            checkAccount: true,
            showPage: true,
            hasErrors,
            form: this.$form.createForm(this),
            isIframe: window.top !== window.self
        };
    },
    created() {
        this.$store.commit('logout');
        if (this.$router.apps.length > 1) {
            this.showPage = false;
            location.reload();
        }
    },
    mounted() {
        this.$nextTick(() => {
            this.form.setFieldsValue({
                username: storage.get(ACCOUNT) || ''
            });
            // To disabled submit button at the beginning.
            this.form.validateFields();
        });

        storage.session.clear(TABS);
    },
    computed: {
        overseaUrl() {
            return this.getOverseaUrl(overseaMallUrl().base + '/');
        }
    },
    methods: {
        // Only show error after a field is touched.
        userNameError() {
            const { getFieldError, isFieldTouched } = this.form;
            return isFieldTouched('username') && getFieldError('username');
        },
        // Only show error after a field is touched.
        passwordError() {
            const { getFieldError, isFieldTouched } = this.form;
            return isFieldTouched('password') && getFieldError('password');
        },
        handleSubmit(e) {
            e.preventDefault();
            this.form.validateFields((err, values) => {
                if (!err) {
                    this.login({
                        username: values.username,
                        password: values.password
                    });
                }
            });
        },
        async login(data) {
            // const fp = await FingerprintJS.load();
            // const result = await fp.get();
            //
            // const visitorId = result.visitorId;
            this.$layer.wait('登录中');

            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.login, data, {
                    wait: '登录中'
                })
            );

            if (err) {
                return false;
            }

            // The HTTP wrapper returns the response body. Keep supporting APIs
            // that wrap the token payload in a `data` field.
            this.loginSuccess(res && res.data ? res.data : res, res.data.admin.username);
        },
        loginSuccess(res, user) {
            storage.set(USER, {
                roleName: res.admin.displayName,
                username: user
            });
            this.$store.commit('token', res);

            const url = this.$route.query.url;
            if (url) {
                const path = decodeURIComponent(url);
                if (path.includes('/login') || path.includes('%')) {
                    this.$router.push({ path: '/' });
                } else {
                    this.$router.push({ path: path });
                }
            } else {
                this.$router.push({ path: '/' });
            }

            if (this.checkAccount) {
                storage.set(ACCOUNT, user);
            } else {
                storage.clear(ACCOUNT);
            }

            this.$notification.success({
                message: '欢迎',
                description: `${user}，欢迎回来`
            });
            this.$store.dispatch('menuList', true);
        },
        getOverseaUrl(path) {
            return query.url(path);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.m-login-wrapper {
    position: absolute;
    width: 100%;
    height: 100%;
    background: url('../../../assets/images/login-bg.jpg') no-repeat;
    background-size: cover;

    .toOversea {
        margin-top: 40px;
        margin-left: 90%;
    }

    &.frame {
        .content {
            .form-box {
                padding: 70px 30px 0;
                width: 90%;
                margin: 0 auto;
            }
        }
    }

    .content {
        width: 790px;
        height: 384px;
        @include center;
        background: url('../../../assets/images/login-form-bg.jpg') no-repeat;
        background-size: 100% 100%;

        .form-box {
            width: 44%;
            margin-top: 31px;
            box-sizing: border-box;
            padding: 0 24px;

            .form-item {
                margin-bottom: 0;
            }
        }
    }
}
</style>
