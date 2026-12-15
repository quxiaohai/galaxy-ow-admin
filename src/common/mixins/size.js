export default {
    data() {
        return {
            screenHeight: window.innerHeight,
            screenWidth: window.innerWidth
        };
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.resize);
    },
    mounted() {
        window.addEventListener('resize', this.resize);
    },
    methods: {
        // 计算表格高度
        resize() {
            this.$store.commit('resize', {
                width: window.innerWidth,
                height: window.innerHeight
            });
        }
    }
};
