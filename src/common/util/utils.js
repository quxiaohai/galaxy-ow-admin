import { isString } from 'lib/util/dataType';

// 拼接地址
export function getAddressString(address) {
    const list = [address.stateName, address.cityName, address.regionsName, address.detailAddr];
    return list.join(', ');
}

/// 获取json
export function getJSON(value, def) {
    if (!value) return def;
    try {
        return JSON.parse(value);
    } catch (e) {
        return def;
    }
}

/// 获取产品规格显示信息
export const getProductSpec = function(spec) {
    try {
        if (isString(spec)) {
            // {"尺寸":"大群","颜色":"红","test":"12"}
            // 尺寸-大群,颜色-红,test-12
            const fullString = spec
                .replace(/({")/g, '')
                .replace(/("})/g, '')
                .replace(/(":")/g, '-')
                .replace(/(",")/g, ',');
            const fullArray = fullString.split(',');
            const valueArray = [];
            fullArray.forEach(item => {
                const key = item.indexOf('-');
                if (key > -1) {
                    valueArray.push(item.slice(key + 1));
                }
            });
            return valueArray.join(',');
        } else {
            return '';
        }
    } catch (e) {
        return '';
    }
};

// 截视频封面
export function cutVideoCover(file, max = 750) {
    return new Promise((resove, reject) => {
        /// 暂时屏蔽移动端的截图功能、不稳定
        let ifMobile = /Android|webOS|iPhone|iPod|BlackBerry/i.test(navigator.userAgent);
        if (!(file instanceof File) || ifMobile) {
            resove();
            return;
        }
        // 文件转化成二进制文件
        let url = URL.createObjectURL(file);
        let oVideo = window.document.createElement('video');
        oVideo.setAttribute('src', url);
        oVideo.setAttribute('controls', 'controls');
        oVideo.setAttribute('style', 'position:fixed;top:-2000px;left:0;z-index:1000;width:750px;');
        oVideo.setAttribute('muted', true);
        oVideo.setAttribute('playsinline', true);
        oVideo.currentTime = 1; // 设置当前视频为 第1s
        window.document.body.appendChild(oVideo);
        oVideo.addEventListener('canplay', cut);
        const timer = setTimeout(() => {
            cut();
        }, 6000);
        function cut() {
            try {
                clearTimeout(timer);
                let oCanvas = window.document.createElement('canvas');
                let w = oVideo.videoWidth;
                let h = oVideo.videoHeight;
                if (w > max) {
                    let radio = max / w;
                    w = max;
                    h = radio * h;
                }
                oCanvas.width = w;
                oCanvas.height = h;
                oCanvas.getContext('2d').drawImage(oVideo, 0, 0, oVideo.videoWidth, oVideo.videoHeight, 0, 0, w, h);
                oCanvas.toBlob(
                    function(blob) {
                        try {
                            let img = new File([blob], 'cover.jpg', { type: 'image/jpeg' });
                            resove(img);
                        } catch (e) {
                            reject();
                        }
                    },
                    'image/jpeg',
                    0.7
                );
                window.document.body.removeChild(oVideo);
            } catch (e) {
                reject();
            }
        }
    });
}

// url参数对象化
export function getQueryObject(url) {
    url = url == null ? window.location.href : url;
    const search = url.substring(url.lastIndexOf('?') + 1);
    const obj = {};
    const reg = /([^?&=]+)=([^?&=]*)/g;
    search.replace(reg, (rs, $1, $2) => {
        const name = decodeURIComponent($1);
        let val = decodeURIComponent($2);
        val = String(val);
        obj[name] = val;
        return rs;
    });
    return obj;
}

// 获取文件名后缀
export function getFileType(filePath) {
    const key1 = filePath?.indexOf('?');
    const path = key1 > -1 ? filePath?.slice(0, key1) : filePath;
    const startIndex = path?.lastIndexOf('.');
    if (startIndex !== -1) return path.substring(startIndex + 1, path.length).toLowerCase();
    else return '';
}
