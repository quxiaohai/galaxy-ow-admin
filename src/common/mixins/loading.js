/***********
 * 加载Loading
 */
export default {
    data() {
        return {
            loading: false
        };
    },
    methods: {
        setLoading(bool) {
            this.loading = bool;
        }
    }
};