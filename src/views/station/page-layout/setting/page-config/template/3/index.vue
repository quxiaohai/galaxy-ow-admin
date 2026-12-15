<template>
    <banner-panel v-if="showParent"/>
    <banner-block file-type="img" v-else ref="resource"/>
</template>

<script>
import bannerPanel from './_components/banner-panel';
import bannerBlock from './_components/banner-block';
import { bind, unbind } from 'lib/comp/bus';

export default {
    name: 'template-3',
    data() {
        return {
            showParent: false
        };
    },
    components: {
        bannerPanel,
        bannerBlock
    },
    mounted() {
        bind('CHANGE.MENU.3', this.handleChangeBlock);
        this.handleChangeBlock({
            id: this.$store.state.pageConfig.selected,
            blockId: this.$store.state.pageConfig.blockSelected
        });
    },
    beforeDestroy() {
        unbind('CHANGE.MENU.3', this.handleChangeBlock);
    },
    methods: {
        handleChangeBlock(option) {
            if (option.blockId === 0) {
                this.showParent = true;
            } else {
                this.showParent = false;
                this.$nextTick(() => {
                    this.$refs.resource.onChangeBlock(option);
                });
            }
        }
    }
};
</script>
