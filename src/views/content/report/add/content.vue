<template>
    <form-box ref="formBox" :form="form" :rules="rules">
        <div class="_cols2 flex-between">
            <a-form-model-item label="用户ID" prop="userId">
                <a-input v-model="form.userId" allow-clear placeholder="请输入用户ID"></a-input>
            </a-form-model-item>
            <a-form-model-item label="手机号" prop="userMobile">
                <a-input v-model="form.userMobile" allow-clear placeholder="请输入手机号"></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="上传时间" prop="startTime">
                <a-range-picker
                    class="date"
                    @change="handleChangeDate"
                    v-model="defaultValue"
                    :placeholder="['开始时间', '结束时间']"
                    show-time
                ></a-range-picker>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="审核状态" prop="status">
                <a-select v-model="form.status" placeholder="请选择">
                    <a-select-option v-for="(item, i) in map.statusList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
            <a-form-model-item label="精选状态" prop="statusDisplay">
                <a-select v-model="form.statusDisplay" placeholder="请选择">
                    <a-select-option v-for="(item, i) in map.statusDisplayList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="活动ID" prop="tableId">
                <a-input v-model="form.tableId" allow-clear placeholder="请输入活动ID"></a-input>
            </a-form-model-item>
            <a-form-model-item label="订单号" prop="bigOrderNo">
                <a-input v-model="form.bigOrderNo" allow-clear placeholder="请输入订单号"></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="商品ID" prop="productId">
                <a-input v-model="form.productId" allow-clear placeholder="请输入商品ID"></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="图片/视频" ref="pictureUrls" prop="pictureUrls">
                <div class="content-wrap flex-1">
                    <image-upload
                        class="img-upload"
                        ref="upload"
                        :option="fileOption"
                        type="both"
                        :move="true"
                        mode="upload"
                        :src="pictureUrls"
                        @upload="uploadCallback"
                    />
                    <div class="form-desc">
                        <div class="text">至少上传9张素材（包含3张图片）</div>
                    </div>
                </div>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="截图" ref="screenshotUrls" prop="screenshotUrls">
                <div class="content-wrap flex-1">
                    <image-upload
                        class="img-upload"
                        ref="upload"
                        :option="fileOption"
                        type="both"
                        :move="true"
                        mode="upload"
                        :src="screenshotUrls"
                        @upload="handleUpload"
                    />
                    <div class="form-desc">
                        <div class="text">至少上传3张素材</div>
                    </div>
                </div>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="标题" prop="title">
                <a-input
                    v-model="form.title"
                    :max-length="20"
                    allow-clear
                    placeholder="请输入不超过20个汉字的标题"
                ></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="内容" prop="content">
                <a-textarea
                    :auto-size="{ minRows: 8, maxRows: 8 }"
                    allow-clear
                    v-model="form.content"
                    placeholder="支持文本"
                ></a-textarea>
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
import moment from 'moment';
import ImageUpload from 'common/components/image-upload/image-upload';
import mediaFileType from 'common/util/media-file-type';

export default {
    name: 'model-edit',
    mixins: [formMixin],
    components: { ImageUpload },
    data() {
        return {
            defaultValue: [],
            fileOption: {
                imgSize: 5,
                videoSize: 20,
                poster: true,
                max: 20
            },
            pictureUrls: [],
            screenshotUrls: [],
            map: {
                statusList: [
                    { label: '未审核', value: 0 },
                    { label: '审核通过', value: 1 },
                    { label: '审核不通过', value: 2 }
                ],
                statusDisplayList: [
                    { label: '普通报告', value: 1 },
                    { label: '精选报告', value: 2 },
                    { label: '置顶报告', value: 3 }
                ]
            },
            type: 1, // 1新建，2更新
            form: {},
            // 表单验证
            rules: {
                userId: [{ required: true, message: '请输入用户ID' }],
                userMobile: [{ required: true, message: '请输入手机号' }],
                startTime: [{ required: true, message: '请选择上传时间' }],
                status: [{ required: true, message: '请选择审核状态' }],
                statusDisplay: [{ required: true, message: '请选择精选状态' }],
                tableId: [{ required: true, message: '请输入活动ID' }],
                bigOrderNo: [{ required: true, message: '请输入订单号' }],
                productId: [{ required: true, message: '请输入商品序列号' }],
                title: [{ required: true, message: '请输入标题' }],
                content: [{ required: true, message: '请输入内容' }],
                pictureUrls: [
                    {
                        required: true,
                        type: 'array',
                        message: '请上传图片/视频'
                    }
                ],
                screenshotUrls: [
                    {
                        required: true,
                        type: 'array',
                        message: '请上传截图'
                    }
                ]
            }
        };
    },
    created() {
        this.loadProblemInfo();
    },
    methods: {
        /// 上传回调
        uploadCallback(opt) {
            this.pictureUrls = opt.fileList.map(item => {
                return item.url;
            });
            this.form.pictureUrls = this.pictureUrls;
            this.$refs.pictureUrls?.onFieldChange();
        },
        /// 上传回调
        handleUpload(opt) {
            this.screenshotUrls = opt.fileList.map(item => {
                return item.url;
            });
            this.form.screenshotUrls = this.screenshotUrls;
            this.$refs.screenshotUrls?.onFieldChange();
        },
        // 日期回调
        handleChangeDate(arr) {
            if (arr.length === 2) {
                this.form.startTime = moment(arr[0]).format('YYYY-MM-DD HH:mm:ss');
                this.form.endTime = moment(arr[1]).format('YYYY-MM-DD HH:mm:ss');
            } else {
                this.form.startTime = '';
                this.form.endTime = '';
            }
        },
        initData(obj) {
            this.type = obj ? 2 : 1;

            // 新增
            if (this.type === 1) {
                this.form = {
                    userId: '',
                    userMobile: '',
                    startTime: '',
                    endTime: '',
                    status: undefined,
                    statusDisplay: undefined,
                    tableId: '',
                    bigOrderNo: '',
                    productId: '',
                    title: '',
                    content: '',
                    pictureUrls: [],
                    screenshotUrls: []
                };
            } else {
                this.form = obj;
                this.defaultValue = [moment(obj.startTime), moment(obj.endTime)];
            }

            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        handleClose() {
            const obj = this.$route;
            this.$router.push('/content/report');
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
        // 更新|提交
        async changeReport() {
            const [, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.addReport, this.form, { wait: this.type === 1 ? '提交中' : '更新中' })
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
            // 校验图片/视频
            const pictureFileType = this.form.pictureUrls.map(item => {
                return mediaFileType(item);
            });
            const pictureImg = pictureFileType.filter(item => item === 'image');
            // 校验截图
            const screenFileType = this.form.screenshotUrls.map(item => {
                return mediaFileType(item);
            });
            if (pictureFileType.length < 9) {
                this.$layer.warning('至少上传9张图片/视频');
            } else if (pictureImg.length < 3) {
                this.$layer.warning('至少上传3张图片');
            } else if (screenFileType.length < 3) {
                this.$layer.warning('至少上传3张截图');
            } else {
                const res = await this.$refs.formBox.validate();

                if (res) {
                    this.changeReport();
                }
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.m-form-box {
    .date {
        width: 100% !important;
    }
}
</style>
