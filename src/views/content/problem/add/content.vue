<template>
    <form-box ref="formBox" :form="form" :rules="rules">
        <div class="_cols1">
            <a-form-model-item label="标题" prop="title">
                <a-input v-model="form.title" allow-clear :max-length="200" placeholder="最多200个字符"></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="分类" prop="classId" ref="classId">
                <a-select v-model="form.classId" placeholder="请选择" @change="handleFormatForm('classId')">
                    <a-select-option v-for="(item, i) in map.typeList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="展示" prop="isShow">
                <a-radio-group v-model="form.isShow" name="radioGroup">
                    <a-radio :value="1">是</a-radio>
                    <a-radio :value="0">否</a-radio>
                </a-radio-group>
            </a-form-model-item>
            <a-form-model-item label="热门" prop="isHot">
                <a-radio-group v-model="form.isHot" name="radioGroup">
                    <a-radio :value="1">是</a-radio>
                    <a-radio :value="0">否</a-radio>
                </a-radio-group>
                <div class="form-desc">(热门打开后会推荐到问题首页)</div>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="权重" prop="sort">
                <a-input-number :min="0" v-model="form.sort" placeholder="请输入权重" :precision="0"></a-input-number>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="正文" prop="content">
                <editor placeholder="支持文本、视频和图片，内容大小无上限" v-model="form.content" />
            </a-form-model-item>
        </div>
        <template slot="footer">
            <a-button type="primary" @click="handleSubmit">{{ type === 1 ? '提交' : '更新' }}</a-button>
            <a-button class="_reset" @click="handleClose">取消</a-button>
        </template>
    </form-box>
</template>

<script>
import formMixin from 'common/mixins/form';
import editor from 'common/components/editor';

export default {
    name: 'model-edit',
    mixins: [formMixin],
    components: { editor },
    data() {
        return {
            map: {
                typeList: []
            },
            type: 1, // 1新建，2更新
            form: {},
            // 表单验证
            rules: {
                title: [{ required: true, message: '请输入标题' }],
                classId: [{ required: true, message: '请选择分类' }],
                isShow: [{ required: true, message: '请选择是否展示' }],
                isHot: [{ required: true, message: '请选择是否热门' }],
                sort: [{ required: true, message: '请输入权重' }],
                content: [{ required: true, message: '请输入正文' }]
            }
        };
    },
    created() {
        this.loadProblemInfo();
        this.loadClassifyList();
    },
    methods: {
        initData(obj) {
            this.type = obj ? 2 : 1;

            // 新增
            if (this.type === 1) {
                this.form = {
                    classId: undefined,
                    content: '',
                    isHot: 0,
                    isShow: 1,
                    sort: 0,
                    title: ''
                };
            } else {
                this.form = obj;
            }

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        handleClose() {
            const obj = this.$route;
            this.$router.push('/content/problem');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        // 加载详情
        async loadProblemInfo() {
            const id = this.$route.params.id;

            if (!id) {
                return this.initData();
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.problemInfo, {
                    params: { id: id }
                })
            );

            if (err) {
                return this.handleClose();
            }
            this.initData(res.data);
        },
        // 加载分类列表
        async loadClassifyList() {
            const [res, err] = await this.$http.awaitTo(this.$http.get(this.$api.problemClass));

            if (err) {
                return;
            }

            this.map.typeList = res.data.map(item => {
                return {
                    label: item.name,
                    value: item.id
                };
            });
        },
        // 更新|提交
        async changeProblem() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.addProblem, this.form, { wait: this.type === 1 ? '提交中' : '更新中' })
            );

            if (err) {
                return;
            }

            this.handleClose();
            this.$layer.success(this.type === 1 ? '新建成功' : '更新成功');
        },
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit() {
            const res = await this.$refs.formBox.validate();

            if (res) {
                this.changeProblem();
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
