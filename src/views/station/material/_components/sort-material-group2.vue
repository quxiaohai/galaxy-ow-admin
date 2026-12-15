<template>
    <a-modal
        title="素材库分组排序"
        class="sort-material-group"
        :width="420"
        :visible="visible"
        @ok="handleOk"
        @cancel="close"
    >
        <div class="drag-wrap group-wrap">
            <transition-group name="drag" tag="ul" ref="eventConfig">
                <li
                    @drop="dragenter($event, index)"
                    @dragover="dragover($event, index)"
                    @dragstart="dragstart(index)"
                    draggable
                    v-for="(item, index) in list"
                    :key="item.id"
                    class="group-item flex-between"
                >
                    {{ index + 1 }}、
                    <span class="flex-1">{{ item.name }}</span>
                    <span class="number">{{ item.fileCount }}</span>
                </li>
            </transition-group>
        </div>
    </a-modal>
</template>

<script>
import clone from 'lib/json/clone';

export default {
    name: 'SortMaterialGroup',
    data() {
        return {
            list: [],
            visible: false
        };
    },
    methods: {
        dragstart(index) {
            this.dragIndex = index;
        },
        dragenter(e, index) {
            e.preventDefault();
            // 避免源对象触发自身的dragenter事件
            if (this.dragIndex !== index) {
                const moving = this.list[this.dragIndex];
                this.list.splice(this.dragIndex, 1);
                this.list.splice(index, 0, moving);
                // 排序变化后目标对象的索引变成源对象的索引
                this.dragIndex = index;
            }
        },
        dragover(ev) {
            ev.preventDefault();
            // 获取拖拽元素在浏览器中的y坐标，即高度位置
            const disY = ev.clientY;
            // 从拖拽元素的父元素开始找滚动条
            const eventElement = this.$refs.eventConfig;
            const currentLocation = this.getParentAutoScrollElement(eventElement.$el);
            // 当拖拽的元素距离顶部小于200px时，说明可以进行滚动上移
            if (disY < 100) {
                // 获取当前滚动条的滚动高度
                let top = currentLocation.scrollTop;
                if (top > 0) {
                    top -= 5; // 相比上次位置减5
                    currentLocation.scrollTo(0, top);
                }
            } else if (currentLocation.clientHeight - disY < 100) {
                // 当拖拽的元素距离底部小于200px时，说明可以进行滚动下移
                // 是否移动到底部
                const scrollHeight = currentLocation.scrollHeight;
                const tabHeight = currentLocation.clientHeight;
                let scrollTop = currentLocation.scrollTop;
                let scrollBottom = scrollHeight - scrollTop - tabHeight;
                if (scrollBottom > 0) {
                    scrollTop += 5; // 相比上次位置加5
                    currentLocation.scrollTo(0, scrollTop);
                }
            }
        },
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
        },
        // 获取到有滚动条的元素，进行拖拽时的滚动操作
        getParentAutoScrollElement(el) {
            if (el.clientHeight < el.scrollHeight) {
                return el;
            } else if (el.parentElement) {
                return this.getParentAutoScrollElement(el.parentElement);
            } else {
                return document.body;
            }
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

    .modal-box {
        &:first-of-type {
            margin-bottom: 20px;
        }

        .name {
            position: relative;
            padding-left: 14px;
            width: 120px;

            &:before {
                content: '*';
                color: $red;
                position: absolute;
                left: 2px;
                top: 2px;
            }
        }
    }
    .select-box {
        width: 100%;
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
        position: relative;
        height: 300px;
        overflow: scroll;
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
}
</style>
