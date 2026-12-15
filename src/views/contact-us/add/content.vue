<template>
    <form-box ref="formBox" title="推送信息" :form="form" :rules="rules">
        <div class="_cols1">
            <a-form-model-item label="产品类型" prop="productArr">
                <a-select mode="multiple" v-model="form.productArr" placeholder="请选择">
                    <a-select-option v-for="(item, i) in map.productPids" :key="item.value" :value="item.label">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="通知形式" prop="pushChannel">
                <a-select v-model="form.pushChannel" placeholder="请选择">
                    <a-select-option v-for="(item, i) in map.pushChannelList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="发送时间" prop="pushTime">
                <a-date-picker valueFormat="YYYY-MM-DD HH:mm:ss" v-model="form.pushTime" show-time />
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="是否启用" prop="status">
                <a-radio-group v-model="form.status">
                    <a-radio :value="1">是</a-radio>
                    <a-radio :value="0">否</a-radio>
                </a-radio-group>
            </a-form-model-item>
        </div>
        <div class="_deep-title flex-left">
            <span class="name">推送形式</span>
        </div>
        <div class="_cols1">
            <a-form-model-item label="消息跳转页面" prop="pageType">
                <a-select v-model="form.pageType" placeholder="请选择">
                    <a-select-option v-for="(item, i) in map.pageTypeList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
        <div class="_cols1">
            <a-form-model-item label="落地页路径" prop="pageUrl">
                <a-input allow-clear v-model="form.pageUrl" placeholder="请输入落地页路径"></a-input>
            </a-form-model-item>
        </div>
        <div class="_deep-title flex-left">
            <span class="name">推送内容</span>
        </div>
        <div class="_cols3 flex-between-top">
            <a-form-model-item label="消息主图" ref="msgPictureCn" prop="msgPictureCn">
                <div><span style="color: red">* </span>中文简体</div>
                <image-upload @upload="handleUrl($event, 'simple')" :src="msgPictureCn" type="img"></image-upload>
                <div class="form-desc">
                    (图片支持PNG、JPG、JEPG)
                </div>
            </a-form-model-item>
            <a-form-model-item label=" " ref="msgPictureTc" prop="msgPictureTc" class="hide-required-mark">
                <div>
                    中文繁体
                </div>
                <image-upload @upload="handleUrl($event, 'traditional')" :src="msgPictureTc" type="img"></image-upload>
                <div class="form-desc">
                    (图片支持PNG、JPG、JEPG)
                </div>
            </a-form-model-item>
            <a-form-model-item label=" " ref="msgPictureEn" prop="msgPictureEn" class="hide-required-mark">
                <div>
                    英语
                </div>
                <image-upload @upload="handleUrl($event, 'english')" :src="msgPictureEn" type="img"></image-upload>
                <div class="form-desc">
                    (图片支持PNG、JPG、JEPG)
                </div>
            </a-form-model-item>
        </div>
        <div class="_cols1 flex-top">
            <div class="label">消息内容</div>
            <div style="flex:1">
                <div class="nl-normal-table">
                    <table>
                        <thead>
                            <th class="title">语言</th>
                            <th class="title">标题</th>
                            <th class="title">内容</th>
                        </thead>
                        <tr>
                            <td><span style="color: red">* </span>中文简体</td>
                            <td>
                                <a-form-model-item class="news-box-ant-form" prop="msgTitleCn">
                                    <a-input
                                        class="small-input"
                                        :max-length="36"
                                        v-model="form.msgTitleCn"
                                        placeholder="请输入中文简体标题，36字以内"
                                    />
                                </a-form-model-item>
                            </td>
                            <td>
                                <a-form-model-item class="news-box-ant-form" prop="msgContentCn">
                                    <a-input
                                        class="small-input"
                                        :max-length="100"
                                        v-model="form.msgContentCn"
                                        placeholder="请输入中文简体标题，100字以内"
                                    />
                                </a-form-model-item>
                            </td>
                        </tr>
                        <tr>
                            <td><span style="color: red" v-if="form.msgPictureTc">* </span>中文繁体</td>
                            <td>
                                <a-form-model-item class="news-box-ant-form" prop="msgTitleTc">
                                    <a-input
                                        class="small-input"
                                        :max-length="35"
                                        v-model="form.msgTitleTc"
                                        placeholder="请输入中文繁体标题，36字以内"
                                    />
                                </a-form-model-item>
                            </td>
                            <td>
                                <a-form-model-item class="news-box-ant-form" prop="msgContentTc">
                                    <a-input
                                        class="small-input"
                                        :max-length="100"
                                        v-model="form.msgContentTc"
                                        placeholder="请输入中文繁体标题，100字以内"
                                    />
                                </a-form-model-item>
                            </td>
                        </tr>
                        <tr>
                            <td><span style="color: red" v-if="form.msgPictureEn">* </span>英语</td>
                            <td>
                                <a-form-model-item class="news-box-ant-form" prop="msgTitleEn">
                                    <a-input
                                        class="small-input"
                                        :max-length="36"
                                        v-model="form.msgTitleEn"
                                        placeholder="请输入英文标题，36字以内"
                                    />
                                </a-form-model-item>
                            </td>
                            <td>
                                <a-form-model-item class="news-box-ant-form" prop="msgContentEn">
                                    <a-input
                                        class="small-input"
                                        :max-length="100"
                                        v-model="form.msgContentEn"
                                        placeholder="请输入英文标题，100字以内"
                                    />
                                </a-form-model-item>
                            </td>
                        </tr>
                    </table>
                </div>
            </div>
        </div>
        <template slot="footer">
            <a-button type="primary" @click="handleSubmit">{{ type === 1 ? '保存' : '更新' }}</a-button>
            <a-button class="_reset" @click="handleClose">取消</a-button>
        </template>
    </form-box>
</template>

<script>
import formMixin from 'common/mixins/form';
import ImageUpload from 'common/components/image-upload';

export default {
    name: 'Content',
    components: { ImageUpload },
    mixins: [formMixin],
    data() {
        return {
            defaultValue: [],
            gridList: [],
            type: 1, //1 新建，2 更新
            msgPictureCn: null,
            msgPictureTc: null,
            msgPictureEn: null,
            map: {
                productPids: [],
                pushChannelList: [{ label: '活动消息', value: 1 }],
                pageTypeList: []
            },
            form: {
                productArr: undefined,
                pushChannel: undefined,
                pushTime: '',
                status: 1,
                pageType: undefined,
                pageUrl: '',
                msgPictureCn: null,
                msgPictureTc: null,
                msgPictureEn: null,
                msgTitleCn: '',
                msgTitleTc: '',
                msgTitleEn: '',
                msgContentCn: '',
                msgContentTc: '',
                msgContentEn: ''
            }
        };
    },
    computed: {
        rules() {
            return {
                productArr: [{ required: true, message: '请选择产品类型' }],
                pushChannel: [{ required: true, message: '请选择通知形式' }],
                pushTime: [{ required: true, message: '请选择发送时间' }],
                pageType: [{ required: true, message: '请选择消息跳转页面' }],
                pageUrl: [{ required: true, message: '请选择落地页路径' }],
                msgPictureCn: [{ required: true, message: '请上传中文简体图' }],
                msgTitleCn: [{ required: true, message: '请输入中文简体标题' }],
                msgContentCn: [{ required: true, message: '请输入中文简体内容' }],
                msgTitleTc: [
                    {
                        required:
                            (this.form.msgPictureTc !== null && this.form.msgPictureTc !== '') ||
                            this.form.msgContentTc !== '',
                        message: '请输入中文繁体标题'
                    }
                ],
                msgContentTc: [
                    {
                        required:
                            (this.form.msgPictureTc !== null && this.form.msgPictureTc !== '') ||
                            this.form.msgTitleTc !== '',
                        message: '请输入中文繁体内容'
                    }
                ],
                msgTitleEn: [
                    {
                        required:
                            (this.form.msgPictureEn !== null && this.form.msgPictureEn !== '') ||
                            this.form.msgContentEn !== '',
                        message: '请输入英文标题'
                    }
                ],
                msgContentEn: [
                    {
                        required:
                            (this.form.msgPictureEn !== null && this.form.msgPictureEn !== '') ||
                            this.form.msgTitleEn !== '',
                        message: '请输入英文内容'
                    }
                ],
                msgPictureTc: [
                    {
                        required: this.form.msgTitleTc !== '' || this.form.msgContentTc !== '',
                        message: '请上传中文繁体图'
                    }
                ],
                msgPictureEn: [
                    { required: this.form.msgTitleEn !== '' || this.form.msgContentEn !== '', message: '请上传英文图' }
                ]
            };
        }
    },
    mounted() {
        this.loadNewsInfo();
        this.loadPageTypeList();
        this.loadproductPids();
    },
    methods: {
        // 加载消息跳转列表
        async loadPageTypeList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.systemGetConf, { params: { type: 14 } })
            );

            if (err) {
                return;
            }

            this.map.pageTypeList = res.data.map(r => {
                return {
                    label: r.name,
                    value: Number(r.code)
                };
            });
        },
        // 加载产品类型列表
        async loadproductPids() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.systemGetConf, { params: { type: 13 } })
            );

            if (err) {
                return;
            }

            this.map.productPids = res.data.map(r => {
                return {
                    label: r.value,
                    value: Number(r.code)
                };
            });
        },
        /********
         * 上传回调
         */
        handleUrl(opt, type) {
            if (type === 'simple') {
                this.form.msgPictureCn = opt.fileList[0]?.url || '';
                this.$refs.msgPictureCn.onFieldChange();
            } else if (type === 'traditional') {
                this.form.msgPictureTc = opt.fileList[0]?.url || '';
                this.$refs.msgPictureTc.onFieldChange();
            } else {
                this.form.msgPictureEn = opt.fileList[0]?.url || '';
                this.$refs.msgPictureEn.onFieldChange();
            }
        },
        handleClose() {
            const obj = this.$route;
            this.$router.push('/news');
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
                this.$http.wait.get(this.$api.newsList, {
                    params: { id: id }
                })
            );

            if (err) {
                return this.handleClose();
            }

            this.initData(res.data.list[0]);
        },
        // 显示
        async initData(obj) {
            if (!obj) {
                this.type = 1;
            } else {
                this.type = 2;
                this.form = {
                    productArr: obj.productArr,
                    pushChannel: obj.pushChannel,
                    pushTime: obj.pushTime,
                    status: obj.status,
                    pageType: obj.pageType,
                    pageUrl: obj.pageUrl,
                    msgPictureCn: obj.msgPictureCn,
                    msgPictureTc: obj.msgPictureTc,
                    msgPictureEn: obj.msgPictureEn,
                    msgTitleCn: obj.msgTitleCn,
                    msgTitleTc: obj.msgTitleTc,
                    msgTitleEn: obj.msgTitleEn,
                    msgContentCn: obj.msgContentCn,
                    msgContentTc: obj.msgContentTc,
                    msgContentEn: obj.msgContentEn
                };
                this.msgPictureCn = obj.msgPictureCn;
                this.msgPictureTc = obj.msgPictureTc;
                this.msgPictureEn = obj.msgPictureEn;
            }
            this.$nextTick(() => {
                this.$refs.formBox.clearValidate();
            });
        },
        async handleSubmit() {
            console.log(this.form.msgPictureTc);
            console.log(this.form.msgPictureEn);
            const res = await this.$refs.formBox.validate();

            if (res) {
                this.changeNews();
            }
        },
        // 新建 | 更新
        async changeNews() {
            if (this.type === 2) {
                this.form.id = this.$route.params.id;
            }
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.type === 1 ? this.$api.addNews : this.$api.editNews, this.form, {
                    wait: '更新中'
                })
            );

            if (err) {
                return false;
            }

            this.handleClose();
            this.$layer.success(this.type === 1 ? '新建成功' : '更新成功');
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';
.label {
    width: 116px;
    line-height: 40px;
    color: rgba(0, 0, 0, 0.65);
    padding-left: 14px;
}
.news-box-ant-form {
    margin-bottom: 0;
    ::v-deep .ant-form-explain {
        position: absolute;
        bottom: -20px;
    }
}
</style>
