<script>
import modelWrap from './model';

export default {
    name: 'model-box',
    model: {
        prop: 'show',
        event: 'change'
    },
    props: {
        show: {
            type: Boolean,
            default: false
        },
        autoHide: {
            type: Boolean,
            default: true
        },
        offset: {
            type: Object,
            default() {
                return {left: 0, top: 0};
            }
        }
    },
    render(h) {
        return h('model-wrap', {
            props: {autoHide: this.autoHide, offset: this.offset},
            ref: 'modelWrap',
            on: {
                close: () => {
                    this.$emit('change', false);
                }
            }
        }, this.$slots.default);
    },
    components: {
        modelWrap
    },
    watch: {
        show(v) {
            if (v) {
                setTimeout(() => this.$refs.modelWrap.onShow(), 0);
            } else {
                this.$refs.modelWrap.onClose('close');
            }
        }
    }
};
</script>

<style scoped>

</style>
