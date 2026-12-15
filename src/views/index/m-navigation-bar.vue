<template>
    <div class="m-navigation-bar flex-between">
        <div class="menu-box" @click="showMenu = !showMenu">
            <a-icon :type="`menu-${showMenu ? 'fold' : 'unfold'}`" />
        </div>
        <div class="logo flex-left" v-href="'/'"></div>
        <a-dropdown :trigger="['click']" placement="bottomRight">
            <a class="user-info flex-right" @click="e => e.preventDefault()">
                <a-icon type="user" />
            </a>
            <a-menu class="nav-bar-menu" slot="overlay">
                <a-menu-item key="0">
                    <div class="user">
                        <div>{{ userInfo.username }}</div>
                        <span class="role" v-if="userInfo.roleName">{{ userInfo.roleName }}</span>
                    </div>
                </a-menu-item>
                <a-menu-divider />
                <a-menu-item key="1">
                    <a href="javascript:void(0);" @click="handleLogout">退出登录</a>
                </a-menu-item>
            </a-menu>
        </a-dropdown>
        <a-drawer
            class="menu-drawer"
            width="100vw"
            :height="menuHeight"
            :closable="false"
            :mask="false"
            :visible="showMenu"
            placement="bottom">
            <menu-items @hide="showMenu = false" />
        </a-drawer>
    </div>
</template>

<script>
import menuItems from 'views/index/menu-items';

export default {
    name: 'navigation-bar',
    data() {
        return {
            breads: this.$route.meta.bread,
            showMenu: false
        };
    },
    components: {
        menuItems
    },
    computed: {
        userInfo() {
            return this.$store.state.userInfo || {};
        },
        menuHeight() {
            return this.$store.state.screenHeight - 40;
        }
    },
    watch: {
        $route() {
            this.breads = this.$route.meta.bread;
        }
    },
    mounted() {
        this.$root.Bus.$on('change.bread', this.changeBread);
    },
    methods: {
        // 更新面包屑
        changeBread(opts) {
            Object.assign(this.breads[opts.index], opts.data);
            this.breads = [...this.breads];
        },
        // 退出
        handleLogout() {
            this.$store.dispatch('logout');
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.m-navigation-bar {
    height: 34px;
    background-color: $c1;
    box-sizing: border-box;
    display: none;

    .logo {
        height: 24px;
        width: 140px;
        cursor: pointer;
        background: url('../../../assets/images/header-logo.png') center no-repeat;
        background-size: 100% 100%;
    }

    .menu-box {
        width: 40px;
        padding-left: 12px;

        .anticon {
            font-size: 20px;
        }
    }

    .user-info {
        width: 40px;
        margin-right: 6px;
        padding-right: 6px;

        .anticon {
            font-size: 20px;
        }
    }
}

.nav-bar-menu {
    .user {
        font-size: 14px;
        color: $gray-dark;
        padding-left: 10px;
    }

    .role {
        font-size: $fs12;
        font-weight: bold;
    }
}

.menu-drawer {
    ::v-deep {
        .ant-drawer-body {
            padding: 0;
        }

        .ant-drawer-content-wrapper {
            box-shadow: none;
        }
    }
}

@media screen and (max-width: 1000px) {
    .m-navigation-bar {
        display: flex;
    }
}
</style>
