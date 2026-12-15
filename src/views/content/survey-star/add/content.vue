<template>
    <form-box ref="formBox" :form="form" :rules="rules">
        <div class="_cols2 flex-between">
            <a-form-model-item label="问卷原始路径" prop="originalUrl">
                <a-input :max-length="500" allow-clear v-model="form.originalUrl " :disabled="!isEdit"
                         placeholder="请输入原始路径，500字符以内"></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="是否需要登录" prop="loginFlag">
                <a-radio-group v-model="form.loginFlag">
                    <a-radio :value="1">是</a-radio>
                </a-radio-group>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="备注" prop="remark">
                <a-textarea
                    :auto-size="{ minRows: 3, maxRows: 3 }"
                    :max-length="100"
                    v-model="form.remark"
                    allow-clear
                ></a-textarea>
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
import { isArray } from 'lib/util/dataType';
import clone from 'lib/json/clone';
import reflectMap from 'common/util/reflect-map';

export default {
    name: 'Content',
    mixins: [formMixin],
    data() {
        return {
            isEdit: false,
            type: 1, // 1新建，2更新
            form: {
                originalUrl: '',
                loginFlag: 1,
                remark: ''
            }, // 表单数据
            isArray,
            // 表单验证
            rules: {
                originalUrl: [{ required: true, message: '请输入原始路径' }],
                loginFlag: [{ required: true, message: '请选择是否需要登录' }]
            }
        };
    },
    mounted() {
        this.handleInfo();
    },
    methods: {
        // 显示
        async initData(obj) {
            // this.type = !obj ? 1 : 2;
            if (!obj) {
                this.type === 1;
                this.isEdit = true;
            } else {
                this.type === 2;
                this.isEdit = false;
                this.form = reflectMap(clone(this.form), obj);
                this.form.id = obj.id;
            }

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        /// 关闭当前页
        handleClose() {
            const obj = this.$route;
            this.$router.push('/content/survey-star');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        // 新建 | 更新
        async changeSurvey(form) {
            const [, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.addQuestionnaireStar, form, {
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
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit() {
            const res = await this.$refs.formBox.validate();
            if (res) {
                const form = clone(this.form);
                if (!form.originalUrl.includes('https://www.wjx.cn')) {
                    this.$layer.toast('请输入正确的原始路径');
                } else {
                    const arr = form.originalUrl.replace('https://www.wjx.cn/', '').split('/');
                    const suffix = arr[1].split('.');
                    form.placeUrl = `${process.env.ACTIVITY_URL}/survey-star?v1=${suffix[0]}&v2=${suffix[1]}&v3=${form.loginFlag}`;
                    this.changeSurvey(form);
                }
            }
        },
        // 加载详情
        async handleInfo() {
            const id = this.$route.params.id;

            if (!id) {
                return this.initData();
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.getQuestionnaireStarInfo, {
                    params: { id: id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.initData(res.data);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
