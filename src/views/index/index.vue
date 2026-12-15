<template>
    <div class="m-views-index">
        <navigation-bar />
        <layout-menu />
        <layout-content />
        <collapse />
    </div>
</template>

<script>
import navigationBar from './navigation-bar';
import mNavigationBar from './m-navigation-bar';
import layoutMenu from './menu';
import layoutContent from './content';
import collapse from './collapse';
import sizeMixin from 'common/mixins/size';

export default {
    name: 'Index',
    mixins: [sizeMixin],
    data() {
        return {
            showPage: false
        };
    },
    components: {
        navigationBar,
        mNavigationBar,
        layoutMenu,
        layoutContent,
        collapse
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.m-views-index {
    position: fixed;
    width: 100%;
    height: 100%;
}
</style>
