<template>
    <card-panel v-if="showParent" />
    <card-block file-type="both" v-else ref="resource" />
</template>

<script>
import cardPanel from './_components/card-panel';
import cardBlock from './_components/card-block';
import { bind, unbind } from 'lib/comp/bus';

export default {
    name: 'template-20',
    data() {
        return {
            showParent: false
        };
    },
    components: {
        cardPanel,
        cardBlock
    },
    mounted() {
        bind('CHANGE.MENU.20', this.handleChangeBlock);
        this.handleChangeBlock({
            id: this.$store.state.pageConfig.selected,
            blockId: this.$store.state.pageConfig.blockSelected
        });
    },
    beforeDestroy() {
        unbind('CHANGE.MENU.20', this.handleChangeBlock);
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
