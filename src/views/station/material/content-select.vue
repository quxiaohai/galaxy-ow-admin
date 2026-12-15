<template>
    <div class="content station-meterial">
        <div class="button-wrap">
            <a-input class="input-search" placeholder="请输入素材名称" v-model="params.name" />
            <a-button type="primary" @click="search"> 搜索 </a-button>
            <a-button @click="resetSearch"> 重置 </a-button>
            <a-button type="primary" @click="materialUpload">
                上传素材
            </a-button>
        </div>
        <div class="flex-top">
            <!--    左侧分组    -->
            <div class="left-box">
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
                    </div>
                </div>
            </div>
            <!--    自定义表格    -->
            <div class="table-wrap" v-if="current">
                <table-custom
                    ref="table"
                    :url="$api.materialList"
                    :params="params"
                    row-key="id"
                    :page-size="20"
                    :delay-init="true"
                    :single-check="multiple === 1">
                    <div slot="content" class="table-content" slot-scope="option">
                        <material-select-list
                            :grid-list="option.gridList"
                            :current="current"
                            :group-list="canUseGroup"
                            :multiple="multiple"
                            :type="type"
                            @refresh="search('')"
                        />
                    </div>
                </table-custom>
            </div>
        </div>
        <!--        -->
        <material-upload ref="materialUpload" @upload="materialUploadCallback" />
    </div>
</template>

<script>
import TableCustom from 'common/components/table-custom';
import MaterialUpload from 'views/station/material/_components/material-upload';
import MaterialSelectList from 'views/station/material/_components/material-select-list';
import base64 from 'lib/str/base64';

export default {
    name: 'station-material-content-select',
    props: {
        /// 最多选几个
        multiple: {
            type: Number,
            default: 1
        },
        /// 类型，img, both, video
        type: {
            type: String,
            default: 'both'
        }
    },
    provide() {
        return {
            OrderContent: this
        };
    },
    components: { MaterialSelectList, MaterialUpload, TableCustom },
    data() {
        return {
            groupList: [],
            current: null,
            params: {
                groupId: null,
                name: ''
            }
        };
    },
    computed: {
        /// 当前分组名
        groupName() {
            return this.current?.name;
        },
        /// 是否可以继续添加分组
        canAddGroup() {
            return this.groupList?.length >= 30;
        },
        /// 可选用的分组
        canUseGroup() {
            return this.groupList;
        }
    },
    mounted() {
        this.initGroup();
    },
    methods: {
        /// 查询
        search(type = 'search') {
            this.params.groupId = this.current?.id;
            this.$nextTick(() => {
                this.$refs.table?.listData(type);
            });
        },
        /// 重置查询
        resetSearch() {
            this.params.name = '';
            this.search();
        },
        /// 更新当前分组
        initGroup() {
            this.$http.get(this.$api.materialGroupList, { params: { type: 1 } }, { wait: '加载分组...' }).then(res => {
                this.groupList = res.data || [];
                if (!this.current) this.current = this.groupList[0];
                this.search();
            });
        },
        /// 上传图片回调
        materialUploadCallback(list) {
            this.$emit('select', list.slice(0, this.multiple));
        },
        /// 设置当前选中项
        setCurrent(item) {
            this.current = item;
            this.search();
        },
        /// 判断是否当前选中项
        isCurrent(item) {
            return this.current?.id === item.id;
        },
        /// 上传素材
        materialUpload() {
            this.$refs.materialUpload.show(this.canUseGroup);
        },
        /// 获取选中的数据
        getTableSelect() {
            let gridMap = {};
            const gridList = this.$refs.table.gridList || [];
            const selects = this.$refs.table.selectedRows || [];
            gridList.forEach(item => {
                let resourceUrl = item.resourceUrl;
                if (item.frontUrl) {
                    const thmbLabel = 'thumbnailUrl=';
                    const thmbKey = resourceUrl.indexOf(thmbLabel);
                    if (thmbKey > -1) {
                        item.resourceUrl = resourceUrl.substring(0, thmbKey) + thmbLabel + base64.encode(item.frontUrl);
                    }
                }

                gridMap[item.id] = item;
            });
            return selects.map(id => gridMap[id]);
        },
        /// 清空选项
        clearCheckBox() {
            this.$refs.table?.clearCheckBox();
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/_variable.scss';

.station-meterial {
    min-width: 900px;
    background-color: $c1;

    .button-wrap {
        padding-top: 15px;
        margin-bottom: 15px;
        .input-search {
            width: 200px;
        }
    }
    .left-box {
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
            }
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
    ::v-deep .pagination-box .ant-pagination {
        text-align: center !important;
    }
}
</style>
