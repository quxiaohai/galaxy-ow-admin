<template>
    <a-modal title="审核提示" cancelText="取消" okText="确定" :visible="visible" @cancel="onHide" @ok="handleOk">
        <a-spin :spinning="loading">
            <p class="closed-desc">是否不通过本篇试用报告，审核后用户可见本报告的审核结果为不通过审核</p>
            <form-box ref="formBox" is-modal :form="form" :rules="rules">
                <div class="_cols2">
                    <a-form-model-item class="textarea-box" label="备注" prop="reviewRecord">
                        <a-textarea
                            class="input-size"
                            :auto-size="{ minRows: 4, maxRows: 4 }"
                            v-model="form.reviewRecord"
                            placeholder="请输入备注"
                        />
                        <!--                        <div class="text-num">{{ form.reviewRecord.length }}/30</div>-->
                    </a-form-model-item>
                </div>
            </form-box>
        </a-spin>
    </a-modal>
</template>

<script>
export default {
    name: 'modal-review',
    data() {
        return {
            visible: false,
            loading: false,
            id: '',
            form: {
                reviewRecord: ''
            },
            rules: {}
        };
    },
    methods: {
        async handleOk() {
            if (!this.form.reviewRecord) {
                this.$layer.warning('请输入备注');
            } else {
                this.$http
                    .post(
                        this.$api.reportOperate,
                        {
                            id: this.id,
                            review: false,
                            reviewRecord: this.form.reviewRecord
                        },
                        { wait: '提交...' }
                    )
                    .then(() => {
                        this.visible = false;
                        this.$emit('finish');
                    });
            }
        },
        // 显示
        onShow(obj) {
            this.form.reviewRecord = '';
            this.id = obj;
            this.visible = true;
        },
        onHide() {
            this.loading = false;
            this.visible = false;
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.closed-desc {
    box-sizing: border-box;
    padding: 0 40px 0 30px;
    color: $gray-light;
}

.ant-form {
    .input-size {
        width: 280px;
    }

    ._cols2 {
        width: auto;
    }

    .textarea-box {
        .text-num {
            bottom: 16px;
        }
    }
}
</style>
