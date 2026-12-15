<template>
    <a-drawer title="图片设置" placement="right" width="800" :visible="visible" @close="handleClose">
        <form-box class="_drawer">
            <div class="_cols1">
                <a-form-model-item label="设置宽度">
                    <a-input style="width: 120px" v-model.number="form.width" placeholder="请输入"></a-input>
                    <a-select style="width: 60px" v-model="form.unit">
                        <a-select-option value="%">%</a-select-option>
                        <a-select-option value="px">px</a-select-option>
                    </a-select>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="是否换行">
                    <a-radio-group :disabled="form.center === 1" v-model="form.lineBreak">
                        <a-radio :value="1">是</a-radio>
                        <a-radio :value="0">否</a-radio>
                    </a-radio-group>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="是否居中">
                    <a-radio-group v-model="form.center">
                        <a-radio :value="1">是</a-radio>
                        <a-radio :value="0">否</a-radio>
                    </a-radio-group>
                </a-form-model-item>
            </div>
            <div class="_cols1">
                <a-form-model-item label="设置跳转网址">
                    <a-input allow-clear v-model="form.link" :max-length="120" placeholder="请输入网址"></a-input>
                </a-form-model-item>
            </div>
            <div class="btn-group flex-left">
                <a-button type="primary" @click="handleSubmit">设置</a-button>
                <a-button class="_reset" @click="handleClose">取消</a-button>
            </div>
        </form-box>
    </a-drawer>
</template>

<script>
import formMixin from 'common/mixins/form';
import query from 'lib/json/query';

export default {
    name: 'model-image',
    components: {},
    mixins: [formMixin],
    data() {
        return {
            visible: false,
            gridList: [],
            form: {}
        };
    },
    watch: {
        'form.center'(v) {
            if (v === 1) {
                // 居中必换行
                this.form.lineBreak = 1;
            }
        }
    },
    mounted() {},
    methods: {
        showDrawer(node) {
            this.visible = true;
            this._node = node;
            this.gridList = [];
            const sty = node.getAttribute('style').replace(/%/g, '%25');
            const obj = query.parse(sty, ';', ':');

            this.form = {
                width: obj.width ? parseFloat(obj.width) : '',
                unit: obj.width?.includes('%') ? '%' : 'px',
                lineBreak: obj.display?.trim() === 'block' ? 1 : 0,
                center: obj.margin?.includes('auto') ? 1 : 0,
                link: ''
            };

            if (this.form.center === 1) {
                this.form.lineBreak = 1;
            }

            const parent = node.parentNode;
            if (parent?.tagName.toLocaleLowerCase() === 'a') {
                this.form.link = parent.href;
            }
        },
        handleClose() {
            this.visible = false;
        },
        /**********
         * 提交表单
         */
        async handleSubmit() {
            // 设置宽度
            let arr =
                this._node
                    .getAttribute('style')
                    ?.split(';')
                    ?.filter((r) => !!r && r.indexOf('width') === -1 && r.indexOf('height') === -1) || [];
            if (!isNaN(this.form.width) && this.form.width > 0) {
                arr.push(`width: ${this.form.width + this.form.unit}`);
            }

            // 设置居中
            arr = arr.filter((r) => !!r && r.indexOf('margin') === -1 && r.indexOf('display') === -1);
            if (this.form.center === 1) {
                arr.push('margin: 0 auto', 'display: block');
            }

            // 设置换行
            arr = arr.filter((r) => !!r && r.indexOf('display') === -1);
            if (this.form.lineBreak === 1) {
                arr.push('display: block');
            }

            this._node.setAttribute('style', arr.join(';'));

            const setImageLink = (url, isUrl) => {
                const node = this._node;
                const parent = node.parentNode;
                if (parent?.tagName.toLocaleLowerCase() === 'a') {
                    if (url) {
                        parent.href = url;
                        parent.setAttribute('data-mce-href', url);
                    } else {
                        parent.parentNode?.replaceChild(node, parent);
                    }
                } else if (url) {
                    const a = document.createElement('a');
                    a.href = url;
                    a.innerHTML = node.outerHTML;
                    node.parentNode.replaceChild(a, node);
                }
            };
            setImageLink(this.form.link, true);

            this.$emit('change');

            this.handleClose();
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.btn-group {
    padding-left: 100px;
}
</style>
