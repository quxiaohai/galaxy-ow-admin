<template>
    <form-box ref="formBox" :form="form" :rules="rules">
        <div class="_cols2 flex-between">
            <a-form-model-item label="页面标题" prop="title">
                <a-input allow-clear v-model="form.title" placeholder="请输入" :max-length="30"></a-input>
            </a-form-model-item>
            <a-form-model-item label="页面类型" prop="type">
                <a-select placeholder="请选择" :disabled="!isEdit" v-model="form.type">
                    <a-select-option v-for="(item, i) in map.pageTypeList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="页面描述" class="textarea-box">
                <a-textarea
                    :auto-size="{ minRows: 2, maxRows: 2 }"
                    allow-clear
                    v-model="form.description"
                    :max-length="100"
                    placeholder="请输入"
                ></a-textarea>
            </a-form-model-item>
        </div>
        <div class="_cols1" v-if="form.type !== 'index'">
            <a-form-model-item label="页面路径" prop="path">
                <a-input
                    allow-clear
                    v-model="form.path"
                    placeholder="页面路径只能输入数字、中划线、下划线、小写字母(限制50个字符)"
                    :max-length="50"
                ></a-input>
                <div class="form-desc">
                    路径：{{ pathUrl }}
                    <a-tag class="copy" @click="handleCopy" color="#108ee9">复制</a-tag>
                </div>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="页面状态" prop="status">
                <a-radio-group v-model="form.status">
                    <a-radio :value="1">启用</a-radio>
                    <a-radio :value="0">禁用</a-radio>
                </a-radio-group>
            </a-form-model-item>
            <a-form-model-item label="背景颜色" prop="page_color">
                <a-dropdown :trigger="['click']">
                    <div class="color-box" :style="{ backgroundColor: form.page_color }"></div>
                    <color-picker slot="overlay" color-type="hex" v-model="form.page_color" />
                </a-dropdown>
                ({{ form.page_color }})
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
import byteLength from 'lib/str/byteLength';
import clone from 'lib/json/clone';
import { PAGE_CONFIG_TYPE_LIST } from 'common/util/enum-map';
import copyText from 'lib/util/copyText';
import colorPicker from 'common/plugin/color-picker/components/Sketch.vue';

export default {
    name: 'Content',
    components: { colorPicker },
    mixins: [formMixin],
    data() {
        return {
            byteLength,
            type: 1, // 1新建，2更新
            isEdit: true,
            defaultValue: [],
            map: {
                pageTypeList: PAGE_CONFIG_TYPE_LIST
            },
            form: {
                title: '',
                description: '',
                type: 'pages',
                page_color: '#FFFFFF',
                path: '',
                template: '[]',
                status: 1
            },
            rules: {
                title: [{ required: true, message: '请输入页面标题' }],
                type: [{ required: true, message: '请选择页面类型' }],
                path: [
                    {
                        required: true,
                        validator: (rules, value, callback) => {
                            if (this.form.type !== 'index' && !value) {
                                callback('请输入页面路径');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                status: [{ required: true, message: '请选择页面状态' }],
                page_color: [{ required: true, message: '请选择页面颜色' }]
            }
        };
    },
    mounted() {
        this.loadTemplateInfo();
    },
    watch: {
        'form.path'(v) {
            if (!v) {
                return false;
            }

            const val = v.replace(/[^0-9a-z_-]/g, '');
            this.$nextTick(() => {
                this.form.path = val;
            });
        }
    },
    computed: {
        pathUrl() {
            return `${process.env.ACTIVITY_URL}/${this.form.type || 'pages'}/${this.form.path}`;
        }
    },
    methods: {
        // 复制
        handleCopy(url) {
            copyText(url);
            this.$layer.success('复制成功');
        },
        // 显示
        async initData(obj) {
            if (!obj) {
                this.type = 1;
                this.isEdit = true;
            } else {
                this.isEdit = false;
                this.type = 2;
                this.form = {
                    title: obj.title,
                    description: obj.description,
                    page_color: obj.page_color,
                    type: obj.type,
                    template: obj.template,
                    path: obj.path,
                    status: obj.status,
                    id: obj.id
                };
                if (obj.type === 1) {
                    this.isEdit = false;
                }
            }

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        handleClose() {
            const obj = this.$route;
            this.$router.push('/station/page-layout');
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
                const form = clone(this.form);
                this.changeList(form);
            }
        },
        // 加载详情
        async loadTemplateInfo() {
            const id = this.$route.params.id;
            if (!id) {
                return this.initData();
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.getTemplate, {
                    params: { id: id }
                })
            );

            if (err) {
                return this.handleClose();
            }
            this.initData(res.data);
        },
        // 新建 | 更新
        async changeList(form) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.addTemplate, form, {
                    wait: this.type === 1 ? '新建中' : '更新中'
                })
            );

            if (err) {
                return;
            }

            this.$layer.success(this.type === 1 ? '新建成功' : '更新成功');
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
