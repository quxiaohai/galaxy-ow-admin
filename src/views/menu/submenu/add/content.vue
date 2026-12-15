<template>
    <form-box ref="formBox" :form="form" :rules="rules">
        <div class="_cols2 flex-between">
            <a-form-model-item label="菜单名称" prop="name">
                <a-input allow-clear v-model="form.name" placeholder="请输入菜单名称" :max-length="30"></a-input>
            </a-form-model-item>
            <a-form-model-item label="菜单URL" prop="linkUrl">
                <a-input allow-clear v-model="form.linkUrl" placeholder="请输入菜单URL"></a-input>
            </a-form-model-item>
        </div>
        <template v-if="$route.query.category === '2'">
            <div class="_deep-title"><div class="name">图文配置</div></div>
            <div class="_cols2 flex-between">
                <a-form-model-item label="图文1-名称" prop="name1">
                    <a-input allow-clear v-model="form.name1" placeholder="请输入图文1名称" :max-length="30"></a-input>
                </a-form-model-item>
                <a-form-model-item label="图文1-URL" prop="linkUrl1">
                    <a-input allow-clear v-model="form.linkUrl1" placeholder="请输入图文1URL"></a-input>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="图文1-图片" ref="imageUrl1" prop="imageUrl1">
                    <image-upload
                        type="both"
                        ref="upload"
                        thumbnail
                        @upload="handleUpload($event, 'imageUrl1')"
                        :src="imageUrl1"
                        :option="fileOption"
                    >
                        <div class="upload-num" slot="text" slot-scope="data">图片({{ data.file.num }}/1)</div>
                    </image-upload>
                </a-form-model-item>
            </div>
            <div class="_cols2 flex-between">
                <a-form-model-item label="图文2-名称" prop="name2">
                    <a-input allow-clear v-model="form.name2" placeholder="请输入图文2名称" :max-length="30"></a-input>
                </a-form-model-item>
                <a-form-model-item label="图文2-URL" prop="linkUrl2">
                    <a-input allow-clear v-model="form.linkUrl2" placeholder="请输入图文2URL"></a-input>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="图文2-图片" ref="imageUrl2" prop="imageUrl2">
                    <image-upload
                        type="both"
                        ref="upload"
                        thumbnail
                        @upload="handleUpload($event, 'imageUrl2')"
                        :src="imageUrl2"
                        :option="fileOption"
                    >
                        <div class="upload-num" slot="text" slot-scope="data">图片({{ data.file.num }}/1)</div>
                    </image-upload>
                </a-form-model-item>
            </div>
            <div class="_cols2 flex-between">
                <a-form-model-item label="图文3-名称" prop="name3">
                    <a-input allow-clear v-model="form.name3" placeholder="请输入图文3名称" :max-length="30"></a-input>
                </a-form-model-item>
                <a-form-model-item label="图文3-URL" prop="linkUrl3">
                    <a-input allow-clear v-model="form.linkUrl3" placeholder="请输入图文3URL"></a-input>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="图文3-图片" ref="imageUrl3" prop="imageUrl3">
                    <image-upload
                        type="both"
                        ref="upload"
                        thumbnail
                        @upload="handleUpload($event, 'imageUrl3')"
                        :src="imageUrl3"
                        :option="fileOption"
                    >
                        <div class="upload-num" slot="text" slot-scope="data">图片({{ data.file.num }}/1)</div>
                    </image-upload>
                </a-form-model-item>
            </div>
            <div class="_cols2 flex-between">
                <a-form-model-item label="图文4-名称" prop="name4">
                    <a-input allow-clear v-model="form.name4" placeholder="请输入图文4名称" :max-length="30"></a-input>
                </a-form-model-item>
                <a-form-model-item label="图文4-URL" prop="linkUrl4">
                    <a-input allow-clear v-model="form.linkUrl4" placeholder="请输入图文4URL"></a-input>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="图文4-图片" ref="imageUrl4" prop="imageUrl4">
                    <image-upload
                        type="both"
                        ref="upload"
                        thumbnail
                        @upload="handleUpload($event, 'imageUrl4')"
                        :src="imageUrl4"
                        :option="fileOption"
                    >
                        <div class="upload-num" slot="text" slot-scope="data">图片({{ data.file.num }}/1)</div>
                    </image-upload>
                </a-form-model-item>
            </div>
        </template>
        <template slot="footer">
            <a-button type="primary" @click="handleSubmit">{{ type === 1 ? '保存' : '更新' }}</a-button>
            <a-button class="_reset" @click="handleClose">取消</a-button>
        </template>
    </form-box>
</template>

<script>
import formMixin from 'common/mixins/form';
import clone from 'lib/json/clone';
import ImageUpload from 'common/components/image-upload/index.vue';

export default {
    name: 'Content',
    components: { ImageUpload },
    mixins: [formMixin],
    data() {
        return {
            type: 1, // 1新建，2更新
            form: {
                name: '',
                linkUrl: '',
                name1: '',
                name2: '',
                name3: '',
                name4: '',
                linkUrl1: '',
                linkUrl2: '',
                linkUrl3: '',
                linkUrl4: '',
                imageUrl1: '',
                imageUrl2: '',
                imageUrl3: '',
                imageUrl4: '',
                cards: []
            },
            imageUrl1: '',
            imageUrl2: '',
            imageUrl3: '',
            imageUrl4: ''
        };
    },
    mounted() {
        this.loadInfo();
    },
    computed: {
        rules() {
            const info = {
                name: [{ required: true, message: '请输入菜单名称' }]
            };
            if (this.$route.query.category === '2') {
                Object.assign(info, {
                    name1: [{ required: true, message: '请输入名称' }],
                    name2: [{ required: true, message: '请输入名称' }],
                    linkUrl1: [{ required: true, message: '请输入URL' }],
                    linkUrl2: [{ required: true, message: '请输入URL' }],
                    imageUrl1: [{ required: true, message: '请上传图片' }],
                    imageUrl2: [{ required: true, message: '请上传图片' }]
                });
            }

            return info;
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
        /********
         * 上传回调
         */
        handleUpload(opt, field) {
            this.form[field] = opt.fileList[0]?.url || '';
            this.$nextTick(() => {
                this.$refs[field].onFieldChange();
            });
        },
        // 显示
        async initData(obj) {
            if (!obj) {
                this.type = 1;
            } else {
                this.type = 2;

                const data = {
                    name: obj.name,
                    linkUrl: obj.linkUrl,
                    name1: '',
                    name2: '',
                    name3: '',
                    name4: '',
                    linkUrl1: '',
                    linkUrl2: '',
                    linkUrl3: '',
                    linkUrl4: '',
                    imageUrl1: '',
                    imageUrl2: '',
                    imageUrl3: '',
                    imageUrl4: ''
                };

                this.imageUrl1 = '';
                this.imageUrl2 = '';
                this.imageUrl3 = '';
                this.imageUrl4 = '';
                if (obj.cards.length > 0) {
                    obj.cards.forEach((item, index) => {
                        data[`name${index + 1}`] = item.name;
                        data[`linkUrl${index + 1}`] = item.linkUrl;
                        data[`imageUrl${index + 1}`] = item.imageUrl;
                        this[`imageUrl${index + 1}`] = item.imageUrl;
                    });
                }
                this.form = data;
            }

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        handleClose() {
            const obj = this.$route;
            this.$router.push(`/menu/submenu/${this.$route.params.pid}`);
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        /**********
         * 提交表单
         * @returns {Promise<void>}
         */
        async handleSubmit() {
            const res = await this.$refs.formBox.validate();
            if (res) {
                const obj = clone(this.form);
                const data = {
                    name: obj.name,
                    linkUrl: obj.linkUrl,
                    enabled: 1,
                    cards: []
                };
                if (this.$route.query.category === '2') {
                    for (let i = 1; i <= 4; i++) {
                        if (obj[`imageUrl${i}`] && obj[`name${i}`]) {
                            data.cards.push({
                                imageUrl: obj[`imageUrl${i}`],
                                name: obj[`name${i}`],
                                linkUrl: obj[`linkUrl${i}`],
                                sortOrder: i
                            });
                        }
                    }
                }

                if (this.type === 1) {
                    this.onAddSubmit(data);
                } else {
                    this.onUpdateSubmit(data);
                }
            }
        },
        // 加载详情
        async loadInfo() {
            const id = this.$route.params.id;
            if (!id) {
                return this.initData();
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.submenuInfo, {
                    params: { id: this.$route.params.pid, cid: id }
                })
            );

            if (err) {
                return this.handleClose();
            }
            this.initData(res.data);
        },
        async onAddSubmit(form) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.addSubmenu, form, {
                    wait: '新建中',
                    params: { id: this.$route.params.pid }
                })
            );

            if (err) {
                return;
            }

            this.$layer.success('新建成功');
            this.$emit('suc');
            this.handleClose();
        },
        // 新建 | 更新
        async onUpdateSubmit(form) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.put(this.$api.editSubmenu, form, {
                    wait: '更新中',
                    params: { id: this.$route.params.pid, cid: this.$route.params.id }
                })
            );

            if (err) {
                return;
            }

            this.$layer.success('更新成功');
            this.$emit('suc');
            this.handleClose();
        }
    }
};
</script>

<style lang="scss" scoped>
.color-box {
    width: 40px;
    height: 24px;
    border: 1px solid #ccc;
    cursor: pointer;
    display: inline-block;
    transform: translateY(7px);
    margin-right: 5px;
}

.copy {
    cursor: pointer;
}
</style>
