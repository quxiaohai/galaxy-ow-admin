<template>
    <a-modal title="推广" class="share" :width="700" :visible="visible" @ok="visible = false" @cancel="visible = false">
        <div class="modal-box">
            <div class="content">
                <div v-if="testEnv" class="content-item red">当前路径、小程序码为体验环境</div>
                <template v-if="appletPath">
                    <div class="content-item">微信小程序路径</div>
                    <div class="content-item">
                        <div class="link">
                            <a-input class="input-box" :value="appletPath" disabled />
                            <a-button type="primary" @click="handleCopyText(appletPath)"> 复制 </a-button>
                        </div>
                    </div>
                </template>
                <template v-if="h5Path">
                    <div class="content-item">H5路径</div>
                    <div class="content-item">
                        <div class="link">
                            <a-input class="input-box" :value="h5Path" disabled />
                            <a-button type="primary" @click="handleCopyText(h5Path)"> 复制 </a-button>
                        </div>
                    </div>
                </template>
                <template v-if="zcPath">
                    <div class="content-item">智齿路径</div>
                    <div class="content-item">
                        <div class="link">
                            <a-input class="input-box" :value="zcPath" disabled />
                            <a-button type="primary" @click="handleCopyText(zcPath)"> 复制 </a-button>
                        </div>
                    </div>
                </template>
                <template v-if="appletPath">
                    <div class="content-item">
                        微信小程序码
                        <span class="_link" @click="downQrcode">下载</span>
                    </div>
                    <div v-if="!testEnv" class="qr-code">
                        <img class="img" :src="qrCodeUrl" alt="" />
                    </div>
                    <div v-else :id="elemId" />
                </template>
            </div>
        </div>
    </a-modal>
</template>
<script>
import copyText from 'lib/util/copyText';
import { APPLET_ID_MAP } from 'common/util/enum-map';
import QRCode from 'lib/util/qrcode';
import fileSaver from 'lib/util/file-saver';

let _uid = 0;

export default {
    name: 'modal-promote',
    data() {
        return {
            visible: false,
            current: [1],
            appletPath: '', // applet路径
            h5Path: '', // h5路径
            zcPath: '', // 智齿路径
            qrCodeUrl: '',
            elemId: 'qrcode',
            testEnv: ['test', 'development'].indexOf(process.env.NODE_ENV) > -1
        };
    },
    created() {
        this.elemId = 'qrcode-' + _uid++;
    },
    methods: {
        /**
         * 推广组件显示方法
         * @param { appletPath, h5Path, zcPath, qrCodeUrl }
         * appletPath 小程序路径
         * h5Path h5路径
         * zcPath 智齿路径
         * qrCodeUrl 二维码图片
         */
        async show({ appletPath, h5Path, zcPath, qrCodeUrl }) {
            if (appletPath) {
                this.appletPath = appletPath;
                if (!this.testEnv) {
                    if (qrCodeUrl) {
                        this.qrCodeUrl = qrCodeUrl;
                    } else {
                        this.qrCodeUrl = qrCodeUrl;
                        const [res, err] = await this.$http.awaitTo(
                            this.$http.wait.get(this.$api.getQrCode, {
                                params: { path: appletPath },
                                wait: '正在请求...'
                            })
                        );

                        if (err) {
                            return false;
                        }
                        this.qrCodeUrl = res.data;
                    }
                } else {
                    let _path = '';
                    if (appletPath.indexOf('?') > -1) {
                        _path = appletPath.replace('?', '.html?');
                    } else {
                        _path = appletPath + '.html';
                    }
                    this.$nextTick(() => {
                        const target = document.getElementById(this.elemId);
                        target.innerHTML = '';
                        new QRCode(target, {
                            text: `https://open.weixin.qq.com/sns/getexpappinfo?appid=${
                                APPLET_ID_MAP.wxapp
                            }&path=${window.encodeURIComponent(_path)}`,
                            width: 200,
                            height: 200,
                            colorDark: '#000000',
                            colorLight: '#ffffff',
                            correctLevel: QRCode.CorrectLevel.H
                        });
                    });
                }
            }
            this.visible = true;
            this.h5Path = h5Path ? process.env.ACTIVITY_URL + h5Path : '';
            this.zcPath = zcPath ? process.env.ACTIVITY_URL + zcPath : '';
        },
        // 复制
        handleCopyText(text) {
            copyText(text);
            this.$layer.success('复制成功');
        },
        // 下载二维码
        downQrcode() {
            if (!this.testEnv) {
                fileSaver.saveAs(this.qrCodeUrl, '小程序码.png');
            } else {
                const target = document.getElementById(this.elemId);
                const img = target.querySelector('img');
                fileSaver.saveAs(img.src, '小程序码.png');
            }
        }
    }
};
</script>
<style lang="scss" scoped>
@import 'common/style/static.scss';

.modal-box {
    min-height: 400px;
    max-height: 540px;
    overflow-y: scroll;
    display: flex;
    flex-direction: row;

    .menu {
        width: 150px;
    }

    .content {
        width: 100%;
        margin-left: 20px;

        .content-item {
            margin-bottom: 15px;

            &.red {
                color: red;
            }

            .link {
                display: flex;
                flex-direction: row;
            }
        }

        .input-box {
            width: 400px;
            margin-right: 10px;
        }

        .qr-code,
        .img {
            width: 200px;
            height: 200px;
        }
    }
}
</style>
