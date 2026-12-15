<template>
    <a-spin :spinning="spinning" :tip="uploadTips">
        <div class="upload-box flex-left">
            <ul class="items flex-left">
                <li
                    class="item flex-center"
                    :class="{ 'small-item': isSmall }"
                    v-for="(item, i) in fileList"
                    :key="item.uid"
                >
                    <template v-if="item.status === 'done'">
                        <media-show class="media" :url="item.url" :list="mediaList" :ref="`preview-${item.uid}`" />
                        <div class="overlay flex-center">
                            <template v-if="i > 0 && move">
                                <a-tooltip placement="bottom">
                                    <template slot="title">
                                        <span>左移文件</span>
                                    </template>
                                    <a-icon @click="handlePrev(i)" type="arrow-left" />
                                </a-tooltip>
                            </template>
                            <a-tooltip placement="bottom">
                                <template slot="title">
                                    <span>预览文件</span>
                                </template>
                                <a-icon v-if="item.type !== 'other'" type="eye" @click="handlePreview(item)" />
                            </a-tooltip>
                            <a-tooltip placement="bottom">
                                <template slot="title">
                                    <span>删除文件</span>
                                </template>
                                <a-icon
                                    class="fixed"
                                    type="close-circle"
                                    @click="handleRemoveFile(item)"
                                    title="删除文件"
                                />
                            </a-tooltip>
                            <!--                            <template v-if="item.compress">-->
                            <!--                                <a-tooltip placement="bottom">-->
                            <!--                                    <template slot="title">-->
                            <!--                                        <span>压缩图片</span>-->
                            <!--                                    </template>-->
                            <!--                                    <a-icon @click="imageCompress(item)" type="file-zip"/>-->
                            <!--                                </a-tooltip>-->
                            <!--                            </template>-->
                            <template v-if="i < fileList.length - 1 && move">
                                <a-tooltip placement="bottom">
                                    <template slot="title">
                                        <span>右移文件</span>
                                    </template>
                                    <a-icon @click="handleNext(i)" type="arrow-right" />
                                </a-tooltip>
                            </template>
                            <div class="file-size" v-if="item.size">
                                {{ getSize(item.size) }}
                            </div>
                            <a-upload
                                v-if="mode === 'upload' && option.poster && item.type === 'video'"
                                name="file"
                                accept="image/*"
                                :data="item"
                                :disabled="disabled"
                                :custom-request="handleSetPoster"
                                :show-upload-list="false"
                            >
                                <div class="poster-btn">设置封面</div>
                            </a-upload>
                        </div>
                    </template>
                    <div v-else>上传中...</div>
                </li>
                <li class="upload-item" :class="{ 'small-upload': isSmall }">
                    <a-upload
                        :class="{ 'small-upload': isSmall }"
                        list-type="picture-card"
                        name="file"
                        :disabled="disabled"
                        :multiple="getMax > 0"
                        :file-list="fileList"
                        :accept="option.accept || 'image/*,video/*'"
                        :show-upload-list="false"
                        :custom-request="fileUploadRequest"
                        @change="handleChange"
                    >
                        <template v-if="(getMax > 0 && getMax !== fileList.length) || getMax === 0">
                            <a-icon type="plus"></a-icon>
                            <div class="ant-upload-text" v-if="!isSmall">
                                {{ fileList.length > getMax ? '重新' : '' }}上传
                            </div>
                            <slot name="text" :file="{ num: fileList.length }" />
                        </template>
                    </a-upload>
                </li>
            </ul>
        </div>
    </a-spin>
</template>

<script>
import { isArray, isNumber, isString } from 'lib/util/dataType';
import base64 from 'lib/str/base64';
import { cutVideoCover } from 'common/util/utils';
import mediaFileType from 'common/util/media-file-type';
import mediaFileSuffix from 'common/util/media-file-suffix';
import mediaShow from 'common/components/media-show';
import { getRandom } from 'lib/util/digit';
import { imageToWebp } from 'lib/util/image';
import queryUtil from 'lib/json/query';

export default {
    name: 'image-upload',
    components: { mediaShow },
    props: {
        isSmall: {
            type: Boolean,
            default: false
        },
        option: {
            type: Object,
            default() {
                // imgSize:最大多少M
                // videoSize:最大多少M
                // poster: false,// 是否设置封面
                // max:最大多少张
                // width:最小宽度
                // height:最小高度
                // crop: {width: 300, height: 300} 是否裁切
                return {};
            }
        },
        src: [String, Array],
        // 上传类型
        type: {
            type: String, // img, both, video
            default: 'img'
        },
        move: {
            type: Boolean,
            default: false
        },
        /// 是否获取压缩图片的地址
        thumbnail: {
            type: Boolean,
            default: false
        },
        disabled: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            mode: 'upload',
            uploadTips: '上传中',
            fileList: [],
            fileMQ: [], // 文件队列
            spinning: false,
            limitCount: 0,
            // 缓存已经上传了的图片信息
            cacheData: {}
        };
    },
    computed: {
        getMax() {
            if (this.option.max > 0) {
                return this.option.max;
            }
            return 0;
        },
        mediaList() {
            return this.fileList.map((item) => item.url);
        }
    },
    watch: {
        src() {
            this.initFile();
        }
    },
    mounted() {
        this.initFile();
    },
    methods: {
        // 获取当前大小
        getSize(size) {
            if (isNumber(size)) {
                return parseInt(size / 1024) + 'kb';
            } else {
                return '';
            }
        },
        // 获取base64
        getCompressBase64(url, type) {
            function getBase64Image(img, width, height) {
                //width、height调用时传入具体像素值，控制大小 ,不传则默认图像大小
                const canvas = document.createElement('canvas');
                canvas.width = width ? width : img.width;
                canvas.height = height ? height : img.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                if (type) {
                    return {
                        dataURL: canvas.toDataURL(type, 0.8),
                        width: canvas.width,
                        height: canvas.height
                    };
                }
                return canvas.toDataURL(`image/${mediaFileSuffix(url)}`, 1);
            }

            const suix = (url?.indexOf('?') > -1 ? '&' : '?') + `_=${Date.now()}`;
            const image = new Image();
            image.crossOrigin = '';
            image.src = url + suix;
            return new Promise((resolve, reject) => {
                image.onload = function () {
                    try {
                        resolve(getBase64Image(image)); //将base64传给done上传处理
                    } catch (e) {
                        reject(null);
                    }
                };
                image.onerror = function () {
                    reject(null);
                };
            });
        },
        /// 转成WEBP
        async imageCompress(item) {
            this.spinning = true;
            this.uploadTips = '压缩中';
            const obj = await imageToWebp(item.url);

            const { type, data, size, base64Image } = await imageToWebp(item.url);
            if (type === '0') {
                return this.$layer.toast(obj.msg);
            }

            this.spinning = false;

            let imgUrl = `${data?.url}?size=${base64Image.width}-${base64Image.height}&jpg_url=${encodeURIComponent(
                data?.thumbnailUrl
            )}`;

            this.$layer.toast('压缩成功');
            Object.assign(item, {
                name: item.name.replace(/\.(png|jpg|jpeg)/, '.webp'),
                size: size,
                compress: false,
                uri: imgUrl,
                url: imgUrl
            });

            this.uploadFinished();
        },
        // 回调
        handleMaterialSelect(opt) {
            const list = [];
            opt.forEach((item, i) => {
                if (item.type === 1 && this.option.videoSize) {
                    if (item.size / 1024 > this.option.videoSize * 1024) {
                        return this.$layer.warning(`视频 "${item.name}" 大小超过${this.option.videoSize}M~`, 4);
                    }
                } else if (item.type === 2 && this.option.imgSize) {
                    if (item.size / 1024 > this.option.imgSize * 1024) {
                        return this.$layer.warning(`图片 "${item.name}" 大小超过${this.option.imgSize}M~`, 4);
                    }
                }

                list.push({
                    uid: i + getRandom(10),
                    name: item.name,
                    status: 'done',
                    size: item.size,
                    compress:
                        item.type === 2 &&
                        !/.webp|.gif/.test(item.resourceUrl) &&
                        !item.resourceUrl?.includes('jpg_url='),
                    type: item.type === 1 ? 'video' : 'image',
                    uri: item.resourceUrl,
                    url: item.resourceUrl
                });
            });
            if (this.getMax <= 1) {
                this.fileList = list.slice(0, 1);
            } else {
                // 支持多张
                this.fileList = this.fileList.concat(list).slice(0, this.getMax);
            }
            this.uploadFinished();
        },
        handleSelectFile() {
            if (this.disabled) {
                return false;
            }
            this.$emit('material');
        },
        // 设置封面
        async handleSetPoster({ data, file }) {
            const fileType = mediaFileType(file.name);

            if (fileType !== 'image') {
                return this.$layer.warning('请上传图片!');
            }

            const [img, error] = await this.getBase64(file);

            if (error) {
                this.clearFile(file);
                return this.$layer.warning('该图片无法识别!');
            }

            const w = this.option.width || 0;
            const h = this.option.height || 0;

            if (img.width < w || img.height < h) {
                return this.$layer.warning(`请上传尺寸${w}*${h}以上尺寸的图片!`);
            }

            const obj = await this.$crop.show({
                src: img.src,
                imgWidth: img.width,
                imgHeight: img.height,
                ...Object.assign(
                    {
                        width: 300,
                        height: 300
                    },
                    this.option.crop || {}
                )
            });

            if (obj.action === 'hide') {
                return this.$layer.warning(`此图片上传已取消!`);
            }

            this.spinning = true;
            this.uploadTips = '上传中';
            const formData = new FormData();

            formData.append('file', this.dataURLToFile(obj.dataURL, `poster.${obj.suffix}`, obj.type));

            let [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.fileUpload, formData, {
                    alert: false,
                    timeout: 2000000
                })
            );

            this.spinning = false;

            if (err) {
                return this.$layer.fail('上传失败，请重试');
            }

            const info = this.fileList.find((r) => r.uid === data.uid);
            const thumbnailUrl = base64.encode(res.data.fileUrl);
            let url = '';
            if (info.url.includes('thumbnailUrl')) {
                url = info.url.split('thumbnailUrl')[0] + 'thumbnailUrl=' + thumbnailUrl;
            } else {
                url = info.url + (info.url.includes('?') ? '&' : '?') + 'thumbnailUrl=' + thumbnailUrl;
            }

            if (this.cacheData[info.url]) {
                this.cacheData[url] = {
                    ...this.cacheData[info.url],
                    ...{
                        thumbnailUrl: res.data.fileUrl,
                        url: url
                    }
                };
            }

            info.url = url;
            info.uri = url;

            this.uploadFinished();
        },
        // 初始化文件
        initFile() {
            const map = {};
            this.fileList.forEach((item) => {
                map[item.url] = item;
            });
            this.fileList = this.fileList.filter((item) => item.status !== 'done');
            if (isArray(this.src)) {
                this.src.forEach((item, i) => {
                    if (map[item]) {
                        this.fileList.push(map[item]);
                    } else {
                        const fileType = mediaFileType(item);
                        this.fileList.push({
                            uid: Math.random() * 10000,
                            name: `image${i}.png`,
                            status: 'done',
                            size: queryUtil.url(item.url).byte || 0,
                            compress: fileType === 'image' && !/.webp|.gif/.test(item),
                            type: fileType,
                            uri: item,
                            url: item
                        });
                    }
                });
            } else if (isString(this.src) && this.src !== '') {
                if (map[this.src]) {
                    this.fileList.push(map[this.src]);
                } else {
                    const fileType = mediaFileType(this.src);
                    this.fileList.push({
                        uid: Math.random() * 10000,
                        name: 'image.png',
                        status: 'done',
                        size: queryUtil.url(this.url).byte || 0,
                        compress: fileType === 'image' && !/.webp|.gif/.test(this.src),
                        type: fileType,
                        uri: this.src,
                        url: this.src
                    });
                }
            }

            // this.fileList.forEach(async item => {
            // 通过<img />加载的图片，浏览器默认情况下会将其缓存起来。当从 JS 的代码中创建的 'img' 再去访问同一个图片时，浏览器就不会再发起新的请求，而是直接访问缓存的图片。
            // 但是由于 JS 中的'img'设置了 crossorigin，也就意味着它将要以 CORS 的方式请求，但缓存中的图片显然不是的，所以浏览器直接就拒绝了。连网络请求都没有发起
            // 所以获取尺寸时额外增加参数以确保不会应用到缓存
            // const base64 = await this.getCompressBase64(item.url);
            // item.size = this.getBase64ImageSize(base64) * 0.85;
            // const url = queryUtil.url(item.url, { source: 'size' });
            // if (!item.size) {
            //     fetch(url).then(function (res) {
            //         return res.blob();
            //     }).then(function (data) {
            //         item.size = data.size;
            //     }).catch(async () => {
            //         const base64 = await this.getCompressBase64(item.url);
            //         item.size = this.getBase64ImageSize(base64) * 0.85;
            //     })
            // }
            // });
        },
        // 获取图片大小
        getBase64ImageSize(base64) {
            if (base64) {
                base64 = base64.split(',')[1].split('=')[0];
                const strLength = base64.length;
                const fileLength = strLength - (strLength / 8) * 2;
                return Math.floor(fileLength);
            }
            return 0;
        },
        // 图片预览
        async handlePreview(file) {
            this.$refs[`preview-${file.uid}`][0]?.handleMediaPreview();
        },
        // 删除文件
        handleRemoveFile(obj) {
            this.fileList = this.fileList.filter((f) => obj.uid !== f.uid);
            this.$emit('upload', {
                fileList: this.fileList.filter((f) => f.status === 'done'),
                type: 'clear'
            });
            return true;
        },
        // 监听文件
        handleChange({ fileList }) {
            this.fileList = fileList;
        },
        // 获取base64
        getBase64(file) {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => {
                    const img = new Image();
                    img.src = reader.result;
                    img.onload = () => resolve([img, null]);
                    img.onerror = (err) => resolve([null, err]);
                };
                reader.onerror = (error) => resolve([null, error]);
            });
        },
        // 上传结束
        uploadFinished() {
            if (this.limitCount === 0) {
                this.spinning = false;
                this.$emit('upload', {
                    fileList: this.fileList.filter((f) => f.status === 'done'),
                    type: 'done'
                });
            }
        },
        // 文件上传
        async startUpload(file, option) {
            this.spinning = true;
            this.uploadTips = '上传中';
            const fileType = option.type;
            const formData = new FormData();

            if (this.option.crop && fileType === 'image') {
                const obj = option.dataCROP;
                formData.append('file', this.dataURLToFile(obj.dataURL, `crop.${obj.suffix}`, obj.type));
            } else {
                formData.append('file', file);
            }

            // if (this.thumbnail && !this.option.crop && fileType === 'image') {
            //     formData.append('thumbnailImg', this.dataURLToFile(option.dataURL, 'thumbnail.jpg'));
            // }

            if ((this.thumbnail || this.option.poster) && fileType === 'video') {
                const videoCover = await cutVideoCover(file);
                if (videoCover) {
                    formData.append('cover', videoCover);
                } else {
                    this.$layer.fail('视频截图未成功！');
                }
            }

            let [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.fileUpload, formData, {
                    alert: false,
                    timeout: 2000000
                })
            );

            this.limitCount--;

            if (err) {
                this.clearFile(file);
                this.$layer.fail('上传失败，请重试');
                this.uploadFinished();
                return;
            }

            /// 若获取到了图片大小，则设置图片大小后缀
            let suffix = '';
            if (fileType === 'image') {
                suffix = `?size=${option.width}-${option.height}&byte=${res.data.file_size}`;
                // if (this.thumbnail && res.data.thumbnailUrl) {
                //     suffix = suffix + '&thumbnailUrl=' + base64.encode(res.data.thumbnailUrl);
                // }
            }
            if (fileType === 'video') {
                if ((this.thumbnail || this.option.poster) && res.data.cover) {
                    suffix = suffix + '?thumbnailUrl=' + base64.encode(res.data.cover.fileUrl);
                }
            }
            const url = res.data.fileUrl + suffix;

            this.cacheData[url] = {
                size: res.data.file_size || file.size,
                width: option.width,
                height: option.height,
                name: file.name,
                thumbnailUrl: res.data.cover?.fileUrl || null,
                type: fileType
            };

            if (this.getMax === 0) {
                this.fileList = [
                    {
                        uid: file.uid,
                        name: `image.png`,
                        status: 'done',
                        type: fileType,
                        size: file.size,
                        compress: fileType === 'image' && !/.webp|.gif/.test(url),
                        uri: url,
                        url: url
                    }
                ];
                return this.uploadFinished();
            }

            this.fileList.forEach((item, i) => {
                if (item.uid === file.uid) {
                    this.fileList[i] = {
                        uid: file.uid,
                        name: `image${i}.png`,
                        status: 'done',
                        type: fileType,
                        size: file.size,
                        compress: fileType === 'image' && !/.webp|.gif/.test(url),
                        uri: url,
                        url: url
                    };
                }
            });

            this.fileList = [...this.fileList];
            this.uploadFinished();
        },
        // 清除文件
        clearFile(file) {
            if (file === undefined) {
                this.fileList = [];
                return false;
            }
            setTimeout(() => {
                this.fileList = this.fileList.filter((f) => f.uid !== file.uid);
                this.$emit('upload', {
                    fileList: this.fileList.filter((f) => f.status === 'done'),
                    type: 'fail'
                });
            }, 100);
        },
        // dataURL转文件
        dataURLToFile(dataURL, filename, type) {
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
        },
        // 文件队列
        async fileUploadRequest({ file }) {
            const fileType = mediaFileType(file.name);

            if (this.type === 'img' && fileType !== 'image') {
                this.clearFile(file);
                return this.$layer.warning('请上传图片!');
            } else if (this.type === 'video' && fileType !== 'video') {
                this.clearFile(file);
                return this.$layer.warning('请上传视频!');
            } else if (this.type === 'both') {
                if (fileType === 'other' && !this.option.accept) {
                    this.clearFile(file);
                    return this.$layer.warning('请上传支持的图片或视频!');
                }
            }

            if (fileType === 'image' && this.option.imgSize) {
                const size = file.size / 1024 / 1024;

                if (size > this.option.imgSize) {
                    this.clearFile(file);
                    return this.$layer.warning(`图片大小不能大于${this.option.imgSize}M~`);
                }
            }

            if (fileType === 'video' && this.option.videoSize) {
                const size = file.size / 1024 / 1024;

                if (size > this.option.videoSize) {
                    this.clearFile(file);
                    return this.$layer.warning(`视频大小不能大于${this.option.videoSize}M~`);
                }
            }

            if (fileType === 'other' && this.option.otherSize) {
                const size = file.size / 1024 / 1024;

                if (size > this.option.otherSize) {
                    this.clearFile(file);
                    return this.$layer.warning(`文件大小不能大于${this.option.otherSize}M~`);
                }
            }

            const fileOption = {
                width: 0,
                height: 0,
                type: fileType
            };

            if (fileType === 'image') {
                const [img, err] = await this.getBase64(file);

                if (err) {
                    this.clearFile(file);
                    return this.$layer.warning('该图片无法识别!');
                }

                const w = this.option.width || 0;
                const h = this.option.height || 0;

                if (img.width < w || img.height < h) {
                    this.clearFile(file);
                    return this.$layer.warning(`请上传尺寸${w}*${h}以上尺寸的图片!`);
                }

                fileOption.width = img.width;
                fileOption.height = img.height;

                if (this.option.crop) {
                    const obj = await this.$crop.show({
                        src: img.src,
                        imgWidth: img.width,
                        imgHeight: img.height,
                        ...Object.assign(
                            {
                                width: 300,
                                height: 300
                            },
                            this.option.crop || {}
                        )
                    });

                    if (obj.action === 'hide') {
                        this.clearFile(file);
                        return this.$layer.warning(`此图片上传已取消!`);
                    }

                    fileOption.dataCROP = obj;
                } else if (this.thumbnail) {
                    // const obj = await this.$crop.show({
                    //     src: img.src,
                    //     imgWidth: img.width,
                    //     imgHeight: img.height,
                    //     width: 375,
                    //     height: 420
                    // });
                    //
                    // if (obj.action === 'hide') {
                    //     this.clearFile(file);
                    //     return this.$layer.warning(`此图片上传已取消!`);
                    // }
                    //
                    // fileOption.dataURL = obj.dataURL;
                }
            }

            // 上传限制多少张
            const count = this.getMax - this.fileList.filter((f) => f.status === 'done').length;
            if (this.getMax > 0 && this.limitCount === count) {
                console.log(`超出${this.getMax}个限制，文件名称：${file.name}`);
                return this.clearFile(file);
            }

            this.limitCount++;
            this.startUpload(file, fileOption);
        },
        // 前移
        handlePrev(i) {
            const temp = this.fileList[i - 1];
            this.fileList[i - 1] = this.fileList[i];
            this.fileList[i] = temp;
            this.fileList = [...this.fileList];
            this.$emit('upload', {
                fileList: this.fileList.filter((f) => f.status === 'done'),
                type: 'done'
            });
        },
        // 后移
        handleNext(i) {
            const temp = this.fileList[i + 1];
            this.fileList[i + 1] = this.fileList[i];
            this.fileList[i] = temp;
            this.fileList = [...this.fileList];
            this.$emit('upload', {
                fileList: this.fileList.filter((f) => f.status === 'done'),
                type: 'done'
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.upload-box {
    .items {
        flex-wrap: wrap;
        flex: 1;
    }

    .item {
        width: 104px;
        height: 104px;
        margin: 0 8px 8px 0;
        border: 1px solid #d9d9d9;
        border-radius: 4px;
        cursor: pointer;
        box-sizing: border-box;
        position: relative;
        overflow: hidden;

        &:hover {
            .overlay {
                opacity: 1;
            }
        }

        &.small-item {
            width: 50px;
            height: 50px;
            margin-right: 8px;
            margin-bottom: 0;
        }
    }

    .upload-item {
        height: 110px;

        .upload-btn {
            flex-direction: column;
            background-color: #fafafa;
            border: 1px dashed #d9d9d9;
            border-radius: 4px;
            cursor: pointer;
            width: 104px;
            height: 104px;
            transition: border-color 0.3s ease;

            &.disabled {
                cursor: not-allowed;
                opacity: 0.5;

                &:hover {
                    border: 1px dashed #d9d9d9;
                }
            }

            .upload-text {
                line-height: 22px;
            }

            &:hover {
                border: 1px dotted $blue;
            }
        }

        ::v-deep .upload-num {
            font-size: 12px;
            color: $gray-light;
            line-height: 14px;
            transform: translateY(10px);
        }
    }

    .overlay {
        width: 100%;
        height: 100%;
        position: absolute;
        left: 0;
        top: 0;
        z-index: 1;
        background-color: rgba($c0, 0.5);
        opacity: 0;
        transition: all 0.3s;

        .fixed {
            position: absolute;
            right: 0;
            top: 4px;
        }

        .anticon,
        .poster-btn {
            font-size: $fs16;
            color: rgba($c1, 0.85);
            margin: 0 4px;
            transition: all 0.3s;

            &:hover {
                color: $c1;
            }
        }

        .poster-btn,
        .file-size {
            line-height: 22px;
            font-size: $fs12;
            cursor: pointer;
            margin: 0;
            text-align: center;
            position: absolute;
            left: 0;
            bottom: 0;
            width: 100%;
        }

        .file-size {
            color: $c1;
            bottom: auto;
            left: 4px;
            top: 2px;
            width: auto;
            text-align: left;
        }
    }

    .media {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
}

.small-upload ::v-deep .ant-upload.ant-upload-select-picture-card {
    width: 50px;
    height: 50px;
}

.small-upload.upload-item {
    height: 50px;

    .upload-btn {
        width: 50px;
        height: 50px;
        margin-right: 8px;
    }
}

.small-upload ::v-deep .ant-upload-list-picture-card-container,
.small-upload ::v-deep .ant-upload-list-picture-card .ant-upload-list-item {
    width: 50px;
    height: 50px;
}
</style>
