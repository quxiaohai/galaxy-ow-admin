<template>
    <div
        v-show="show"
        class="m-menu-btn flex-center _hover"
        :class="{collapsed: collapsed}"
        :data-hover="!collapsed ? '折叠' : '展开'"
        @click="toggleCollapsed">
        <a-icon class="icon" :type="collapsed ? 'menu-unfold' : 'menu-fold'"></a-icon>
    </div>
</template>

<script>
import { bus } from 'lib/comp/bus';

export default {
    name: 'collapse',
    computed: {
        collapsed() {
            return this.$store.state.collapsed;
        }
    },
    data() {
        return {
            show: true
        };
    },
    mounted() {
        // 是否关闭collapse
        bus.$on('toggle.collapse', this.handleCollapse);
    },
    methods: {
        toggleCollapsed() {
            this.$store.commit('toggleCollapsed');
        },
        handleCollapse(bool) {
            this.show = bool;
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.m-menu-btn {
    width: 32px;
    height: 32px;
    @include transition(all 0.3s linear);
    cursor: pointer;
    position: fixed;
    left: 259px;
    bottom: 32px;
    z-index: 13;
    background-color: $c1;
    border-radius: 0 32px 32px 0;
    border: 1px solid $white-dark;
    border-left: 0 none;

    &.collapsed {
        @include translateX(-160px);
    }

    &:hover {
        background-color: rgba($blue, 0.8);

        .icon {
            color: $c1;
        }
    }

    .icon {
        font-size: 16px;
    }
}

@media screen and (max-width: 1000px) {
    .m-menu-btn {
        display: none;
    }
}
</style>
