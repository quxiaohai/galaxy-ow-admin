<template>
    <media-panel v-if="showParent" />
    <media-block v-else ref="resource" />
</template>

<script>
import mediaPanel from './_components/media-panel';
import mediaBlock from './_components/media-block';
import { bind, unbind } from 'lib/comp/bus';

export default {
    name: 'template-15',
    data() {
        return {
            showParent: false
        };
    },
    components: {
        mediaPanel,
        mediaBlock
    },
    mounted() {
        bind('CHANGE.MENU.15', this.handleChangeBlock);
        this.handleChangeBlock({
            id: this.$store.state.pageConfig.selected,
            blockId: this.$store.state.pageConfig.blockSelected
        });
    },
    beforeDestroy() {
        unbind('CHANGE.MENU.15', this.handleChangeBlock);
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
