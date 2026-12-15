import crop from './crop';
import imageLoader from 'common/util/image-loader';

crop.install = Vue => {
    let _crops = [];
    Vue.prototype.$crop = {
        show: async (option, callback) => {
            // 需要重新计算
            if (!option.imgWidth || !option.imgHeight) {
                Vue.prototype.$layer.wait('loading...');
                const [img] = await imageLoader({ list: [option.src] });
                option.imgWidth = img.width;
                option.imgHeight = img.height;
                Vue.prototype.$layer.closeWait();
            }

            return new Promise(resolve => {
                const cropImg = Vue.prototype.$layer.popup({
                    showCenter: true,
                    animate: {
                        name: 'scale'
                    }
                });

                cropImg.loader('<crop v-bind="option" @hide="hide" @crop="cropImg"/>', {
                    components: {
                        crop
                    },
                    data() {
                        return {
                            option
                        };
                    },
                    methods: {
                        cropImg(data) {
                            const option = { action: 'crop', ...data };
                            resolve(option);
                            callback && callback(option);
                            cropImg.hide();
                        },
                        hide() {
                            resolve({ action: 'hide' });
                            callback && callback({ action: 'hide' });
                            cropImg.hide();
                        }
                    }
                });

                cropImg.show();
                _crops.push(cropImg);
            });
        },
        hide: () => {
            _crops.forEach(item => {
                item && item.hide(item.destroy);
            });
            _crops = [];
        }
    };
};

export default crop;
