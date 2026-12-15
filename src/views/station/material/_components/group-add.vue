<template>
    <a-modal
        :title="`${isEdit ? '编辑' : '添加'}自定义分组`"
        :visible="visible"
        :confirm-loading="loading"
        @ok="handleOk"
        @cancel="close"
    >
        <div class="group-add-wrap flex-top">
            <span class="label">
                <span class="require">*</span>
                分组名称
            </span>
            <div class="input-wrap flex-1">
                <a-input placeholder="请输入分组名称" :max-length="10" v-model="value" />
                <div class="number-text">{{ value.length }}/10</div>
            </div>
        </div>
    </a-modal>
</template>

<script>
export default {
    name: 'group-add',
    data() {
        return {
            visible: false,
            loading: false,
            value: '',
            group: null,
            isEdit: false
        };
    },
    methods: {
        /// 显示弹窗
        show(group) {
            this.group = group;
            this.value = group?.name || '';
            this.isEdit = !!group;
            this.visible = true;
        },
        close() {
            this.visible = false;
        },
        handleOk() {
            if (!this.value) return this.$layer.toast('请输入分组名称');
            this.loading = true;
            const params = { id: this.group?.id, name: this.value };
            this.$http
                .post(this.$api.materialGroupAddOrUpdate, params)
                .then(() => {
                    this.close();
                    this.$emit('addNew', this.group);
                    this.$layer.toast('保存成功');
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
.group-add-wrap {
    .label {
        width: 120px;
        line-height: 32px;
        .require {
            color: #fc0303;
        }
    }
    .number-text {
        color: #999;
        font-size: 14px;
        line-height: 24px;
    }
}
</style>
