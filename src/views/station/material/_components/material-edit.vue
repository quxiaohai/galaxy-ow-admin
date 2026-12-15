<template>
    <a-modal title="编辑" :visible="visible" :confirm-loading="loading" @ok="handleOk" @cancel="close" :width="600">
        <div class="material-edit-wrap">
            <!--            -->
            <div class="material-edit-item flex-top">
                <span class="label">
                    <span class="require">*</span>
                    所在分组
                </span>
                <div class="content-wrap flex-1">
                    <a-select
                        class="select-box"
                        :default-value="currentGroup"
                        @change="groupChange"
                        placeholder="请选择分组"
                    >
                        <a-select-option v-for="(item, index) in groupList" :key="index" :value="item.id">
                            {{ item.name }}
                        </a-select-option>
                    </a-select>
                </div>
            </div>
            <!--            -->
            <div class="material-edit-item flex-top">
                <span class="label">
                    <span class="require">*</span>
                    素材名称
                </span>
                <div class="content-wrap flex-1">
                    <a-input placeholder="请输入素材名称" v-model="currentName" />
                </div>
            </div>
        </div>
    </a-modal>
</template>

<script>
export default {
    name: 'material-edit',
    data() {
        return {
            visible: false,
            loading: false,
            groupList: [],
            material: null,
            currentGroup: null,
            currentName: null
        };
    },
    methods: {
        /// 显示弹窗
        show(list, material) {
            this.groupList = list;
            this.material = material;
            this.currentGroup = material.groupId;
            this.currentName = material.name;
            this.visible = true;
        },
        /// 关闭弹窗
        close() {
            this.visible = false;
        },
        /// 选择分组
        groupChange(value) {
            this.currentGroup = value;
        },
        handleOk() {
            if (!this.currentName) return this.$layer.toast('请输入素材名称');
            this.loading = true;
            const params = { id: this.material?.id, name: this.currentName, groupId: this.currentGroup };
            this.$http
                .post(this.$api.materialAddOrUpdate, params)
                .then(() => {
                    this.close();
                    this.$emit('refresh');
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
.material-edit-wrap {
    .material-edit-item {
        margin-bottom: 15px;
        .label {
            width: 120px;
            line-height: 32px;
            .require {
                color: #fc0303;
            }
        }
        .content-wrap {
            line-height: 32px;
            .sub-tips {
                line-height: 1;
                color: $gray-light;
                font-size: 12px;
                .text {
                    margin-bottom: 5px;
                }
            }
        }
        .select-box {
            width: 100%;
        }
    }
}
</style>
