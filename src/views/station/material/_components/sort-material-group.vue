<template>
    <a-modal
        title="素材库分组排序"
        class="sort-material-group"
        :width="420"
        :visible="visible"
        @ok="handleOk"
        @cancel="close"
    >
        <draggable v-model="list" @start="drag = true" @end="drag = false" class="drag-wrap group-wrap">
            <transition-group>
                <li v-for="item in list" :key="item.id" class="group-item flex-between">
                    <span class="flex-1">{{ item.name }}</span>
                    <span class="number">{{ item.fileCount }}</span>
                </li>
            </transition-group>
        </draggable>
    </a-modal>
</template>

<script>
import clone from 'lib/json/clone';
import draggable from 'vuedraggable';

export default {
    name: 'SortMaterialGroup',
    components: {
        draggable
    },
    data() {
        return {
            list: [],
            visible: false
        };
    },
    methods: {
        // 显示
        show(list) {
            this.list = clone(list || []);
            this.visible = true;
        },
        handleOk() {
            this.$emit('sorted', this.list);
            this.close();
        },
        close() {
            this.visible = false;
            this.list = [];
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/_variable.scss';

.sort-material-group {
    .title {
        padding-bottom: 20px;
    }

    .select-box {
        width: 100%;
    }
    .group-wrap {
        min-height: 300px;
        max-height: 450px;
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
}
</style>
