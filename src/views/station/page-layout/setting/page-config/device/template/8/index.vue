<template>
    <div class="phone-template-8">
        <div class="page-width">
            <div class="title-wrap flex-between">
                <div class="title title-xl">{{ panel.title }}</div>
                <ul
                    :style="boxStyle"
                    class="slide-tabs flex-left">
                    <li
                        class="tab w22"
                        @click.stop.prevent="handleSelect(item.id)"
                        v-for="item in list"
                        :class="{active: selected === item.id}"
                        :style="selected === item.id ? activeStyle : textStyle"
                        :key="item.id">
                        {{ item.name }}
                    </li>
                </ul>
            </div>
            <slot name="tab" :list="getTabList"/>
        </div>
    </div>
</template>

<script>
import getOffset from 'lib/dom/getOffset';

export default {
    name: 'template-8',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        },
        panel: {
            type: Object,
            default() {
                return {};
            }
        },
        scrollTop: Number
    },
    computed: {
        selected() {
            return this.panel.selected;
        },
        textStyle() {
            if (this.panel) {
                return {
                    color: this.panel.color
                };
            }
            return null;
        },
        activeStyle() {
            if (this.panel) {
                return {
                    color: this.panel.activeColor
                };
            }
            return null;
        },
        boxStyle() {
            if (this.panel) {
                return {
                    backgroundColor: this.panel.backgroundColor
                };
            }
            return null;
        },
        // 获取标签下的模块
        getTabList() {
            const order = this.list?.find(item => this.selected === item.id)?.order;
            if (order) {
                const map = {};
                this.$store.state.pageConfig.sections.forEach((item, index) => {
                    map[item.id] = {
                        index,
                        ...item
                    };
                });
                return order.filter(key => map[key]).map(key => map[key]);
            }

            return [];
        }
    },
    methods: {
        handleSelect(val) {
            this.$store.state.pageConfig.sections.find(item => item.type === 7).selected = val;
            const node = this.$parent.$refs.phone;
            const boxTop = getOffset(node).top;
            const top = getOffset(this.$el, node).top;
            if (top - boxTop <= this.scrollTop) {
                node.scrollTop = top - boxTop;
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/device-static';

.phone-template-8 {
    width: 100%;

    .slide-tabs {
        gap: 40px;

        .tab {
            line-height: 48px;
            font-size: $fs20;
            color: $gray;
            position: relative;
            cursor: pointer;
            transition: color 0.3s, transform 0.3s;

            &:before {
                content: '';
                width: calc(100% + 8px);
                height: 2px;
                background: #000000;
                position: absolute;
                left: 0;
                margin-left: -4px;
                bottom: 1px;
                transform: scaleX(0);
                transition: transform .3s;
            }

            &:hover {
                color: $black;
            }

            &.active {
                color: $black;

                &:before {
                    transform: scaleX(1);
                }
            }
        }
    }
}
</style>
