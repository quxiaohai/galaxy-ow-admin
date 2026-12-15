<template>
    <form-box ref="formBox" class="home-title" :form="form" :rules="rules">
        <div class="_cols2 flex-between">
            <a-form-model-item label="标题" prop="jsonData.titleStatus">
                <a-radio-group v-model="form.jsonData.titleStatus">
                    <a-radio :value="1">启用</a-radio>
                    <a-radio :value="0">禁用</a-radio>
                </a-radio-group>
            </a-form-model-item>
            <a-form-model-item label="标题文案" prop="jsonData.title" v-if="form.jsonData.titleStatus === 1">
                <a-input v-model="form.jsonData.title" allow-clear :max-length="20"
                         placeholder="最多20个字符"></a-input>
            </a-form-model-item>
        </div>
        <div class="_cols2 flex-between">
            <a-form-model-item label="查看更多" prop="jsonData.details">
                <a-radio-group v-model="form.jsonData.details">
                    <a-radio :value="1">启用</a-radio>
                    <a-radio :value="0">禁用</a-radio>
                </a-radio-group>
            </a-form-model-item>
            <a-form-model-item label="按钮文案" prop="jsonData.buttonTitle" v-if="form.jsonData.details === 1">
                <a-input v-model="form.jsonData.buttonTitle" allow-clear :max-length="20"
                         placeholder="最多20个字符"></a-input>
            </a-form-model-item>
        </div>
        <land-page v-model="form" v-if="form.jsonData.details === 1"/>
    </form-box>
</template>

<script>
import LandPage from "./page.vue";
import { home_valid } from '../valid';
import convertData from "../convert";

export default {
    name: 'home-title',
    components: {LandPage},
    props: {
        defaultForm: Object,
        activeId: String
    },
    watch: {
        defaultForm() {
            this.initData();
        },
        form: {
            deep: true,
            handler(v) {
                this.$emit('change', v)
            }
        }
    },
    data() {
        return {
            form: {
                jsonData:{
                    titleStatus: 0,
                    title: '',
                    details: 0,
                    buttonTitle:''
                }
            },
            rules: {
                ...home_valid,
                jsonData: {
                    titleStatus: [{required: true, message: '请选择标题'}],
                    title: [{required: true, message: '请输入标题文案'}],
                    details: [{required: true, message: '请选择查看更多'}],
                    buttonTitle: [{required: true, message: '请输入按钮标题文案'}]
                }
            }
        }
    },
    mounted() {
        this.initData();
    },
    methods:{
        initData() {
            if (this.defaultForm) {
                this.form = convertData(this.activeId, this.defaultForm);
            }
        }
    }
}
</script>

<style lang="scss" scoped>
::v-deep ._cols1 .ant-form-item .ant-col {
    width: 100%;
}
</style>
