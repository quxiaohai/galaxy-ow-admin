<template>
    <a-modal title="批量分组" :visible="visible" :confirm-loading="loading" @ok="handleOk" @cancel="close" :width="600">
        <div class="material-group-wrap">
            <!--            -->
            <div class="material-edit-item flex-top">
                <span class="label">
                    <span class="require">*</span>
                    所在分组
                </span>
                <div class="content-wrap flex-1">
                    <a-select ref="select" class="select-box" @change="groupChange" placeholder="请选择分组">
                        <a-select-option v-for="(item, index) in groupList" :key="index" :value="item.id">
                            {{ item.name }}
                        </a-select-option>
                    </a-select>
                </div>
            </div>
        </div>
    </a-modal>
</template>

<script>
export default {
    name: 'material-group',
    data() {
        return {
            visible: false,
            loading: false,
            groupList: [],
            ids: null,
            currentGroup: null
        };
    },
    methods: {
        /// 显示弹窗
        show(list, ids) {
            this.groupList = list;
            this.ids = ids;
            this.currentGroup = null;
            this.visible = true;
            this.$refs.select?.deselect();
        },
        /// 关闭弹窗
        close() {
            this.visible = false;
        },
        /// 选择分组
        groupChange(value) {
            this.currentGroup = value;
        },
        /// 批量分组
        handleOk() {
            if (!this.currentGroup) return this.$layer.toast('请选择分组');
            this.loading = true;
            const params = { ids: this.ids, groupId: this.currentGroup };
            this.$http
                .post(this.$api.materialBatchUpdateGroup, {}, { params })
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
.material-group-wrap {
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
