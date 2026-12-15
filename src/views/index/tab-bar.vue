<template>
    <div class="m-tab-bar" v-if="tabs.length">
        <a-tabs class="tabs-box" v-model="selected" size="small" @change="handleChangeTab">
            <a-tab-pane :key="item.path" v-for="item in tabs">
                <span class="tab" slot="tab" @contextmenu.prevent="handleContextMenu(item, $event)">
                    {{ item.label }}
                    <a-icon
                        @click.stop="delTab(item)"
                        type="close"
                        v-if="tabs.length > 1"
                        title="关闭"
                        :style="{fontSize: '12px'}"></a-icon>
                </span>
            </a-tab-pane>
        </a-tabs>
        <a-dropdown placement="bottomRight" :trigger="['click']">
            <div class="tags-dropdown flex-center" @click="e => e.preventDefault()">
                <a-icon type="tags" />
            </div>
            <a-menu v-model="selectedMobile" slot="overlay">
                <a-menu-item
                    :key="item.path"
                    v-for="item in tabs"
                    @click.native="handleChangeTab(item.path)">
                    <span class="tab">
                        {{ item.label }}
                        <a-icon
                            @click.stop="delTab(item)"
                            type="close"
                            v-if="tabs.length > 1"
                            title="关闭"
                            :style="{fontSize: '12px'}"></a-icon>
                    </span>
                </a-menu-item>
            </a-menu>
        </a-dropdown>
    </div>
</template>

<script>
import { bus } from 'lib/comp/bus';
import contextMenu from './context-menu';
import getOffset from 'lib/dom/getOffset';

export default {
    data() {
        return {
            // 记录已存在的页面
            cache: {},
            selected: ''
        };
    },
    computed: {
        tabs() {
            return this.$store.state.tabs;
        },
        selectedMobile() {
            return !this.selected ? [] : [this.selected]
        }
    },
    mounted() {
        this.$store.commit('loadTab');
        this.$router.afterEach(this.addTab);
        bus.$on('DEL.TAB', this.handleDelete);
        this.initCache();
        this.addTab();
    },
    methods: {
        // 监听删除
        handleDelete() {
            // 如果异常，所有tab全部清除了，则打开首页标签
            if (this.tabs.length === 0) {
                this.$router.push('/');
            } else if (!this.hasTab({ path: this.selected })) {
                this.setTab(this.tabs[this.tabs.length - 1]);
            }
        },
        showMenu(obj, ev) {
            const offset = getOffset(ev.target);
            this._menu.postMessage(obj);
            this._menu.show(offset.left, offset.top + 34);
        },
        // 右键操作
        handleContextMenu(obj, ev) {
            if (this.tabs.length <= 1) {
                return false;
            }

            if (this._menu) {
                return this.showMenu(obj, ev);
            }

            this._menu = this.$layer.popup({
                autoHide: true,
                overlay: {
                    show: false
                },
                animate: {
                    name: 'fade'
                }
            });

            this._menu.loader('<context-menu/>', {
                components: { contextMenu }
            });

            this.showMenu(obj, ev);

            this._menu.bind('hide', () => {
                this._menu.destroy();
                this._menu = null;
            });
        },
        initCache() {
            this.tabs.forEach(item => {
                this.cache[item.path] = true;
            });
        },
        addTab() {
            const obj = {
                id: Math.round(Math.random() * 100000),
                path: this.$route.fullPath,
                label: this.$route.name
            };

            // 拦截登录
            if (obj.path.includes('/login')) {
                return;
            }

            if (obj.path === '/') {
                this.selected = '/';
                return;
            }

            if (obj.path.includes('/setting/page-config') && !this.$store.state.collapsed) {
                this.$store.commit('toggleCollapsed');
            }

            if (!this.hasTab(obj)) {
                this.$store.commit('addTab', obj);
                this.selected = obj.path;
                if (this.cache[obj.path]) {
                    this.$root.Bus.$emit('REFRESH.REQUEST');
                } else {
                    this.cache[obj.path] = true;
                }
            } else if (obj.path !== this.selected) {
                this.setTab(obj);
            }
        },
        hasTab(obj) {
            return this.tabs.filter(r => r.path === obj.path).length > 0;
        },
        setTab(obj) {
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                this.$router.push(obj.path);
                this.selected = obj.path;
            }, 100);
        },
        delTab(obj) {
            this.$store.commit('delTab', obj);
        },
        handleChangeTab(path) {
            this.$router.push(path, route => {
                this.$root.Bus.$emit('CHANGE.TAB', route);
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.tags-dropdown {
    display: none;
}

.m-tab-bar {
    border-top: 1px solid $white-light;
    box-sizing: border-box;
    background-color: $c1;
    box-shadow: 0 4px 4px 0 rgba($c0, 0.05);
    min-width: 800px;

    .ant-tabs {
        padding-top: 12px;
    }

    ::v-deep .ant-tabs-ink-bar {
        display: none !important;
    }

    ::v-deep .ant-tabs-bar {
        margin-bottom: 0;
        padding-left: 12px;
    }

    ::v-deep .ant-tabs-tab {
        padding: 0 8px;
        margin: 0 1px;
        background-color: $page-bg;
        border-radius: 4px 4px 0 0;

        &.ant-tabs-tab-active {
            color: $c1;
            background-color: $blue;

            .anticon {
                color: $c1;
            }
        }
    }

    .tab {
        padding: 6px 0 6px;
        display: inline-block;
    }

    .anticon {
        color: $gray;
        margin-left: 10px;
        @include transition(all 0.5s);

        &:hover {
            color: $blue;
            @include rotate(180deg);
        }
    }
}

@media screen and (max-width: 1000px) {
    .tabs-box {
        display: none;
    }

    .tags-dropdown {
        display: flex;
        position: fixed;
        right: 40px;
        top: 0;
        z-index: 99;
        width: 40px;
        height: 34px;

        .anticon {
            font-size: 20px;
            color: $c0;
            margin: 0;

            &:hover {
                color: $c0;
                @include rotate(0);
            }
        }
    }
}
</style>
