import calendar from 'lib/util/calendar';
import clone from 'lib/json/clone';
import { isString } from 'lib/util/dataType';

export default {
    data() {
        return {
            pagination: {
                current: 1,
                pageSize: 20,
                total: 0,
                size: 'big',
                showTotal: this.showTotal,
                pageSizeOptions: ['20', '30', '40', '50'],
                showQuickJumper: true,
                showSizeChanger: true
            },
            delay: false, // 是否延迟加载
            tableHeight: null,
            gridList: [],
            loading: false,
            selectedRows: [],
            tableRowKey: null, //表格rowKey
            selectedMemory: false, // 是否跨页记忆选择项
            selectedMemoryMap: {}, // 跨页记忆选择项,tableRowKey必传
            selectedMemorySearchClear: true, // 搜索是否清空选择
            offsetTableHeight: 0, // 表格高度偏移值
            rowSelection: {
                fixed: true,
                type: 'checkbox',
                selectedRowKeys: [],
                onChange: this.selectChange
            }
        };
    },
    computed: {
        screenHeight() {
            return this.$store.state.screenHeight;
        },
        access() {
            return this.$store.state.access || {};
        },
        selectedMemoryRows() {
            if (this.rowSelection.type === 'checkbox') {
                const keys = this.rowSelection.selectedRowKeys || [];
                const rows = keys.map(key => {
                    return this.selectedMemoryMap[key];
                });
                return rows.filter(item => item);
            }

            return this.selectedRows;
        },
        isMemory() {
            return this.selectedMemory && this.rowSelection.type === 'checkbox';
        }
    },
    filters: {
        formatDate(v) {
            return calendar.format(v, 'yyyy-MM-dd HH:mm:ss');
        }
    },
    watch: {
        screenWidth() {
            this.resize();
        },
        selectType(v) {
            this.rowSelection.type = v || 'checkbox';
            this.selectedMemoryMap = {};
        }
    },
    mounted() {
        this.tableHeight = this.screenHeight - 360 + this.offsetTableHeight;
        !this.delay && this.listData();
        this.rowSelection.type = this.selectType || 'checkbox';
        this._cacheParams = clone(this.params);
        this.resize();
        this.$broadcast_.on('search-box-change', this.resize);
    },
    activated() {
        this.$broadcast_.on('search-box-change', this.resize);
    },
    beforeDestroy() {
        this.$broadcast_.off('search-box-change', this.resize);
    },
    methods: {
        // 重置
        resetSearch() {
            this.params = clone(this._cacheParams);
            this.listData('search');
        },
        // 更新重置数据
        changeResetData(opt) {
            this._cacheParams = Object.assign(this._cacheParams, opt || {});
        },
        // 计算表格高度
        resize() {
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                if (this.$el?.querySelector) {
                    const rect = this.$el?.querySelector('.ant-table')?.getBoundingClientRect();
                    this.tableHeight = this.screenHeight - (rect.top || 0) - 125;
                }
            }, 500);
        },
        // 设置loading
        setLoading(bool) {
            this.loading = bool;
        },
        showTotal(total) {
            const totalSize = Math.ceil(total / this.pagination.pageSize);
            return `
            共 ${total} 条记录
            ${
                this.rowSelection.selectedRowKeys.length > 0
                    ? '已选中 ' + this.rowSelection.selectedRowKeys.length + ' 条'
                    : ''
            }
            第 ${this.pagination.current} / ${totalSize} 页`;
        },
        // 多选
        selectChange(ids, row) {
            this.rowSelection.selectedRowKeys = ids;
            this.selectedRows = row;
        },
        // 表格翻页
        handleTableChange(opt) {
            this.pagination.current = opt.current;
            this.pagination.pageSize = opt.pageSize;
            this.listData();
        },
        // 新建
        handleAdd(title) {
            this.$refs.edit.showDrawer(null, title);
        },
        // 编辑
        handleEdit(obj, title) {
            this.$refs.edit.showDrawer(obj, title);
        },
        // 详情
        handleDetail(obj) {
            this.$refs.detail.showDetail(obj);
        },
        // 删除
        async handleDelete(obj, type) {
            let count = 1;
            if (type === 'batch') {
                obj = { id: this.rowSelection.selectedRowKeys };
                count = this.rowSelection.selectedRowKeys.length;
            }

            const [res, err] = await this.$http.awaitTo(this.$http.post(this.urls.del, obj));

            if (err) {
                return;
            }

            this.$layer.success('删除成功');

            // 当前页全部删除
            if (count === this.gridList.length) {
                this.pagination.current = Math.max(1, this.pagination.current - 1);
            }

            this.listData();
        },
        // 去除空格
        removeTrim() {
            Object.keys(this.params || {}).forEach(key => {
                if (isString(this.params[key])) {
                    this.params[key] = this.params[key].trim();
                }
            });
        },
        // 数据转换, 如果需处理数据，重写些函数
        dataConvert(list) {
            return list;
        },
        // 获取列表数据
        async listData(type) {
            if (type === 'search') {
                // 搜索时，置为1
                this.pagination.current = 1;
                if (this.selectedMemorySearchClear) {
                    this.selectChange([], []);
                }
            } else {
                this.selectChange([], []);
            }

            this.removeTrim();

            if (!this.urls?.list) {
                return
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.urls.list, {
                    params: Object.assign({}, this.params || {}, {
                        pageSize: this.pagination.pageSize,
                        page: this.pagination.current
                    }),
                    loading: this.setLoading
                })
            );

            if (err) {
                this.gridList = [];
                this.pagination.total = 0;
                return;
            }

            try {
                const list = this.dataConvert(res.data.records);
                list.forEach(item => {
                    if (this.tableRowKey && this.isMemory) {
                        this.selectedMemoryMap[item[this.tableRowKey]] = item;
                    }

                    Object.keys(item).forEach(key => {
                        if (key.toLocaleLowerCase().includes('list')) {
                            return false;
                        } else if (item[key] === '' || item[key] === null) {
                            item[key] = '/';
                        }
                    });
                });
                this.gridList = list;
                this.pagination.total = res.data.total || this.gridList.length;
            } catch (e) {
                this.gridList = [];
                this.pagination.total = 0;
            }

            // 滚动到顶部
            if (this.$el?.querySelector) {
                let table = this.$el?.querySelector('.ant-table-body');
                if (table?.scrollTo) table.scrollTo(0, 0);

                let header = this.$el?.querySelector('.ant-table-header');
                if (header?.scrollTo) header.scrollTo(0, 0);
            }
        }
    }
};
