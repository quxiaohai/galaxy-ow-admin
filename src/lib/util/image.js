import Vue from 'vue';
import { getUploadPrivate } from 'common/util/upload-private';
import { isString, isNumber, isArray } from 'lib/util/dataType';
import { getQueryObject } from 'common/util/utils';

/**
 * 获取图片类型
 * @param {*} filename  XX.jpg
 * @returns
 */
export function getImgType(filename) {
    filename = filename || '';
    return filename.substring(filename.lastIndexOf('.') + 1);
}

/**
 * 获取当前图片宽度-高度
 */
export function getImageWidth(url) {
    if (isString(url)) {
        const query = getQueryObject(url);
        return query.size ? query.size.replace('-', '*') : '图片';
    } else {
        return '图片';
    }
}

/**
 * 获取图片尺寸
 */
export function getImageSize(size) {
    if (isNumber(size)) {
        return parseInt(size / 1024) + 'kb';
    } else {
        return '';
    }
}

/**
 * 判断是否是WEBP
 * @param {*} url
 * @returns
 */
export function isWebp(url) {
    if (isString(url)) {
        return /\.webp/.test(url);
    }
    return false;
}

/**
 * 获取base64
 * @param {*} img
 * @param {*} type image/webp
 * @returns
 */
export function getBase64(img, type) {
    function getBase64Image(img, width, height) {
        // width、height调用时传入具体像素值，控制大小，不传则默认图像大小
        const canvas = document.createElement('canvas');
        canvas.width = width ? width : img.width;
        canvas.height = height ? height : img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        if (type) {
            if (isArray(type)) {
                const arr = [];
                type.forEach(t => {
                    arr.push({
                        dataURL: canvas.toDataURL(t, 0.8),
                        width: canvas.width,
                        height: canvas.height
                    });
                });

                return arr;
            }

            return {
                dataURL: canvas.toDataURL(type, 0.8),
                width: canvas.width,
                height: canvas.height
            };
        }
        return canvas.toDataURL();
    }

    const suffix = (img?.indexOf('?') > -1 ? '&' : '?') + `_=${Date.now()}`;
    const image = new Image();
    image.crossOrigin = '';
    image.src = img + suffix;
    return new Promise((resolve, reject) => {
        image.onload = function() {
            try {
                resolve(getBase64Image(image)); //将base64传给done上传处理
            } catch (e) {
                reject(null);
            }
        };
        image.onerror = function(e) {
            reject(null);
        };
    });
}

/**
 * dataURL转文件
 * @param {*} dataURL
 * @param {*} filename
 * @param {*} type
 * @returns
 */
export function dataURLToFile(dataURL, filename, type) {
    // 获取到base64编码
    const base64 = dataURL.split(',')[1];
    // 将base64编码转为字符串
    const bStr = window.atob(base64);
    let n = bStr.length;
    const u8arr = new Uint8Array(n); // 创建初始化为0的，包含length个元素的无符号整型数组
    while (n--) {
        u8arr[n] = bStr.charCodeAt(n);
    }
    return new File([u8arr], filename, {
        type: type || 'image/jpeg'
    });
}

/**
 * 图片转为webp并上传
 * @param {*} resourceUrl 原图地址
 */
export async function imageToWebp(resourceUrl) {
    const vm = Vue.prototype;
    const result = await getBase64(resourceUrl, ['image/webp', 'image/jpeg']);
    const base64Image = result[0];
    if (!base64Image.dataURL) {
        return {
            type: '0',
            msg: '图片加载失败',
            data: null
        };
    }

    const file = dataURLToFile(base64Image.dataURL, 'poster.webp', 'image/webp');
    const api = vm.$api.fileUpload;
    const formData = new FormData();
    formData.append('file', file);

    const jpgObj = result[1];
    const fileJpg = dataURLToFile(jpgObj.dataURL, 'poster.jpg');
    formData.append('thumbnailImg', fileJpg);

    let [res, err] = await vm.$http.awaitTo(
        vm.$http.post(
            api,
            formData,
            {
                timeout: 10 * 60 * 1000
            },
            { wait: '正在上传...' }
        )
    );

    if (err) {
        return {
            type: '0',
            msg: '上传失败，请重试',
            data: null
        };
    }

    return {
        type: '1',
        data: res.data,
        msg: '成功',
        size: file.size,
        base64Image
    };
}

/**
 * 裁剪图片并上传
 * @param {*} resourceUrl 原图地址
 * @returns
 */
export async function clipImage(resourceUrl) {
    const vm = Vue.prototype;
    const img = await getBase64(resourceUrl);

    if (!img) {
        return {
            type: '0',
            msg: '图片加载失败',
            data: null
        };
    }

    const base64Image = await vm.$crop.show({
        src: img,
        title: '裁切图片',
        cropType: 'fill',
        size: 'relative'
    });

    if (!base64Image.dataURL) {
        return {
            type: '0',
            msg: base64Image?.action === 'hide' ? '' : '图片加载失败',
            data: null
        };
    }

    const file = dataURLToFile(base64Image.dataURL, `poster.${base64Image.suffix}`, base64Image.type);
    const api = vm.$api.imageUpload;
    const formData = new FormData();
    formData.append('file', file);

    if (base64Image.suffix === 'webp') {
        const fileJpg = dataURLToFile(base64Image.jpgDataURL, `poster.jpg`, 'image/jpeg');
        formData.append('thumbnailImg', fileJpg);
    }

    let [res, err] = await vm.$http.awaitTo(
        vm.$http.post(
            api,
            formData,
            {
                timeout: 10 * 60 * 1000,
                headers: getUploadPrivate(api.url)
            },
            { wait: '正在上传...' }
        )
    );

    if (err) {
        return {
            type: '0',
            msg: '上传失败，请重试',
            data: null
        };
    }

    return {
        type: '1',
        data: res.data,
        msg: '成功',
        size: file.size,
        base64Image
    };
}
