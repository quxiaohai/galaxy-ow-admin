<template>
    <a-spin :spinning="loading">
        <div class="table-custom-wrap">
            <div ref="scroll" class="table-custom-scroll" :style="{ maxHeight: tableHeight + 'px' }">
                <template v-if="gridList.length">
                    <a-checkbox-group :value="selectedRows" @change="checkBoxChange" class="checkbox-group">
                        <slot name="content" :gridList="gridList" />
                    </a-checkbox-group>
                </template>
                <template v-else>
                    <a-empty class="empty" />
                </template>
            </div>
            <div class="pagination-box" v-if="gridList.length">
                <a-pagination
                    show-quick-jumper
                    show-size-changer
                    :current="pagination.current"
                    @change="currentChange"
                    :size="pagination.size"
                    :total="pagination.total"
                    :show-total="showTotal"
                    :page-size.sync="pagination.pageSize"
                    :page-size-options="pagination.pageSizeOptions"
                    @showSizeChange="showSizeChange"
                />
            </div>
        </div>
    </a-spin>
</template>

<script>
import { isString } from 'lib/util/dataType';
import clone from 'lib/json/clone';
let scrollCache = {};

export default {
    name: 'table-custom',
    provide() {
        return {
            tableCustom: this
        };
    },
    props: {
        url: Object,
        rowKey: String,
        params: Object,
        delayInit: {
            type: Boolean,
            default: false
        },
        pageSize: {
            type: Number,
            default: 10
        },
        // 是否单选
        singleCheck: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            timer: null,
            cacheParams: null,
            loading: false,
            gridList: [],
            selectedRows: [],
            checkAllFunc: null,
            tableHeight: this.screenHeight - 298,
            pagination: {
                current: 1,
                pageSize: this.pageSize,
                total: 0,
                size: 'small',
                pageSizeOptions: ['10', '20', '30', '50', '100']
            }
        };
    },
    computed: {
        screenHeight() {
            return this.$store.state.screenHeight;
        }
    },
    mounted() {
        scrollCache[this._uid] = 0;
        this.$nextTick(() => {
            if (!this.delayInit) {
                this.listData();
            }
        });
        this.resize();
        this.cacheParams = clone(this.params);
        this.$broadcast_.on('search-box-change', this.resize);
        this.$refs.scroll?.addEventListener('scroll', this.cacheScrollTop);
    },
    activated() {
        if (this.$refs.scroll) this.$refs.scroll.scrollTop = scrollCache[this._uid] || 0;
        this.$broadcast_.on('search-box-change', this.resize);
    },
    beforeDestroy() {
        this.$broadcast_.off('search-box-change', this.resize);
        this.$refs.scroll?.removeEventListener('scroll', this.cacheScrollTop);
    },
    methods: {
        // 去除空格
        getParamsTrim(params) {
            const _params = { ...params };
            Object.keys(_params || {}).forEach(key => {
                if (isString(_params[key])) {
                    _params[key] = _params[key].trim();
                }
            });
            return _params;
        },
        // 设置loading
        setLoading(bool) {
            this.loading = bool;
        },
        // 页数切换
        currentChange(key) {
            this.pagination.current = key;
            this.listData();
        },
        // 全选切换
        checkAllChange(e, key) {
            const list = this.gridList.map(item => item[key]);
            this.selectedRows = e.target.checked ? list : [];
            if (this.checkAllFunc) this.checkAllFunc(this.selectedRows);
        },
        // 选项卡切换
        checkBoxChange(list) {
            if (this.singleCheck && list.length > 1) {
                this.selectedRows = list.filter(item => this.selectedRows?.some(id => id !== item));
            } else {
                this.selectedRows = list;
            }
            if (this.checkAllFunc) this.checkAllFunc(list);
        },
        // 显示底部page信息
        showTotal(total) {
            const totalSize = Math.ceil(total / this.pagination.pageSize);
            const str1 = `共 ${total} 条记录 `;
            const str2 = this.selectedRows.length > 0 ? '已选中 ' + this.selectedRows.length + ' 条' : '';
            const str3 = ` 第 ${this.pagination.current} / ${totalSize} 页`;
            return str1 + str2 + str3;
        },
        // 清空选项
        clearCheckBox() {
            this.selectedRows = [];
        },
        // 记录滚动信息
        cacheScrollTop() {
            scrollCache[this._uid] = this.$refs.scroll.scrollTop;
        },
        // 获取列表数据
        async listData(type) {
            if (type === 'search') {
                // 搜索时，置为1
                this.pagination.current = 1;
                this.checkBoxChange([]);
            } else {
                this.checkBoxChange([]);
            }

            if (this.$refs.scroll) this.$refs.scroll.scrollTop = 0;

            const params = this.getParamsTrim(this.params || {});

            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.url, {
                    params: Object.assign({}, params, {
                        pageSize: this.pagination.pageSize,
                        pageNo: this.pagination.current
                    }),
                    loading: this.setLoading
                })
            );

            if (err) return;

            this.gridList = res.data?.list || [];
            this.pagination.total = res.data?.count || this.gridList.length;
        },
        // 计算表格高度
        resize() {
            clearTimeout(this.timer);
            this.timer = setTimeout(() => {
                const rect = this.$el?.getBoundingClientRect();
                this.tableHeight = this.screenHeight - (rect?.top || 0) - 80;
            }, 500);
        },
        showSizeChange(e, size) {
            this.pagination.pageSize = size;
            this.listData('search');
        }
    }
};
</script>

<style scoped lang="scss">
.table-custom-wrap {
    background-color: #fff;
    .table-custom-scroll {
        overflow-y: scroll;
    }
    .empty {
        padding: 20px;
    }
    .checkbox-group {
        width: 100%;
    }
    .pagination-box {
        padding: 20px;
        .ant-pagination {
            text-align: right;
        }
    }
}
</style>
