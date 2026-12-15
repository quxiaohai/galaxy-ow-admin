/*************
 * 图片加载
 * @param option
 * {
 *     base: 默认为空,基本路径
 *     list: []图片列表
 * }
 */
export default function(option) {
    const loader = function(src, callback) {
        const img = new Image();
        img.src = src;
        if (img.complete) {
            callback(img);
        } else {
            img.onload = () => {
                callback(img);
            };
            img.onerror = () => {
                callback(img);
            };
        }
    };

    let count = 1;

    return new Promise(resolve => {
        const proxy = new Proxy({}, {
            get(target, attr) {
                const images = target[attr];
                // 为什么需要加1,因为第一次过来,值还没有return,所以是空的
                if (images.length + 1 === count && images.filter(r => !!r).length + 1 === count) {
                    resolve(images);
                }

                return images;
            }
        });

        proxy.images = [];

        count = option.list.length;
        option.list.forEach((src, i) => {
            loader((option.base ? option.base + '/' : '') + src, img => {
                proxy.images[i] = img;
            });
        });
    });
}
