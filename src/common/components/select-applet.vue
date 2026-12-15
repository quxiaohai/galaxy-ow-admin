<template>
    <div v-if="appletType === type">
        <slot :list="appletList" :map="appletMap"/>
    </div>
</template>

<script>
let appletList = [];
import { LIST_TO_MAP } from 'common/util/enum-map';

export default {
    name: 'select-applet',
    props: {
        appletType: {
            type: Number,
            default: 3
        },
        type: Number,
        // 是否进入后直接初始化
        init: {
            type: Boolean,
            default: true
        }
    },
    data() {
        return {
            appletList: appletList,
            appletMap: LIST_TO_MAP(appletList)
        };
    },
    mounted() {
        if (this.init) {
            this.getConfig();
        }
    },
    watch: {
        init: {
            handler(v) {
                if (v) {
                    this.getConfig();
                }
            },
            immediate: true
        }
    },
    methods: {
        getConfig() {
            if (appletList.length === 0) {
                this.loadAppletConfig();
            }
        },
        // 加载小程序配置
        async loadAppletConfig() {
            if (appletList.length > 0) {
                return false;
            }
            appletList = [{}];
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.systemGetConf, {
                    params: {
                        type: 36
                    }
                })
            );

            this.appletList = appletList = [{
                label: '请选择',
                value: ''
            }].concat(res.data.map(item => {
                return {
                    label: item.name,
                    value: item.value
                };
            }));

            this.appletMap = LIST_TO_MAP(appletList);
        }
    }
};
</script>

<style scoped>

</style>
