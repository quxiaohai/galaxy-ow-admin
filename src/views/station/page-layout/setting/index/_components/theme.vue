<template>
    <form-box ref="formBox" class="home-theme" :form="form" :rules="rules">
        <div class="_cols2 flex-between">
            <a-form-model-item label="配置主题" prop="jsonData.theme">
                <a-select class="u-select" placeholder="请选择首页主题" v-model="form.jsonData.theme">
                    <a-select-option v-for="(item, i) in themeList" :key="i" :value="item.value">
                        {{ item.label }}
                    </a-select-option>
                </a-select>
            </a-form-model-item>
        </div>
    </form-box>
</template>

<script>
import convertData from '../convert';
import { THEME_LIST } from 'common/util/enum-map';

export default {
    name: 'home-theme',
    props: {
        defaultForm: Object,
        activeId: String,
    },
    watch: {
        defaultForm() {
            this.initData();
        },
        form: {
            deep: true,
            handler(v) {
                this.$emit('change', v);
            }
        }
    },
    data() {
        return {
            themeList: THEME_LIST,
            form: {
                jsonData: {
                    theme: 1
                }
            },
            rules: {
                jsonData: {
                    theme: [{ required: true, message: '请选择首页主题' }]
                }
            }
        };
    },
    mounted() {
        this.initData();
    },
    methods: {
        initData() {
            if (this.defaultForm) {
                this.form = convertData(this.activeId, this.defaultForm);
            }
        }
    }
};
</script>

<style lang="scss" scoped>
::v-deep ._cols1 .ant-form-item .ant-col {
    width: 100%;
}
</style>
