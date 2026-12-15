<template>
    <div class="m-crop-image">
        <div class="crop-title">{{ title }}</div>
        <div
            class="crop-content"
            @mousedown="mouseDown"
            @mousewheel="scrollScale"
            @DOMMouseScroll="scrollScale"
            :style="{ width: screenW + 'px', height: screenH + 'px' }"
        >
            <img class="image" ref="image" alt="" :src="src" :style="imgStyle" />
            <div @mousedown="mouseCropDown" class="crop-box" :style="cropStyle">
                <div class="left" data-type="left"></div>
                <div class="right" data-type="right"></div>
                <div class="top" data-type="top"></div>
                <div class="bottom" data-type="bottom"></div>
                <div class="multiple flex-center">
                    <span
                        @click="handelMultiple(n)"
                        :class="{ selected: n === multiple }"
                        class="item"
                        v-for="n in 4"
                        :key="n"
                        >{{ n }}x</span
                    >
                </div>
                <div class="scale-plate">{{ cropSize.width }} * {{ cropSize.height }}</div>
            </div>
        </div>
        <div class="btn-group flex-between">
            <div>
                <div class="img-type flex-left">
                    <span class="name">图片格式：</span>
                    <span
                        @click="handleImgType(item.value)"
                        class="item"
                        v-for="item in imgTypeList"
                        :class="{ selected: imgType === item.value }"
                        :key="item.value"
                        >{{ item.label }}</span
                    >
                </div>
                <div class="compress flex-left" v-show="imgType !== 'image/png'">
                    <span class="name">质量调节：</span>
                    <span
                        @click="handleCompress(item.value)"
                        class="item"
                        v-for="item in compressList"
                        :class="{ selected: compress === item.value }"
                        :key="item.value"
                        >{{ item.label }}</span
                    >
                </div>
            </div>
            <div class="crop-size flex-left">
                <span class="name">裁切模式：</span>
                <span @click="handleChangeSize('relative')" class="item" :class="{ selected: mode === 'relative' }"
                    >相对尺寸</span
                >
                <span @click="handleChangeSize('absolute')" class="item" :class="{ selected: mode === 'absolute' }"
                    >绝对尺寸</span
                >
            </div>
            <div class="flex-right">
                <a-button @click="handleClose">取消</a-button>
                <a-button type="primary" @click="handleCropImg">确定</a-button>
            </div>
        </div>
    </div>
</template>

<script>
import { lock, isLock, unLock } from 'lib/util/lock';

export default {
    name: 'crop',
    props: {
        title: {
            type: String,
            default: '设置缩略图'
        },
        imgWidth: {
            // 可不传,不传会自动计算
            type: Number,
            default: 232
        },
        imgHeight: {
            // 可不传,不传会自动计算
            type: Number,
            default: 232
        },
        width: {
            // 裁切框宽度
            type: Number,
            default: 232
        },
        height: {
            // 裁切框高度
            type: Number,
            default: 232
        },
        cropType: {
            // 裁切类型
            type: String,
            default: 'custom' // fill 自定义，或者占满
        },
        src: {
            type: String,
            required: true
        },
        /*******
         * 尺寸,相对图片尺寸,绝对尺寸,实际大小,不受图片影响
         * relative: 默认图片实际大小，根据图片缩放，尺寸变化，受图片影响
         * absolute: 尺寸大小固定，不受图片缩放影响，裁切框实际多大，生成的图片多大
         */
        size: {
            type: String,
            default: 'absolute' // absolute|relative
        }
    },
    data() {
        return {
            screenW: window.innerWidth - 200,
            screenH: window.innerHeight - 240,
            scale: 1,
            top: 0,
            left: 0,
            crop: {
                width: this.width,
                height: this.height,
                left: 0,
                top: 0
            },
            // 默认显示倍数，当size为absolute有效，即原始图片的N倍显示
            multiple: 1,
            // 裁切模式
            mode: this.size,
            // 压缩质量
            compress: 1,
            compressList: [
                { label: '10%', value: 0.1 },
                { label: '30%', value: 0.3 },
                { label: '50%', value: 0.5 },
                { label: '80%', value: 0.8 },
                { label: '90%', value: 0.9 },
                { label: '无损', value: 1 }
            ],
            imgType: 'image/png',
            imgTypeList: [
                { label: 'png', value: 'image/png' },
                { label: 'jpg', value: 'image/jpeg' },
                { label: 'webp', value: 'image/webp' }
            ]
        };
    },
    computed: {
        imgStyle() {
            return {
                width: this.imgWidth * this.scale + 'px',
                height: this.imgHeight * this.scale + 'px',
                left: this.left + 'px',
                top: this.top + 'px'
            };
        },
        cropStyle() {
            return {
                width: this.crop.width + 'px',
                height: this.crop.height + 'px',
                left: this.crop.left + 'px',
                top: this.crop.top + 'px'
            };
        },
        cropSize() {
            if (this.mode === 'relative') {
                return {
                    width: parseInt((this.crop.width * this.multiple) / this.scale),
                    height: parseInt((this.crop.height * this.multiple) / this.scale)
                };
            } else {
                return {
                    width: parseInt(this.crop.width * this.multiple),
                    height: parseInt(this.crop.height * this.multiple)
                };
            }
        }
    },
    mounted() {
        this.initSize();
    },
    methods: {
        handelMultiple(n) {
            this.multiple = n;
        },
        handleChangeSize(size) {
            this.mode = size;
        },
        handleCompress(val) {
            this.compress = val;
        },
        handleImgType(type) {
            this.imgType = type;
        },
        initSize() {
            this._initScale = 1;
            this._minScale = 1;
            if (this.imgWidth > this.screenW || this.imgHeight > this.screenH) {
                const scale = this.screenW / this.screenH;
                if (this.imgWidth / this.imgHeight > scale) {
                    this.scale = this.screenW / this.imgWidth;
                } else {
                    this.scale = this.screenH / this.imgHeight;
                }
                this._minScale = this.scale;
                this._initScale = this.scale;
            }

            if (this.imgWidth > this.width && this.imgHeight > this.height) {
                const scale = this.width / this.height;
                if (this.imgWidth / this.imgHeight > scale) {
                    this._minScale = this.width / this.imgWidth;
                } else {
                    this._minScale = this.height / this.imgHeight;
                }
            }

            this._rate = Math.max(0.02, Math.min(0.2, this._minScale / 5));

            this.top = parseInt((this.screenH - this.imgHeight * this.scale) / 2);
            this.left = parseInt((this.screenW - this.imgWidth * this.scale) / 2);

            if (this.cropType === 'fill') {
                this.crop.width = this.imgWidth * this.scale;
                this.crop.height = this.imgHeight * this.scale;
                this.crop.left = this.left;
                this.crop.top = this.top;
            } else {
                this.crop.left = (this.screenW - this.crop.width) / 2;
                this.crop.top = (this.screenH - this.crop.height) / 2;
            }

            this._top = this.top;
            this._left = this.left;
        },
        mouseCropDown(ev) {
            const type = ev.target.dataset?.type;

            const directs = ['left', 'top', 'right', 'bottom'];

            if (!directs.includes(type)) {
                return false;
            }

            const startX = ev.pageX;
            const startY = ev.pageY;
            const obj = Object.assign({}, this.crop);

            const _mousemove = (e) => {
                let moveX = e.pageX - startX;
                let moveY = e.pageY - startY;
                switch (type) {
                    case 'left':
                        moveX = Math.max(-obj.left, Math.min(obj.width - 20, moveX));
                        this.crop.left = obj.left + moveX;
                        this.crop.width = obj.width - moveX;
                        break;
                    case 'top':
                        moveY = Math.max(-obj.top, Math.min(obj.height - 20, moveY));
                        this.crop.top = obj.top + moveY;
                        this.crop.height = obj.height - moveY;
                        break;
                    case 'bottom':
                        moveY = Math.max(-obj.height + 20, Math.min(this.screenH - obj.top - obj.height, moveY));
                        this.crop.height = obj.height + moveY;
                        break;
                    case 'right':
                        moveX = Math.max(-obj.width + 20, Math.min(this.screenW - obj.left - obj.width, moveX));
                        this.crop.width = obj.width + moveX;
                        break;
                }
            };

            const _mouseup = (e) => {
                document.removeEventListener('mousemove', _mousemove);
                document.removeEventListener('mouseup', _mouseup);
                e.preventDefault();
            };
            document.addEventListener('mousemove', _mousemove);
            document.addEventListener('mouseup', _mouseup);
            ev.preventDefault();
            ev.stopPropagation();
        },
        mouseDown(ev) {
            const startX = ev.pageX;
            const startY = ev.pageY;
            const top = this.top;
            const left = this.left;
            const _mousemove = (e) => {
                const moveX = e.pageX;
                const moveY = e.pageY;
                this.left = moveX - startX + left;
                this.top = moveY - startY + top;
                this._top = this.top;
                this._left = this.left;
            };

            const _mouseup = (e) => {
                document.removeEventListener('mousemove', _mousemove);
                document.removeEventListener('mouseup', _mouseup);
                e.preventDefault();
            };

            this._initScale = this.scale;
            document.addEventListener('mousemove', _mousemove);
            document.addEventListener('mouseup', _mouseup);
            ev.preventDefault();
        },
        scrollScale(e) {
            e.preventDefault();

            if (isLock('scale')) {
                return;
            }

            lock('scale');

            setTimeout(() => {
                unLock('scale');
            }, 25);

            let rote = 0;
            if (e.type === 'DOMMouseScroll') {
                rote = e.detail > 0 ? -1 : 1;
            } else if (e.type === 'mousewheel') {
                rote = e.wheelDelta > 0 ? 1 : -1;
            }

            if (rote < 0) {
                this.scale -= this._rate;
            } else if (rote > 0) {
                this.scale += this._rate;
            }

            this.scale = Math.min(1, Math.max(this._minScale, this.scale));
            this.left = this._left - (this.imgWidth * (this.scale - this._initScale)) / 2;
            this.top = this._top - (this.imgHeight * (this.scale - this._initScale)) / 2;
        },
        handleCropImg() {
            const crop = this.crop;
            const cropX = parseInt(crop.left);
            const cropY = parseInt(crop.top);
            const imgX = parseInt(this.left);
            const imgY = parseInt(this.top);
            const imgW = parseInt(this.imgStyle.width);
            const imgH = parseInt(this.imgStyle.height);
            if (
                imgX - crop.width >= cropX ||
                imgY - crop.height >= cropY ||
                imgH + imgY <= cropY ||
                imgX + imgW <= cropX
            ) {
                return this.$layer.toast('请把图片移到裁切框内');
            }

            const x = cropX - imgX;
            const y = cropY - imgY;

            const w = x >= 0 ? Math.min(imgW - x, crop.width) : crop.width + x;
            const h = y >= 0 ? Math.min(imgH - y, crop.height) : crop.height + y;

            const rate = this.mode === 'relative' ? this.multiple / this.scale : this.multiple;

            const canvas = document.createElement('CANVAS');
            const ctx = canvas.getContext('2d');
            canvas.width = parseInt(crop.width * rate);
            canvas.height = parseInt(crop.height * rate);
            ctx.fillStyle = 'rgba(255, 255, 255, 0)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const sx = x > 0 ? 0 : Math.abs(x);
            const sy = y > 0 ? 0 : Math.abs(y);
            const ix = parseInt((x > 0 ? x : 0) / this.scale);
            const iy = parseInt((y > 0 ? y : 0) / this.scale);
            const iw = parseInt(w / this.scale);
            const ih = parseInt(h / this.scale);
            ctx.drawImage(this.$refs.image, ix, iy, iw, ih, sx * rate, sy * rate, w * rate, h * rate);
            const dataURL = canvas.toDataURL(this.imgType, this.imgType === 'image/png' ? 1 : this.compress);
            const option = {
                dataURL,
                type: this.imgType,
                suffix: this.imgTypeList.find((r) => r.value === this.imgType)?.label || 'png',
                width: this.cropSize.width,
                height: this.cropSize.height
            };

            // 如果是webp，需要添加jpg兼容
            if (option.suffix === 'webp') {
                option.jpgDataURL = canvas.toDataURL('image/jpeg', this.compress);
            }

            this.$emit('crop', option);
        },
        handleClose() {
            this.$emit('hide');
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static.scss';

.m-crop-image {
    background-color: $c1;
    border-radius: 4px;

    .crop-content {
        position: relative;
        overflow: hidden;
    }

    .crop-title {
        font-size: 18px;
        color: $gray-dark;
        font-weight: 500;
        text-align: left;
        line-height: 46px;
        padding: 0 16px;
    }

    .crop-box {
        position: absolute;
        border: 2px solid $red;
        box-shadow: 0 0 0 8000px rgba($c0, 0.3);
        z-index: 9;

        .scale-plate {
            background-color: rgba($red, 0.6);
            color: $white;
            padding: 0 12px;
            line-height: 20px;
            border-radius: 20px;
            font-size: 12px;
            @include left_center;
            bottom: 4px;
            white-space: nowrap;
        }

        .multiple {
            @include left_center;
            bottom: 30px;

            .item {
                width: 22px;
                height: 22px;
                border-radius: 22px;
                font-size: $fs12;
                background-color: rgba($red, 0.6);
                color: $white;
                margin: 0 2px;
                text-align: center;
                line-height: 22px;
                cursor: pointer;

                &.selected {
                    background-color: rgba($red, 0.9);
                }
            }
        }

        .left,
        .right {
            position: absolute;
            left: -5px;
            top: 0;
            width: 10px;
            height: 100%;
            cursor: ew-resize;
            z-index: 10;
        }

        .right {
            left: auto;
            right: -5px;
        }

        .top,
        .bottom {
            position: absolute;
            top: -5px;
            left: 0;
            height: 10px;
            width: 100%;
            cursor: ns-resize;
            z-index: 10;
        }

        .bottom {
            bottom: -5px;
            top: auto;
        }
    }

    .image {
        position: absolute;
    }

    .btn-group {
        height: 62px;
        padding: 0 16px;
    }

    .img-type {
        padding-bottom: 5px;
    }

    .compress,
    .crop-size,
    .img-type {
        .name {
            font-size: $fs12;
            color: $gray-dark;
        }

        .item {
            font-size: $fs12;
            padding: 4px 12px;
            background-color: rgba($blue, 0.2);
            color: $blue;
            border-radius: 4px;
            transition: all 0.5s;
            margin-right: 8px;
            cursor: pointer;

            &.selected {
                background-color: $blue;
                color: $white;
            }
        }
    }

    .ant-btn {
        margin-left: 20px;
    }
}
</style>
