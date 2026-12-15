<template>
    <a-drawer title="代码设置" placement="right" width="960" :visible="visible" @close="handleClose">
        <form-box class="_drawer">
            <div class="_cols1">
                <codemirror class="code-mirror" v-model="form.code" :options="cmOptions"></codemirror>
            </div>
            <div class="btn-group flex-left">
                <a-button type="primary" @click="handleSubmit">设置</a-button>
                <a-button class="_reset" @click="handleClose">取消</a-button>
            </div>
        </form-box>
    </a-drawer>
</template>

<script>
import { codemirror } from 'vue-codemirror';
// // require styles
import 'codemirror/lib/codemirror.css';
// // language js
import 'codemirror/mode/htmlmixed/htmlmixed.js';
// // theme css
import 'codemirror/theme/base16-dark.css';
import htmlFormat from './html-format';

export default {
    name: 'model-code',
    data() {
        return {
            visible: false,
            form: {
                code: ''
            },
            cmOptions: {
                // codemirror options
                tabSize: 4,
                mode: 'text/html',
                theme: 'base16-dark',
                lineNumbers: true,
                lineWrapping: true,
                viewportMargin: Infinity,
                line: true
                // more codemirror options, 更多 codemirror 的高级配置...
            }
        };
    },
    components: {
        codemirror
    },
    methods: {
        showDrawer(editor, code) {
            this.visible = true;
            this._editor = editor;
            this.form.code = htmlFormat(code);
        },
        // 回调
        handleClose() {
            this.visible = false;
        },
        /**********
         * 提交表单
         */
        async handleSubmit() {
            this._editor.focus();
            this._editor.undoManager.transact(() => {
                this._editor.setContent(this.form.code);
            });
            this._editor.selection.setCursorLocation();
            this._editor.nodeChanged();
            this.handleClose();
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.btn-group {
    padding-top: 30px;
}

.code-mirror {
    ::v-deep {
        .CodeMirror {
            border: 1px solid $white-light;
            height: 80vh;
        }
    }
}
</style>
