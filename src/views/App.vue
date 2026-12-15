<template>
    <a-config-provider :locale="locale">
        <router-view></router-view>
    </a-config-provider>
</template>
<script>
import zhCN from 'ant-design-vue/lib/locale-provider/zh_CN';

export default {
    data() {
        return {
            locale: zhCN
        };
    },
    created() {
        this.initModel();
    },
    methods: {
        initModel() {
            if (/macintosh|mac os x/i.test(navigator.userAgent.toLocaleLowerCase())) {
                document.body.classList.add('mac-os');
            } else {
                document.body.classList.add('win-os');
            }
            this.$store.dispatch('menuList', true);
        }
    }
};
</script>
<style lang="scss">
@import 'common/style/common';

%fontFamily {
    font-family: PingFangSC;
}

body {
    min-height: 100vh;
    @extend %scrolling;
    @extend %fontFamily;
    background-color: $white-simple;
}

html {
    @extend %fontFamily;
}
</style>
