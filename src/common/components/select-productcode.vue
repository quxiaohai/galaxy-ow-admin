<template>
    <a-drawer :title="params.type === '1' ? '单品选择' : '组合商品选择'" placement="right" width="900"
              :visible="visible" @close="handleClose">
        <a-radio-group v-model="params.type" :style="{ marginTop: '8px' }" button-style="solid" @change="handleChange">
            <a-radio-button value="1">
                单品
            </a-radio-button>
            <a-radio-button value="2">
                组合商品
            </a-radio-button>
        </a-radio-group>
        <!-- 查询区域-->
        <div class="page-search-box" ref="searchBox">
            <a-form layout="inline">
                <a-form-item label="商品代码">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.code"
                        @keyup.enter="listData('search')"
                        placeholder="请输入商品代码"
                    ></a-input>
                </a-form-item>
                <template v-if="params.type === '2'">
                    <a-form-item label="组合商品简称">
                        <a-input
                            class="u-input"
                            allow-clear
                            v-model.trim="params.simpleName"
                            @keyup.enter="listData('search')"
                            placeholder="请输入组合商品简称"
                        ></a-input>
                    </a-form-item>
                    <a-form-item label="组合商品名称">
                        <a-input
                            class="u-input"
                            allow-clear
                            v-model.trim="params.name"
                            @keyup.enter="listData('search')"
                            placeholder="请输入组合商品名称"
                        ></a-input>
                    </a-form-item>
                </template>
                <template v-if="params.type === '1'">
                    <a-form-item label="物料描述">
                        <a-input
                            class="u-input"
                            allow-clear
                            v-model.trim="params.simpleName"
                            @keyup.enter="listData('search')"
                            placeholder="请输入物料描述"
                        ></a-input>
                    </a-form-item>
                    <a-form-item label="成品项目名称">
                        <a-input
                            class="u-input"
                            allow-clear
                            v-model.trim="params.finprodProjectName"
                            @keyup.enter="listData('search')"
                            placeholder="请输入成品项目名称"
                        ></a-input>
                    </a-form-item>
                    <a-form-item label="产品名称">
                        <a-input
                            class="u-input"
                            allow-clear
                            v-model.trim="params.productName"
                            @keyup.enter="listData('search')"
                            placeholder="请输入产品名称"
                        ></a-input>
                    </a-form-item>
                </template>
                <a-form-item>
                    <a-button type="primary" @click="listData('search')">搜索</a-button>
                    <a-button @click="resetSearchSelf" class="_reset">重置</a-button>
                </a-form-item>
                <a-form-item>
                    <a-button type="primary" @click="handelPush">
                        <a-icon type="plus"></a-icon>
                        添加
                    </a-button>
                </a-form-item>
            </a-form>
        </div>
        <!-- 表格区域-->
        <div class="page-table-box">
            <a-table
                :columns="params.type === '1' ? columnsSinger : columns"
                row-key="id"
                size="middle"
                :loading="loading"
                :scroll="{ y: tableHeight + 60 }"
                :data-source="gridList"
                :pagination="pagination"
                @change="handleTableChange"
                :row-selection="rowSelection"
                bordered
            >
                <template slot="categoryName" slot-scope="text, record">
                    <span>{{ record.twoCategoryName }}-{{ record.threeCategoryName }}</span>
                </template>
            </a-table>
        </div>
    </a-drawer>
</template>

<script>
import mixinTable from 'common/mixins/table';
import { isArray, isUndefined } from 'lib/util/dataType';

export default {
    name: 'select-productcode',
    mixins: [mixinTable],
    computed: {
        columns() {
            // 表头
            return [
                {
                    title: '组合商品代码',
                    dataIndex: 'code',
                    width: 180
                },
                {
                    title: '组合商品简称',
                    dataIndex: 'simpleName'
                },
                {
                    title: '组合商品名称',
                    dataIndex: 'name'
                }
            ];
        },
        columnsSinger() {
            // 表头
            return [
                {
                    title: '商品代码',
                    dataIndex: 'code',
                    width: 180
                },
                {
                    title: '物料描述',
                    dataIndex: 'simpleName',
                    width: 180
                },
                {
                    title: '成品项目名称',
                    dataIndex: 'finprodProjectName'
                },
                {
                    title: '产品名称',
                    dataIndex: 'productName'
                },
                {
                    title: '类目',
                    dataIndex: 'categoryName',
                    scopedSlots: { customRender: 'categoryName' }
                }
            ];
        }
    },
    props: {
        selectType: {
            type: String,
            default: 'radio'
        }
    },
    data() {
        return {
            visible: false,
            delay: true,
            params: {
                name: '',
                type: '1',
                simpleName: '',
                code: '',
                finprodProjectName: '',
                productName: ''
            },
            timer: null,
            urls: {
                list: this.$api.productMasterList
            },
            // 禁用map
            enableMap: {}
        };
    },
    beforeDestroy() {
        clearTimeout(this.timer);
    },
    methods: {
        // 重置
        resetSearchSelf() {
            this.params.code = '';
            this.params.simpleName = '';
            this.params.name = '';
            this.params.finprodProjectName = '';
            this.params.productName = '';
            this.listData('search');
        },
        // 切换清空查询项
        handleChange() {
            this.params.code = '';
            this.params.simpleName = '';
            this.params.name = '';
            this.params.finprodProjectName = '';
            this.params.productName = '';
            this.listData();
        },
        // 添加
        handelPush() {
            if (this.selectedMemoryRows.length === 0) {
                this.$layer.warning('请至少选择一条数据');
                return;
            }

            this.$emit('select', {
                rows: this.selectedMemoryRows
            });

            this.handleClose();
        },
        handleClose() {
            this.visible = false;
        },
        async onShow(list) {
            this.visible = true;

            await this.listData();

            if (!isArray(list) && !isUndefined(list)) {
                list = [list];
                this.gridList = [...this.gridList];
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static.scss';

</style>
