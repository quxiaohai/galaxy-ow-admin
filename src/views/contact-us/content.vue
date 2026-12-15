<template>
    <div class="content">
        <!-- 查询区域-->
        <search-box>
            <template slot="form">
                <a-form-item label="关键字">
                    <a-input
                        class="u-input"
                        allow-clear
                        v-model.trim="params.keyword"
                        @keyup.enter="listData('search')"
                        placeholder="请输入关键字"
                    ></a-input>
                </a-form-item>
                <a-form-item label="类型">
                    <a-select class="u-select" allow-clear placeholder="请选择" v-model="params.type">
                        <a-select-option v-for="(item, i) in map.typeList" :key="i" :value="item.value">
                            {{ item.label }}
                        </a-select-option>
                    </a-select>
                </a-form-item>
            </template>
            <template slot="search">
                <a-button type="primary" @click="listData('search')">查询</a-button>
                <a-button @click="resetSearch">重置</a-button>
            </template>
        </search-box>
        <!-- 表格区域-->
        <div class="page-table-box">
            <a-table
                :columns="columns"
                row-key="id"
                size="middle"
                :loading="loading"
                :scroll="{ x: 1500, y: tableHeight }"
                :data-source="gridList"
                :pagination="pagination"
                @change="handleTableChange"
                bordered
            >
                <model-box-text slot="content" slot-scope="text">
                    <a class="_link">在线留主</a>
                    <template slot="content">{{ text }}</template>
                </model-box-text>
                <template slot="action" slot-scope="text, record">
                    <router-link class="_link" :to="`/contact-us/detail/${record.id}`"> 查看 </router-link>
                </template>
            </a-table>
        </div>
    </div>
</template>

<script>
import mixinTable from 'common/mixins/table';
import calendar from 'lib/util/calendar';

export default {
    name: 'Content',
    mixins: [mixinTable],
    data() {
        const vm = this;
        return {
            map: {
                typeList: [
                    {
                        label: '联系我们',
                        value: 1
                    },
                    {
                        label: '商务合作',
                        value: 2
                    }
                ],
                typeMap: {
                    1: '联系我们',
                    2: '商务合作'
                }
            },
            // 表头
            columns: [
                {
                    title: 'ID',
                    dataIndex: 'id',
                    width: 120
                },
                {
                    title: '电子邮箱',
                    dataIndex: 'email'
                },
                {
                    title: '联系电话',
                    dataIndex: 'mobile'
                },
                {
                    title: '公司地址',
                    dataIndex: 'companyAddress'
                },
                {
                    title: '类型',
                    dataIndex: 'category',
                    width: 140,
                    customRender(val) {
                        return vm.map.typeMap[val] || '联系我们';
                    }
                },
                {
                    title: '在线留主',
                    dataIndex: 'content',
                    width: 180,
                    scopedSlots: { customRender: 'content' }
                },
                {
                    title: '提交时间',
                    dataIndex: 'createdAt',
                    width: 180,
                    customRender(val) {
                        return calendar.format(val, 'yyyy-MM-dd HH:mm:ss');
                    }
                },
                {
                    title: '操作',
                    dataIndex: 'action',
                    fixed: 'right',
                    scopedSlots: { customRender: 'action' },
                    width: 120
                }
            ],
            params: {
                keyword: '',
                type: undefined
            },
            urls: {
                list: this.$api.contactList
            }
        };
    },
    computed: {
        isNow() {
            return calendar.format(calendar.getDate(), 'yyyy-MM-dd HH:mm:ss');
        }
    },
    methods: {
        // 删除
        async handleDelete(obj) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.delNews, {
                    id: obj.id
                })
            );
            if (err) {
                return false;
            }

            this.$layer.success('删除成功');
            this.listData();
        },
        // 撤回
        async handleWithdraw(obj) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.withdrawNews, {
                    id: obj.id,
                    status: 2
                })
            );
            if (err) {
                return false;
            }

            this.$layer.success('撤回成功');
            this.listData();
        },
        // 启用，禁用
        async handleStatus(obj, type) {
            const [res, err] = await this.$http.awaitTo(
                this.$http.lock.post(
                    this.$api.newsStatus,
                    {
                        id: obj.id,
                        status: type === 0 ? 1 : 0
                    },
                    {
                        wait: '正在提交...'
                    }
                )
            );

            if (err) {
                return;
            }

            obj.status = type === 0 ? 1 : 0;

            this.$layer.success(type === 1 ? '已禁用' : '已启用');
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.page-table-box {
    .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
    }

    ::v-deep .ant-table-row-cell-break-word {
        padding-top: 2px !important;
        padding-bottom: 0 !important;
    }
}
.image {
    width: 40px;
    height: 40px;
    object-fit: cover;
    margin-right: 10px;
}
</style>
