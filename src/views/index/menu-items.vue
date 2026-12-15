<template>
    <div class="layout-menu flex-top">
        <ul class="platform-items" :style="getMenuStyle">
            <li
                v-for="(item, i) in platformList"
                :key="item.id" class="item"
                :class="{selected: systemId === item.id}"
                @click="handleSelectPlatform(item)">
                {{ item.label }}
            </li>
        </ul>
        <a-menu
            ref="menuList"
            :style="getMenuStyle"
            mode="inline"
            v-model="selectedKeys"
            :open-keys="openKeys"
            :inline-collapsed="collapsed"
            @openChange="handleOpenChange"
        >
            <a-menu-item key="index">
                <router-link to="/" class="menu flex-left">
                    <a-icon type="home"></a-icon>
                    <span>首页</span>
                </router-link>
            </a-menu-item>
            <template v-if="menuList.length">
                <template v-for="item in menuList">
                    <a-sub-menu :key="item.id" v-if="item.children && item.children.length">
                        <span slot="title" :id="`menu-${item.id}`">
                            <a-icon :type="item.icon"></a-icon><span>{{ item.name }}</span>
                        </span>
                        <a-menu-item v-for="sub in item.children" :key="sub.id">
                            <router-link @click.native="handleClose" :to="sub.url">
                                {{ sub.name }}
                            </router-link>
                        </a-menu-item>
                    </a-sub-menu>
                    <a-menu-item :key="item.id" :id="`menu-${item.id}`" v-else>
                        <router-link @click.native="handleClose" :to="item.url" class="menu flex-left">
                            <a-icon :type="item.icon"></a-icon>
                            <span>{{ item.name }}</span>
                        </router-link>
                    </a-menu-item>
                </template>
            </template>
        </a-menu>
    </div>
</template>

<script>
import getOffset from 'lib/dom/getOffset';
import pageScroll from 'common/util/page-scroll';

export default {
    name: 'Menu',
    data() {
        return {
            selectedKeys: [],
            openKeys: [],
            platformName: 'Galaxy官网后台管理',
            platformList: [
                { name: 'Galaxy官网后台管理', label: '官网', id: 1, platformId: 1, systemId: 1 }
            ]
        };
    },
    watch: {
        $route() {
            this.selectedKeys = this.selected;
        },
        menuList() {
            this.selectedKeys = this.selected;
        }
    },
    mounted() {
        this.initMenu();
    },
    methods: {
        initMenu() {
            this.selectedKeys = this.selected;
            this.openKeys = this.selected;
            this.$root.Bus.$on('CHANGE.TAB', this.handleChangeTab);
        },
        // 关闭
        handleClose() {
            this.$emit('hide');
        },
        // 选择平台
        handleSelectPlatform(obj) {
            if (obj.id === this.systemId) {
                return false;
            }
            this.$store.commit('changePlatformId', obj.platformId);
            this.$store.commit('changeSystemId', obj.systemId);
            this.$store.commit('clearAllTab');
            this.$store.dispatch('menuList');
        },
        getCurrentPathIds(path) {
            if (path === '/') {
                return ['index'];
            }

            let key = [];
            this.menuList.forEach(item => {
                if (key.length > 0) {
                    return false;
                }

                if (!item.children) {
                    if (item.url === path) {
                        key = [item.id];
                    }
                    return;
                }

                item.children.forEach(c => {
                    if (c.url === path) {
                        key = [item.id, c.id];
                    }
                });
            });

            return key;
        },
        handleOpenChange(ev) {
            this.openKeys = ev;
        },
        handleChangeTab(route) {
            try {
                let path = route.path;
                if (route.meta.bread.length > 1) {
                    path = route.meta.bread[1].path || route.path;
                }
                const arr = this.getCurrentPathIds(path);
                this.openKeys = [...new Set(this.openKeys.concat(arr))];
                const box = this.$refs.menuList.$el;
                const node = box.querySelector(`#menu-${arr[0]}`);
                if (node) {
                    const top = getOffset(node, box).top - 66;
                    pageScroll.scrollTo.call(box, 0, top, 300);
                }
            } catch (e) {
                console.log('---scroll----', e);
            }
        }
    },
    computed: {
        // 平台id
        platformId() {
            return this.$store.state.platformId || 1;
        },
        // 系统id
        systemId() {
            return this.$store.state.systemId || 1;
        },
        menuList() {
            return this.$store.state.menuList;
        },
        userInfo() {
            return this.$store.state.userInfo || {};
        },
        getMenuStyle() {
            const height = this.$store.state.screenHeight;
            return { height: height - 56 + 'px', overflowY: 'auto', overflowX: 'hidden' };
        },
        getStyle() {
            return { width: this.collapsed ? '100px' : '260px' };
        },
        collapsed() {
            return this.$store.state.collapsed;
        },
        getPath() {
            const route = this.$route;
            if (route.meta.bread.length > 1) {
                return route.meta.bread[1].path || route.path;
            }
            return route.path;
        },
        selected() {
            return this.getCurrentPathIds(this.getPath);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.layout-menu {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    background-color: $c1;
    z-index: 10;
    overflow: auto;

    .platform-items {
        width: 50px;
        height: 100%;
        overflow: auto;
        border-right: 1px solid $white-dark;

        .item {
            width: 100%;
            @extend %ellipsis-basic;
            line-height: 40px;
            font-size: $fs14;
            text-align: center;
            color: $gray-dark;
            cursor: pointer;
            margin-bottom: 8px;

            &:hover {
                background-color: #f0f8ff;
            }

            &.selected {
                background-color: $blue;
                color: $c1;
                font-weight: bold;

                &:hover {
                    background-color: $blue;
                }
            }

            &.plus {
                width: 30px;
                margin: 0 auto;
                background-color: $blue;
                border-radius: 4px;
                height: 30px;
                margin-top: 14px;
                cursor: pointer;

                &:hover {
                    background-color: rgba($blue, 0.8);
                }

                .anticon-plus {
                    font-size: $fs18;
                    color: $c1;
                }
            }
        }
    }

    .ant-menu {
        border-right: 0 none;

        &.ant-menu-root {
            max-width: calc(100% - 51px);

            > .ant-menu-item, > .ant-menu-submenu > ::v-deep .ant-menu-submenu-title {
                padding-left: 18px !important;
            }
        }

        .ant-menu-item {
            width: auto;
            margin-top: 0;

            > a {
                min-width: 50px;
                @extend %ellipsis-basic;
            }
        }

        .menu {
            display: flex;
        }
    }

    &:before {
        content: '';
        height: 100%;
        border-right: 1px solid $white-dark;
        position: absolute;
        right: 0;
        top: 0;
        z-index: 10;
    }
}
</style>
