<template>
    <div class="content station-material flex-top">
        <!--    左侧分组    -->
        <div class="left-box">
            <div class="button-wrap">
                <a-button type="primary" @click="materialUpload" v-if="access.station_material_upload">
                    上传素材
                </a-button>
                <a-button type="primary" @click="addGroup(null)" v-if="access.station_material_add">
                    添加自定义分组
                </a-button>
                <!-- <a-button type="primary" @click="handleSortGroupShow()">
                    分组排序
                </a-button> -->
            </div>
            <div class="group-wrap">
                <div
                    v-for="(item, index) in groupList"
                    :key="index"
                    class="group-item flex-between"
                    :class="{ select: isCurrent(item) }"
                    @click="setCurrent(item)"
                >
                    <span class="flex-1">{{ item.name }}</span>
                    <span class="number">{{ item.fileCount }}</span>
                    <span class="button" @click.stop v-if="index !== noEditGroup">
                        <a-icon type="edit" class="_link icon-button" @click="addGroup(item)"
                                v-if="access.station_material_editgroup" />
                        <a-icon type="delete" class="_link icon-button" @click="deleteGroup(item)"
                                v-if="access.station_material_delgroup" />
                    </span>
                </div>
            </div>
        </div>
        <!--    自定义表格    -->
        <div class="table-wrap" v-if="current">
            <search-box>
                <template slot="form">
                    <a-form-item label="素材名称">
                        <a-input
                            class="u-input"
                            allow-clear
                            v-model.trim="params.name"
                            @keyup.enter="search"
                            placeholder="请输入素材名称"
                        ></a-input>
                    </a-form-item>
                </template>
                <template slot="search">
                    <a-button type="primary" @click="search('search')">查询</a-button>
                    <a-button @click="resetSearch" class="_reset">重置</a-button>
                </template>
            </search-box>
            <div class="header-title">
                {{ groupName }}
            </div>
            <table-custom
                ref="table"
                :url="$api.materialList"
                :params="params"
                row-key="id"
                :page-size="20"
                :delay-init="true"
            >
                <div slot="content" class="table-content" slot-scope="option">
                    <material-list-item
                        :grid-list="option.gridList"
                        :current="current"
                        :group-list="canUseGroup"
                        @refresh="search('')"
                    />
                </div>
            </table-custom>
        </div>
        <sort-material-group ref="sortGroup" @sorted="handleSorted" />
        <!--        -->
        <group-add ref="groupAdd" @addNew="initGroup" />
        <!--        -->
        <group-delete ref="groupDelete" @deleted="groupDeletedCallback" />
        <!--        -->
        <material-upload ref="materialUpload" @upload="materialUploadCallback" />
    </div>
</template>

<script>
import TableCustom from 'common/components/table-custom';
import MaterialListItem from 'views/station/material/_components/material-list-item';
import GroupAdd from 'views/station/material/_components/group-add';
import GroupDelete from 'views/station/material/_components/group-delete';
import MaterialUpload from 'views/station/material/_components/material-upload';
// import VirtualList from 'vue-virtual-scroll-list';
import SortMaterialGroup from 'views/station/material/_components/sort-material-group';

export default {
    name: 'station-material-content',
    provide() {
        return {
            OrderContent: this
        };
    },
    components: {
        MaterialUpload,
        GroupDelete,
        GroupAdd,
        MaterialListItem,
        TableCustom,
        // VirtualList,
        SortMaterialGroup
    },
    data() {
        return {
            groupList: [],
            current: null,
            params: {
                name: ''
            },
            dataList: [],
            pageNo: 1,
            pageSize: 20,
            init: false,
            total: 0
        };
    },
    computed: {
        access() {
            return this.$store.state.access;
        },
        /// 当前分组名
        groupName() {
            return this.current?.name;
        },
        /// 可选用的分组
        canUseGroup() {
            return this.groupList;
        },
        /// 不可编辑可用分组
        noEditGroup() {
            return this.groupList.findIndex(val => val.name === '未分组');
        }
    },
    mounted() {
        this.initGroup();
    },
    methods: {
        initGridData() {
            this.dataList = [];
            this.pageNo = 1;
        },
        async getDataList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.materialList, {
                    params: {
                        pageNo: this.pageNo || 1,
                        pageSize: this.pageSize || 20,
                        groupId: this.current?.id || 1,
                        name: this.params.name
                    }
                })
            );

            if (err) {
                return [];
            }

            this.total = res.data.count || 0;
            if (this.dataList.length + res.data.list.length < this.total) {
                this.pageNo++;
            }

            return res.data.list || [];
        },
        async loadDataSource() {
            if (this.init && this.dataList.length >= this.total) {
                return;
            }
            const data = (await this.getDataList()) || [];
            this.dataList = this.dataList.concat(data);
        },
        /// 重置查询
        search(type = 'search') {
            this.params = { groupId: this.current?.id, name: this.params.name };
            this.$nextTick(() => {
                this.$refs.table?.listData(type);
            });
        },
        // 重置
        resetSearch() {
            this.params = { groupId: this.current?.id, name: '' };
            this.$nextTick(() => {
                this.$refs.table?.listData('search');
            });
        },
        /// 更新当前分组
        initGroup() {
            this.$http.get(this.$api.materialGroupList, { params: { type: 1 } }, { wait: '加载分组...' }).then(res => {
                this.groupList = res.data || [];
                if (!this.current) this.current = this.groupList[0];
                this.search();
            });
        },
        /// 删除分组回调
        groupDeletedCallback(group) {
            if (this.current?.id === group.id) this.current = null;
            this.initGroup();
        },
        /// 上传图片回调
        materialUploadCallback() {
            this.search();
        },
        /// 设置当前选中项
        setCurrent(item) {
            this.current = item;
            this.search();
            // this.initGridData();
            // this.loadDataSource();
        },
        /// 判断是否当前选中项
        isCurrent(item) {
            return this.current?.id === item.id;
        },
        /// 添加/编辑自定义分组
        addGroup(group) {
            this.$refs.groupAdd.show(group);
        },
        /// 删除分组
        deleteGroup(group) {
            this.$refs.groupDelete.show(group);
        },
        /// 上传素材
        materialUpload() {
            this.$refs.materialUpload.show(this.canUseGroup);
        },
        handleSortGroupShow() {
            this.$refs.sortGroup?.show(this.groupList);
        },
        handleSorted(list) {
            this.groupList = list;
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/_variable.scss';

.station-material {
    min-width: 900px;
    background-color: $c1;

    .left-box {
        padding: 15px;
    }

    .button-wrap {
        margin-bottom: 15px;
    }

    .group-wrap {
        width: 250px;
        min-height: 300px;
        max-height: 600px;
        margin-right: 15px;
        border: 1px solid #eee;
        overflow-y: auto;

        .group-item {
            padding: 10px;
            cursor: pointer;

            &.select {
                color: $blue;
            }

            &:hover {
                background-color: #eee;

                .number {
                    display: none;
                }

                .button {
                    display: block;
                }
            }

            .button {
                display: none;
                padding-left: 10px;

                .icon-button {
                    padding-left: 5px;
                }
            }
        }
    }

    .drag-wrap {
        list-style: none;

        .drag-move {
            transition: transform 0.3s;
        }

        .list-item {
            cursor: move;
            width: 300px;
            background: #ea6e59;
            border-radius: 4px;
            color: #fff;
            margin-bottom: 6px;
            height: 50px;
            line-height: 50px;
            text-align: center;
        }
    }

    .header-title {
        padding-top: 16px;
        color: $c0;
        font-size: 16px;
        font-weight: 700;
    }

    .table-wrap {
        flex: 1;
        padding-left: 15px;
    }
}
</style>
