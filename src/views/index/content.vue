<template>
    <div class="layout-content" :style="boxStyle">
        <tab-bar />
        <div class="admin-content">
            <div v-if="$route.path === '/'" class="index flex-center">
                <div class="title">欢迎进入GALAXY后台管理系统！！</div>
            </div>
            <div class="router-box" ref="routerBox" id="root-router-box" :style="routerStyle" v-if="isRouterAlive">
                <keep-alive :include="includes" :max="20">
                    <router-view ref="routerView" :key="getKey"></router-view>
                </keep-alive>
            </div>
        </div>
    </div>
</template>

<script>
import { bus } from 'lib/comp/bus';
import tabBar from './tab-bar';
import { isArray } from 'lib/util/dataType';

export default {
    name: 'Content',
    data() {
        return {
            isRouterAlive: false,
            includes: [
                'page-layout-setting-index',
                'page-layout-setting-product-list',
                'page-layout-setting-page-config'
            ],
            keys: {}
        };
    },
    components: {
        tabBar
    },
    watch: {
        $route() {
            this.createKey();
            this.cacheKeepAlive();
        }
    },
    mounted() {
        this.cacheKeepAlive();
    },
    computed: {
        getKey() {
            const path = this.$route.fullPath;
            return this.keys[path]?.key;
        },
        screenWidth() {
            return this.$store.state.screenWidth;
        },
        collapsed() {
            return this.$store.state.collapsed;
        },
        boxStyle() {
            const isSmall = this.screenWidth <= 1000;
            const left = isSmall ? 0 : (this.collapsed ? 100 : 260);
            const width = this.$store.state.screenWidth;
            const height = this.$store.state.screenHeight;
            return {
                height: height - (isSmall ? 34 : 56) + 'px',
                width: width - left + 'px',
                left: left + 'px'
            };
        },
        routerStyle() {
            const height = this.$store.state.screenHeight;
            const isSmall = this.screenWidth <= 1000;
            return {
                maxHeight: height - (isSmall ? 34 : 125) + 'px'
            };
        },
        isMall() {
            return this.$store.state.systemId === 1;
        },
        isCdp() {
            return this.$store.state.systemId === 3;
        }
    },
    created() {
        bus.$on('REFRESH.REQUEST', this.refreshRequest);
        bus.$on('DEL.CACHE', this.handleDelTab);
        bus.$on('DEL.CACHE.ALL', this.handleDelAllTab);
        this.$root.Bus.$on('REFRESH.REQUEST', this.refreshRequest);
        this.$root.Bus.$on('SCROLL.TOP', this.handleScrollTop);
        this.createKey();
    },
    methods: {
        cacheKeepAlive() {
            this.isRouterAlive = true;
            this.$nextTick(() => {
                this.keys[this.$route.fullPath].vue = this.$refs.routerView;
            });
        },
        // 创建KEY
        createKey() {
            const path = this.$route.fullPath;
            if (!this.keys[path]) {
                this.keys[path] = {
                    key: Date.now()
                };
            }

        },
        handleDelAllTab() {
            Object.keys(this.keys).forEach(key => {
                const obj = this.keys[key];
                if (obj?.vue) {
                    this.removeKeepAliveCache(obj.vue);
                }
            });

            this.keys = {};
        },
        handleDelTab(obj) {
            if (isArray(obj)) {
                obj.forEach(item => {
                    const opt = this.keys[item.path];
                    if (opt?.vue) {
                        this.removeKeepAliveCache(opt.vue);
                    }
                    delete this.keys[item.path];
                });
            } else {
                const opt = this.keys[obj.path];
                if (opt?.vue) {
                    this.removeKeepAliveCache(opt.vue);
                }
                delete this.keys[obj.path];
            }
        },
        removeKeepAliveCache(vue) {
            try {
                let key =
                    vue.$vnode.key ??
                    vue.$vnode.componentOptions.Ctor.cid +
                    (vue.$vnode.componentOptions.tag ? `::${vue.$vnode.componentOptions.tag}` : '');
                let cache = vue.$vnode.parent?.componentInstance.cache || {};
                let keys = vue.$vnode.parent?.componentInstance.keys || [];

                if (cache[key]) {
                    if (this.includes.includes(vue.$options.name)) {
                        vue.$destroy();
                    }
                    delete cache[key];
                    let index = keys.indexOf(key);
                    if (index > -1) {
                        keys.splice(index, 1);
                    }
                }
            } catch (e) {
                console.log('remove keep-alive err:', e);
            }
        },
        handleScrollTop() {
            this.$refs.routerBox.scrollTop = 0;
        },
        refreshRequest() {
            this.isRouterAlive = false;
            this.$nextTick(() => {
                this.isRouterAlive = true;
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.layout-content {
    position: absolute;
    top: $navigation-bar-height;
    z-index: 9;
    overflow-x: auto;
}

.admin-content {
    box-sizing: border-box;
    padding: 12px 12px 0;
    min-width: 800px;

    .index {
        width: 100%;
        height: 80vh;

        .title {
            font-size: 32px;
            font-weight: bold;
        }
    }

    .router-box {
        @extend %scrolling;
    }
}

@media screen and (max-width: 1000px) {
    .layout-content {
        top: 34px;
    }
}
</style>
