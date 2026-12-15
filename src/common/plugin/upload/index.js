import mainUpload from './main';
import router from 'common/router';

mainUpload.install = (Vue) => {
    let _upload = null;
    Vue.prototype.$upload = {
        open: (type = 5, suc) => {

            if (_upload) {
                if (!_upload.isUploadFinish()) {
                    Vue.prototype.$layer.toast('还有文件在上传中,请先取消');
                    return;
                }
                _upload.hide();
                _upload = null;
            }

            const vm = new Vue({
                el: document.createElement('DIV'),
                data() {
                    return {
                        type: type
                    };
                },
                router: router,
                template: '<main-upload @hide="hide" :type="type" @suc="uploadSuc" ref="upload"/>',
                components: {mainUpload},
                methods: {
                    uploadSuc() {
                        suc && suc();
                    },
                    hide() {
                        _upload = null;
                    }
                }
            });

            _upload = vm.$refs.upload;
        },
        cancel: () => {
            if (_upload) {
                if (!_upload.isUploadFinish()) {
                    return;
                }
                _upload.hide();
                _upload = null;
            }
        },
        hide: () => {
            _upload && _upload.hide();
            _upload = null;
        }
    };
};

export default mainUpload;
