<template>
    <div :style="{ height: height + 'px' }" class="phone-preview flex-center">
        <div class="phone-show" :style="boxStyle">
            <div ref="phone" :style="boxStyle" @scroll="handleScroll" class="scrolling hide-scroll-bar">
                <div :class="{ bottom: needPaddingBottom }" class="module-wrap">
                    <template v-for="item in sectionList">
                        <component
                            @click.native="handleMenuLocation(item.id)"
                            v-if="showLoadMod(item)"
                            class="module-box"
                            :class="{ selected: selected === item.id }"
                            :ref="`module-${item.id}`"
                            :list="item.children"
                            :panel="item"
                            :scroll-top="scrollTop"
                            :key="item.id"
                            :is="`template${item.type + 1}`"
                        >
                            <template slot="tab" slot-scope="data">
                                <component
                                    v-for="item in data.list"
                                    :list="item.children"
                                    :panel="item"
                                    :key="item.id"
                                    :is="`template${item.type + 1}`"
                                />
                            </template>
                        </component>
                    </template>
                </div>
            </div>
            <template v-for="item in fixedSections">
                <component
                    @click.native="handleMenuLocation(item.id)"
                    class="module-box"
                    :class="{ selected: selected === item.id }"
                    :list="item.children"
                    :key="item.id"
                    :is="`template${item.type + 1}`"
                />
            </template>
        </div>
    </div>
</template>

<script>
import template1 from './template/1';
import template2 from './template/2';
import template3 from './template/3';
import template4 from './template/4';
import template5 from './template/5';
import template6 from './template/6';
import template7 from './template/7';
import template8 from './template/8';
import template9 from './template/9';
import template10 from './template/10';
import template11 from './template/11';
import template12 from './template/12';
import template13 from './template/13';
import template14 from './template/14';
import template15 from './template/15';
import template16 from './template/16';
import template17 from './template/17';
import template18 from './template/18';
import template19 from './template/19';
import template20 from './template/20';
import template21 from './template/21';
import template22 from './template/22';
import template23 from './template/23';
import template24 from './template/24';
import template25 from './template/25';
import template26 from './template/26';
import template27 from './template/27';
import template28 from './template/28';
import template29 from './template/29';
import { bind, unbind, fire } from 'lib/comp/bus';
import getOffset from 'lib/dom/getOffset';
import pageScroll from 'common/util/page-scroll';

export default {
    name: 'phone-preview',
    components: {
        template1,
        template2,
        template3,
        template4,
        template5,
        template6,
        template7,
        template8,
        template9,
        template10,
        template11,
        template12,
        template13,
        template14,
        template15,
        template16,
        template17,
        template18,
        template19,
        template20,
        template21,
        template22,
        template23,
        template24,
        template25,
        template26,
        template27,
        template28,
        template29
    },
    provide() {
        return {
            pages: this
        };
    },
    data() {
        return {
            scrollTop: 0
        };
    },
    computed: {
        pageInfo() {
            return this.$store.state.pageConfig;
        },
        sectionList() {
            return this.pageInfo.sections.filter((item) => !item.disabled);
        },
        selected() {
            return this.pageInfo.selected;
        },
        height() {
            return this.$store.state.screenHeight - 186;
        },
        boxStyle() {
            const color = '#FFFFFF'; // this.sectionList.find((item) => item.type === 11)?.children?.[0]?.backgroundColor;
            const current = Math.min(667, Math.max(556, this.height));
            const height = this.$store.state.screenHeight;
            const width = this.$store.state.screenWidth;
            const collapsed = this.$store.state.collapsed;
            return {
                width: width - (collapsed ? 730 : 890) + 'px',
                height: height - 136 + 'px',
                backgroundColor: color
            };
        },
        // 需要固定模块
        /*******
         * 10：预约按钮
         * 13: 分享
         * 14: 以旧换新底部按钮
         * 15: 右侧悬浮按钮
         * 20：以旧换新查看订单按钮
         *
         */
        fixedSections() {
            // const include = [10, 13, 14, 15, 20];
            // return this.sectionList.filter(item => include.includes(item.type));
            return [];
        },
        needPaddingBottom() {
            // return this.sectionList.some((item) => item.type === 10 || item.type === 14 || item.type === 20);
            return false;
        }
    },
    mounted() {
        bind('CHANGE.MENU.AFTER', this.onScrollTo);
    },
    beforeDestroy() {
        unbind('CHANGE.MENU.AFTER', this.onScrollTo);
    },
    methods: {
        // 显示可正常加载模块
        /******
         * 10: 预约按钮
         * 11: 全局配置
         * 13: 分享
         * 14: 以旧换新底部按钮
         * 15: 右侧悬浮按钮
         * 20: 以旧换新查看订单按钮
         * 21: 以旧换新页面主题色
         * @param item
         * @returns {boolean}
         */
        showLoadMod(item) {
            return !item.pid;
        },
        // 滚动
        handleScroll(ev) {
            this.scrollTop = ev.target.scrollTop;
        },
        // 更新menu
        handleChangeMenu(menu) {
            this.menuList = menu;
        },
        // 菜单定位
        handleMenuLocation(id) {
            if (this.selected === id) {
                return false;
            }
            fire('CHANGE.MODULE.BEFORE', {
                id,
                oldId: this.selected,
                blockId: 0,
                oldBlockId: this.pageInfo.blockSelected
            });
            this.pageInfo.selected = id;
            this.pageInfo.blockSelected = 0;
        },
        // 滚动到指定位置
        onScrollTo({ id }) {
            this.$nextTick(() => {
                const node = this.$refs[`module-${id}`]?.[0]?.$el;
                if (node && node.getBoundingClientRect) {
                    const top = getOffset(this.$refs.phone).top;
                    pageScroll.scrollTo.call(this.$refs.phone, 0, getOffset(node, this.$refs.phone).top - top, 300);
                }
            });
        }
    }
};
</script>

<style lang="scss">
@import 'assets/font/han-sans/w16/result.css';
@import 'assets/font/han-sans/w22/result.css';
@import 'common/style/device-static';
@import './font/iconfont.scss';

.flex-column {
    display: flex;
    flex-direction: column;
}
.title-xl,
.title-l,
.title-s {
    font-size: $fs48;
    font-weight: $fw700;
    line-height: 1.2;
}

.title-l {
    font-size: $fs32;
}

.title-s {
    font-size: $fs24;
}

@media screen and (max-width: 799px) {
    .title-xl {
        font-size: 60px;
    }

    .title-l {
        font-size: $fs48;
    }

    .title-s {
        font-size: $fs36;
    }
}

.scrolling {
    @extend %scrolling;
}

.phone-preview {
    width: 100%;
    flex: 1;
    align-items: flex-start;
    box-sizing: border-box;
    position: relative;

    .image,
    .video {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .page-width {
        width: 100%;
        padding: 0 calc((100% - $page-width) / 2);
    }

    .mobile-done,
    .mobile-done\:flex {
        display: none;
    }

    @media screen and (max-width: 799px) {
        .page-width {
            padding: 0 40px;
        }
        .desktop-done {
            display: none;
        }
        .mobile-done {
            display: block;
        }
        .mobile-done\:flex {
            display: flex;
        }
    }

    .w22 {
        font-weight: $fw700;
    }

    * {
        font-family: DreamHanSansCN, sans-serif;
        box-sizing: border-box;
        font-weight: 400;
    }

    .phone-show {
        width: 100%;
        &.mobile {
            width: 375px;
        }
        box-shadow: 0 0 5px rgba($c0, 0.2);
        position: relative;
        background-color: #ffffff;

        .scrolling {
            overflow-x: hidden;
        }
    }

    .module-wrap {
        position: relative;
        display: flex;
        flex-direction: column;

        &.bottom {
            padding-bottom: 88px;
        }
    }

    .module-box {
        cursor: pointer;
        box-sizing: border-box;
        position: relative;

        &.selected {
            border: 1px solid $purple;
        }
    }
}
</style>
