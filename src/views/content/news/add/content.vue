<template>
    <form-box ref="formBox" :form="form" :rules="rules">
        <div class="_cols1">
            <a-form-model-item label="标题" prop="title">
                <a-input v-model="form.title" allow-clear :max-length="200" placeholder="最多200个字符"></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="描述" prop="description">
                <a-textarea
                    :auto-size="{ minRows: 2, maxRows: 2 }"
                    allow-clear
                    v-model="form.description"
                    :max-length="500"
                    placeholder="请输入"
                ></a-textarea>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="主图" ref="main_image" prop="main_image">
                <image-upload
                    type="img"
                    ref="upload"
                    @upload="handleUpload($event, 'main_image')"
                    :src="form.main_image"
                    :option="fileOption"
                >
                    <div class="upload-num" slot="text" slot-scope="data">图片({{ data.file.num }}/1)</div>
                </image-upload>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="作者" prop="author">
                <a-input v-model="form.author" allow-clear :max-length="20" placeholder="最多20个字符"></a-input>
            </a-form-model-item>
            <a-form-model-item label="分类" prop="category">
                <a-select v-model="form.category" placeholder="请选择">
                    <a-select-option v-for="(item, i) in map.typeList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="发布时间" prop="date">
                <a-date-picker style="width: 100%" valueFormat="YYYY-MM-DD" v-model="form.date" />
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
import clone from 'lib/json/clone';
import calendar from 'lib/util/calendar';
import imageUpload from 'common/components/image-upload/index.vue';

export default {
    name: 'news-add',
    mixins: [formMixin],
    components: { imageUpload, editor },
    data() {
        return {
            map: {
                typeList: [
                    { label: '公司新闻', value: 1 },
                    { label: '行业资讯', value: 2 },
                    { label: '媒体报道', value: 3 }
                ]
            },
            type: 1, // 1新建，2更新
            form: {},
            // 表单验证
            rules: {
                title: [{ required: true, message: '请输入标题' }],
                description: [{ required: true, message: '请输入描述' }],
                main_image: [{ required: true, message: '请上传主图' }],
                author: [{ required: true, message: '请输入作者' }],
                date: [{ required: true, message: '请选择发布时间' }],
                category: [{ required: true, message: '请选择分类' }],
                content: [{ required: true, message: '请输入正文' }]
            },
            fileOption: {
                imgSize: 5,
                videoSize: 20,
                poster: true
            }
        };
    },
    created() {
        this.loadNewsInfo();
    },
    methods: {
        initData(obj) {
            this.type = obj ? 2 : 1;
            // 新增
            if (this.type === 1) {
                this.form = {
                    category: undefined,
                    content: '',
                    author: '',
                    date: calendar.format(Date.now(), 'yyyy-MM-dd'),
                    title: '',
                    description: '',
                    main_image: ''
                };
            } else {
                this.form = obj;
            }

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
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
        handleClose() {
            const obj = this.$route;
            this.$router.push('/content/news');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        // 加载详情
        async loadNewsInfo() {
            const id = this.$route.params.id;

            if (!id) {
                return this.initData();
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.newsInfo, {
                    params: { id: id }
                })
            );

            if (err) {
                return this.handleClose();
            }
            this.initData(res.data);
        },
        // 更新|提交
        async addNews() {
            const form = clone(this.form);
            const [res, err] = await this.$http.awaitTo(this.$http.post(this.$api.addNews, form, { wait: '提交中' }));

            if (err) {
                return;
            }

            this.handleClose();
            this.$layer.success('新建成功');
        },
        // 更新|提交
        async changeNews() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.put(this.$api.editNews, this.form, { wait: '更新中', params: { id: this.form.id } })
            );

            if (err) {
                return;
            }

            this.handleClose();
            this.$layer.success('更新成功');
        },
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit() {
            const res = await this.$refs.formBox.validate();

            if (res) {
                if (this.type === 1) {
                    this.addNews();
                } else {
                    this.changeNews();
                }
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
</style>
