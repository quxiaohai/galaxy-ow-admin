<template>
    <div class="m-navigation-bar flex-between" :class="{collapsed: collapsed}">
        <a-breadcrumb>
            <a-breadcrumb-item>
                <a href="/#/">
                    <a-icon type="home"></a-icon>
                </a>
            </a-breadcrumb-item>
            <a-breadcrumb-item v-for="(item, i) in breads" :key="i">
                <template v-if="item.path">
                    <a :href="`/#${item.path}`">
                        <a-icon v-if="item.icon" :type="item.icon"></a-icon>
                        <span>{{ item.label }}</span>
                    </a>
                </template>
                <template v-else>
                    <a-icon v-if="item.icon" :type="item.icon"></a-icon>
                    <span>{{ item.label }}</span>
                </template>
            </a-breadcrumb-item>
        </a-breadcrumb>
        <div class="flex-center">
            <a-dropdown>
                <div class="info flex-center" @click="e => e.preventDefault()">
                    <a-icon type="user" :style="{fontSize: '16px'}"></a-icon>
                    <div class="user">
                        <div>{{ userInfo.username }}</div>
                        <span class="role" v-if="userInfo.roleName">{{ userInfo.roleName }}</span>
                    </div>
                </div>
                <a-menu slot="overlay" style="width: 100px">
                    <a-menu-item>
                        <a href="javascript:void(0);" @click="logout">退出登录</a>
                    </a-menu-item>
                </a-menu>
            </a-dropdown>
        </div>
    </div>
</template>

<script>

export default {
    name: 'navigation-bar',
    data() {
        return {
            userImg: this.$global.imgApi.userImg,
            breads: this.$route.meta.bread
        };
    },
    computed: {
        userInfo() {
            return this.$store.state.userInfo || {};
        },
        collapsed() {
            return this.$store.state.collapsed;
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
        // 修改密码
        uploadPwd() {
            this.$refs.pwd.onShow();
        },
        // 退出
        logout() {
            this.$store.dispatch('logout');
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.m-navigation-bar {
    height: $navigation-bar-height;
    background-color: $c1;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.07), 0 8px 10px 0 rgba(240, 240, 243, 0.2);
    padding: 0 40px 0 18px;
    box-sizing: border-box;
    position: relative;
    padding-left: 274px;
    @include transition(all 0.3s linear);

    &.collapsed {
        padding-left: 114px;
    }

    .info {
        padding: 0 5px;
        cursor: pointer;
    }

    .avatar {
        width: 30px;
        height: 30px;
        border-radius: 50%;
    }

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

@media screen and (max-width: 1000px) {
    .m-navigation-bar {
        display: none;
    }
}
</style>
