<template>
    <a-modal title="确认删除所选分组吗？" :visible="visible" :confirm-loading="loading" @ok="handleOk" @cancel="close">
        <div class="group-delete-wrap">
            <a-radio-group class="group-radio" v-model="value">
                <a-radio class="radio-box" :value="1">
                    <div class="radio-text">
                        <div class="title">仅解除分组</div>
                        <div class="des">仅解除分组，组内全部文件将自动归入未分组</div>
                    </div>
                </a-radio>
                <a-radio class="radio-box" :value="2">
                    <div class="radio-text">
                        <div class="title">删除分组全部内容</div>
                        <div class="des">删除文件不会对已使用文件的业务造成影响。</div>
                    </div>
                </a-radio>
            </a-radio-group>
        </div>
    </a-modal>
</template>

<script>
export default {
    name: 'group-delete',
    data() {
        return {
            visible: false,
            loading: false,
            group: null,
            value: 1
        };
    },
    methods: {
        /// 显示弹窗
        show(group) {
            this.value = 1;
            this.group = group;
            this.visible = true;
        },
        close() {
            this.visible = false;
        },
        handleOk() {
            this.loading = true;
            const params = { id: this.group?.id, type: this.value };
            this.$http
                .post(this.$api.materialGroupDelete, {}, { params: params })
                .then(() => {
                    this.close();
                    this.$emit('deleted', this.group);
                    this.$layer.toast('删除成功');
                })
                .finally(() => {
                    this.loading = false;
                });
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/_variable.scss';
.group-delete-wrap {
    .group-radio {
        width: 100%;
    }
    .radio-box {
        display: block;
        line-height: 32px;
        .radio-text {
            display: inline-block;
            vertical-align: top;
            .title {
                color: $c0;
                font-size: 16px;
            }
            .des {
                color: $gray-light;
                font-size: 14px;
                margin-bottom: 15px;
            }
        }
    }
}
</style>
