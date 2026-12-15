<template>
    <a-drawer title="选择素材" placement="right" width="960" :visible="visible" @close="close">
        <a-spin :spinning="spinning" tip="压缩中">
            <station-material-content-select ref="materialContent" :multiple="multiple" :type="type" @select="select"/>
            <div class="confirm-button flex-right">
                <a-radio-group v-model="compress">
                    <a-radio :value="1">
                        <a-tooltip placement="bottom">
                            <template slot="title">
                                <span>请谨慎选择</span>
                            </template>
                            原图
                        </a-tooltip>
                    </a-radio>
                    <a-radio :value="2">
                        <a-tooltip placement="bottom">
                            <template slot="title">
                                <span>选中后，点确认按钮，自动压缩图片</span>
                            </template>
                            压缩
                        </a-tooltip>
                    </a-radio>
                </a-radio-group>
                <a-button type="primary" @click="confirm">确认</a-button>
            </div>
        </a-spin>
    </a-drawer>
</template>

<script>
import StationMaterialContentSelect from 'views/station/material/content-select';
import { imageToWebp } from 'lib/util/image';
import base64 from 'lib/str/base64';
import clone from 'lib/json/clone';

export default {
    name: 'select-material',
    components: { StationMaterialContentSelect },
    props: {
        /// 最多选几个
        multiple: {
            type: Number,
            default: 1
        },
        /// 类型，img, both, video
        type: {
            type: String,
            default: 'both'
        }
    },
    data() {
        return {
            visible: false,
            spinning: false,
            compress: 2 // 1 原图 2 压缩
        };
    },
    methods: {
        show() {
            this.visible = true;
            this.compress = 2;
            this.$refs.materialContent?.clearCheckBox();
        },
        close() {
            this.visible = false;
        },
        confirm() {
            const selects = this.$refs.materialContent.getTableSelect();
            if (!selects.length) return this.$layer.toast('请先选择素材');
            this.select(selects);
        },
        async onCompressImage(list) {
            const fileList = clone(list);
            const fns = fileList.filter(item => item?.type === 2 && !/.webp|.gif/.test(item.name));
            if (fns.length > 0) {
                return Promise.all(fns.map(item => imageToWebp(item.resourceUrl)))
                    .then(res => {
                        fns.forEach((item, i) => {
                            const { type, data, size, base64Image } = res[i];
                            if (type === '1') {
                                item.resourceUrl = `${data?.url}?size=${base64Image.width}-${base64Image.height}&jpg_url=${base64.encode(
                                    data?.thumbnailUrl
                                )}`;
                                item.size = size;
                            }
                        });
                        return fileList;
                    });
            }

            return Promise.resolve(fileList);
        },
        async select(list) {
            if (this.compress === 2) {
                this.spinning = true;
                const fileList = await this.onCompressImage(list);
                this.spinning = false;
                this.$emit('selected', fileList);
                this.close();
            } else {
                this.$emit('selected', list);
                this.close();
            }
        }
    }
};
</script>

<style scoped lang="scss">
.confirm-button {
    position: absolute;
    top: 15px;
    right: 0;

    .ant-btn {
        margin-left: 20px;
    }
}
</style>
