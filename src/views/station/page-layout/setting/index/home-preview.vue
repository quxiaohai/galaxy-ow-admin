<template>
    <div class="home-preview">
        <div
            :class="{selected: activeId === current.value}"
            class="menu-item"
            v-if="!currentData"
        >{{ current.label }}
        </div>
        <div class="banner-box" v-if="currentData && current.value === 'index_1_1'">
            <swiper
                :options="options"
                class="applet-swipe"
                :not-next-tick="notNextTick"
                ref="boxSwipe"
            >
                <swiper-slide
                    class="slide"
                    v-for="(url, i) in currentData"
                    :key="i"
                >
                    <media-show :preview="false" :url="url" />
                </swiper-slide>
            </swiper>
        </div>
        <!--        活动专区        -->
        <!--        <div class="title-box" v-if="currentData && current.value === 'index_1_2'">-->
        <!--            <div class="title">-->
        <!--                <span class="name">{{ currentData.title }}</span>-->
        <!--                <span class="detail" v-if="currentData.buttonTitle">{{ currentData.buttonTitle }} ></span>-->
        <!--            </div>-->
        <!--        </div>-->
        <!--        活动专区banner        -->
        <div class="area-box" v-if="currentData && current.value === 'index_1_3'">
            <swiper
                :options="options"
                class="area-swipe"
                :not-next-tick="notNextTick"
            >
                <swiper-slide
                    class="slide"
                    v-for="(url, i) in currentData"
                    :key="i"
                >
                    <media-show :preview="false" :url="url" />
                </swiper-slide>
            </swiper>
        </div>
        <!--        活动专区优惠券        -->
        <div class="coupon-box" v-if="currentData && current.value === 'index_1_4'">
            <div class="coupon-item" v-for="(item,i) in currentData" :key="i" :class="`cols-${item.cols}`">
                <media-show v-if="item.image" class="image" :preview="false" :url="item.image" />
            </div>
        </div>
        <!--        活动专区图标        -->
        <div class="icon-box" v-if="currentData && current.value === 'index_1_5'">
            <div class="icon-item" v-for="(url, i) in currentData" :key="i">
                <media-show v-if="url.imageUrl" class="icon" :preview="false"
                            :url="url.imageUrl" />
                <span class="name" v-if="url.iconText">{{ url.iconText }} ></span>
            </div>
        </div>
        <!--        最新动态        -->
        <div class="title-box" v-if="currentData && current.value === 'index_1_6'">
            <div class="title">
                <span class="name">{{ currentData.title }}</span>
                <span class="detail" v-if="currentData.buttonTitle">
                    {{ currentData.buttonTitle }} ></span>
            </div>
        </div>
        <!--        最新动态平铺位        -->
        <div class="video-box" v-if="currentData && current.value === 'index_1_7'">
            <media-show class="video" :preview="false" :url="currentData" />
        </div>
        <!--        最新动态banner       -->
        <div class="area-box" v-if="currentData && current.value === 'index_1_8'">
            <swiper
                :options="options"
                class="area-swipe"
                :not-next-tick="notNextTick"
            >
                <swiper-slide
                    class="slide"
                    v-for="(url, i) in currentData"
                    :key="i"
                >
                    <media-show class="image" :preview="false" :url="url" />
                </swiper-slide>
                <div class="swiper-pagination" slot="pagination"></div>
            </swiper>
        </div>
        <!--        产品推荐        -->
        <div class="title-box" v-if="currentData && current.value === 'index_1_9'">
            <div class="title">
                <span class="name">{{ currentData.title }}</span>
                <span class="detail" v-if="currentData.buttonTitle">
                            {{ currentData.buttonTitle }} >
                        </span>
            </div>
        </div>
        <!--        产品推荐遮罩位        -->
        <template v-if="currentData && current.value === 'index_1_10'">
            <div class="mask-box" v-for="(url,i) in currentData" :key="i">
                <div>
                    <media-show
                        class="video"
                        :preview="false"
                        :url="url.videoCoverUrl" />
                </div>
                <div>
                    <media-show class="bg-image" :preview="false"
                                :url="url.backgroundUrl" />
                </div>
                <div class="top-image">
                    <media-show :preview="false" :url="url.maskUrl" />
                </div>
            </div>
        </template>
        <!--        配件专区标题栏        -->
        <div class="title-box" v-if="currentData && current.value === 'index_1_11'">
            <div class="title">
                <span class="name">{{ currentData.title }}</span>
                <span class="detail" v-if="currentData.buttonTitle">
                    {{ currentData.buttonTitle }} ></span>
            </div>
        </div>
        <!--        配件专区优惠券        -->
        <div class="coupon-box" v-if="currentData && current.value === 'index_1_12'">
            <div class="coupon-item" v-for="(item,i) in currentData" :key="i" :class="`cols-${item.cols}`">
                <media-show v-if="item.image" class="image" :preview="false" :url="item.image" />
            </div>
        </div>
        <!--        配件专区图标        -->
        <div class="icon-box" v-if="currentData && current.value === 'index_1_13'">
            <div class="icon-item" v-for="(url, i) in currentData" :key="i">
                <media-show v-if="url.imageUrl" class="icon" :preview="false"
                            :url="url.imageUrl" />
                <span class="name">{{ url.iconText }} ></span>
            </div>
        </div>
        <!--        周边专区标题栏        -->
        <div class="title-box" v-if="currentData && current.value === 'index_1_14'">
            <div class="title">
                <span class="name">{{ currentData.title }}</span>
                <span class="detail" v-if="currentData.buttonTitle">
                    {{ currentData.buttonTitle }} ></span>
            </div>
        </div>
        <!--        周边专区横铺位        -->
        <div class="horizontal-box" v-if="currentData && current.value === 'index_1_15'">
            <div class="horizontal-item" v-for="(url, i) in currentData" :key="i">
                <media-show class="image" :preview="false" :url="url" />
            </div>
        </div>
        <!--        服务专区标题栏        -->
        <div class="title-box" v-if="currentData && current.value === 'index_1_16'">
            <div class="title">
                <span class="name">{{ currentData.title }}</span>
                <span class="detail" v-if="currentData.buttonTitle">
                    {{ currentData.buttonTitle }} ></span>
            </div>
        </div>
        <!--        服务专区banner        -->
        <div class="serve-box" v-if="currentData && current.value === 'index_1_17'">
            <swiper
                :options="options"
                class="serve-swipe"
                :not-next-tick="notNextTick"
                ref="boxSwipe"
            >
                <swiper-slide
                    class="slide"
                    v-for="(url, i) in currentData"
                    :key="i"
                >
                    <div>
                        <media-show class="image" :preview="false" :url="url" />
                    </div>
                </swiper-slide>
            </swiper>
        </div>
        <!--        服务专区图标        -->
        <div class="server-icon-box" v-if="currentData && current.value === 'index_1_18'">
            <div class="icon-item flex-1" v-for="(url, i) in currentData" :key="i">
                <media-show class="icon" :preview="false"
                            :url="url.imageUrl" />
                <span class="name">{{ url.iconText }} ></span>
            </div>
        </div>
        <!--        品牌专区平铺位        -->
        <div class="brand-box" v-if="currentData && current.value === 'index_1_19'">
            <div v-for="(url, i) in currentData" :key="i">
                <div class="brand-item">
                    <div>
                        <media-show class="image" :preview="false" :url="url" />
                    </div>
                </div>
            </div>
        </div>
        <!--        首页-1号运营位        -->
        <div class="banner-box" v-if="currentData && current.value === '1'">
            <swiper
                :options="options"
                class="applet-swipe"
                :not-next-tick="notNextTick"
                ref="boxSwipe"
            >
                <swiper-slide
                    class="slide"
                    v-for="(url, i) in currentData"
                    :key="i"
                >
                    <media-show :preview="false" :url="url" />
                </swiper-slide>
                <div class="swiper-pagination" slot="pagination"></div>
            </swiper>
        </div>
        <!--        首页-2号运营位        -->
        <div class="brand-box" v-if="currentData && current.value === '2'">
            <div v-for="(url,i) in currentData" :key="i">
                <div class="brand-item">
                    <div>
                        <media-show class="image" :preview="false" :url="url" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import mediaShow from 'common/components/media-show.vue';
import swiper from 'common/plugin/swiper/swiper.vue';
import swiperSlide from 'common/plugin/swiper/slide.vue';
import convertData from './convert';
import { isArray } from 'lib/util/dataType';

export default {
    name: 'home-preview',
    components: {
        mediaShow,
        swiper,
        swiperSlide
    },
    props: {
        option: Object,
        current: Object,
        previewList: Array,
        activeId: String,
        defaultMap: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    watch: {
        option() {
            this.setPreviewData();
        },
        defaultMap() {
            this.initPreviewData();
        }
    },
    data() {
        return {
            previewInfo: {},
            notNextTick: true,
            off: true,
            options: {
                pagination: '.swiper-pagination',
                autoplay: 5000,
                paginationClickable: true
            }
        };
    },
    mounted() {
        this.setPreviewData();
        this.initPreviewData();
    },
    computed: {
        couponList() {
            const list = this.previewInfo.index_1_4;
            if (list?.length > 0) {
                const obj = list[0];
                const json = obj.jsonData;

                if (json?.couponList?.length > 0) {
                    const len = json.couponList.length;

                    if (len === 1) {
                        return json.couponList.map(r => ({
                            id: r.id,
                            image: r.imageUrlMax,
                            serialNumber: r.serialNumber,
                            cols: 1
                        }));
                    } else if (len === 2 || len === 4) {
                        return json.couponList.map(r => ({
                            id: r.id,
                            image: r.imageUrl,
                            serialNumber: r.serialNumber,
                            cols: 2
                        }));
                    }

                    if (len > 4) {
                        const mod = len % 3;
                        if (mod === 1) {
                            return json.couponList
                                .slice(0, len - 1)
                                .map(r => ({
                                    id: r.id,
                                    image: r.imageUrlMin,
                                    serialNumber: r.serialNumber,
                                    cols: 3
                                }))
                                .concat(
                                    json.couponList.slice(len - 1).map(r => ({
                                        id: r.id,
                                        image: r.imageUrlMax,
                                        serialNumber: r.serialNumber,
                                        cols: 1
                                    }))
                                );
                        } else if (mod === 2) {
                            return json.couponList
                                .slice(0, len - 2)
                                .map(r => ({
                                    id: r.id,
                                    image: r.imageUrlMin,
                                    serialNumber: r.serialNumber,
                                    cols: 3
                                }))
                                .concat(
                                    json.couponList.slice(len - 2).map(r => ({
                                        id: r.id,
                                        image: r.imageUrl,
                                        serialNumber: r.serialNumber,
                                        cols: 2
                                    }))
                                );
                        }
                    }

                    return json.couponList.map(r => ({
                        id: r.id,
                        image: r.imageUrlMin,
                        serialNumber: r.serialNumber,
                        cols: 3
                    }));
                }
            }
            return null;
        },
        accessoriesList() {
            const list = this.previewInfo.index_1_12;
            if (list?.length > 0) {
                const obj = list[0];
                const json = obj.jsonData;

                if (json?.couponList?.length > 0) {
                    const len = json.couponList.length;

                    if (len === 1) {
                        return json.couponList.map(r => ({
                            id: r.id,
                            image: r.imageUrlMax,
                            serialNumber: r.serialNumber,
                            cols: 1
                        }));
                    } else if (len === 2 || len === 4) {
                        return json.couponList.map(r => ({
                            id: r.id,
                            image: r.imageUrl,
                            serialNumber: r.serialNumber,
                            cols: 2
                        }));
                    }

                    if (len > 4) {
                        const mod = len % 3;
                        if (mod === 1) {
                            return json.couponList
                                .slice(0, len - 1)
                                .map(r => ({
                                    id: r.id,
                                    image: r.imageUrlMin,
                                    serialNumber: r.serialNumber,
                                    cols: 3
                                }))
                                .concat(
                                    json.couponList.slice(len - 1).map(r => ({
                                        id: r.id,
                                        image: r.imageUrlMax,
                                        serialNumber: r.serialNumber,
                                        cols: 1
                                    }))
                                );
                        } else if (mod === 2) {
                            return json.couponList
                                .slice(0, len - 2)
                                .map(r => ({
                                    id: r.id,
                                    image: r.imageUrlMin,
                                    serialNumber: r.serialNumber,
                                    cols: 3
                                }))
                                .concat(
                                    json.couponList.slice(len - 2).map(r => ({
                                        id: r.id,
                                        image: r.imageUrl,
                                        serialNumber: r.serialNumber,
                                        cols: 2
                                    }))
                                );
                        }
                    }

                    return json.couponList.map(r => ({
                        id: r.id,
                        image: r.imageUrlMin,
                        serialNumber: r.serialNumber,
                        cols: 3
                    }));
                }
            }
            return null;
        },
        currentData() {
            const titles = ['index_1_2', 'index_1_6', 'index_1_9', 'index_1_11', 'index_1_14', 'index_1_16'];
            const key = this.current.value;
            if (titles.includes(key)) {
                const json = this.previewInfo[key]?.[0]?.jsonData || {};
                if (json.titleStatus === 0) {
                    return null;
                }
                if (json.title || json.buttonTitle) {
                    return {
                        title: json.title,
                        buttonTitle: json.details === 1 ? json.buttonTitle : ''
                    };
                }
                return null;
            }

            const banners = ['1', '2', 'index_1_1', 'index_1_3', 'index_1_8', 'index_1_15', 'index_1_17', 'index_1_19'];
            if (banners.includes(key)) {
                const images = this.previewInfo[key]?.filter(r => r.imageUrl)?.map(r => r.imageUrl);
                return images?.length > 0 ? images : null;
            }

            const icons = ['index_1_5', 'index_1_13', 'index_1_18'];
            if (icons.includes(key)) {
                const iconList = this.previewInfo[key]?.filter(r => r.imageUrl || r.iconText)?.map(r => ({
                    imageUrl: r.imageUrl,
                    iconText: r.iconText
                }));
                return iconList?.length > 0 ? iconList : null;
            }

            if (key === 'index_1_4') {
                return this.couponList;
            }
            if (key === 'index_1_12') {
                return this.accessoriesList;
            }
            if (key === 'index_1_7') {
                const json = this.previewInfo[key]?.[0]?.jsonData || {};
                return json.videoCoverUrl ? json.videoCoverUrl : null;
            }
            if (key === 'index_1_10') {
                const list = [];
                this.previewInfo[key]?.forEach(item => {
                    const json = item.jsonData || {};
                    if (json.videoCoverUrl || json.backgroundUrl || json.maskUrl) {
                        list.push({
                            videoCoverUrl: json.videoCoverUrl,
                            backgroundUrl: json.backgroundUrl,
                            maskUrl: json.maskUrl
                        });
                    }
                });
                if (list.length > 0) {
                    return list;
                }
            }

            return null;
        }
    },
    methods: {
        // 初始化预览数据
        initPreviewData() {
            if (this.defaultMap) {
                Object.keys(this.defaultMap).forEach(key => {
                    const list = this.defaultMap[key];
                    const result = [];
                    if (isArray(list)) {
                        list.forEach(item => {
                            result.push(convertData(key, item));
                        });
                        this.$set(this.previewInfo, key, result);
                    } else {
                        this.$set(this.previewInfo, key, convertData(key, this.defaultMap[key]));
                    }
                });
            }
        },
        setPreviewData() {
            const obj = this.option;
            if (!obj || !obj.key) {
                return false;
            }

            if (!this.previewInfo[obj.key]) {
                this.$set(this.previewInfo, obj.key, []);
            }

            if (obj.type === 'del') {
                this.previewInfo[obj.key].splice(obj.index, 1);
                return false;
            }

            // 置顶
            if (obj.type === 'top') {
                const info = this.previewInfo[obj.key][obj.index];
                this.previewInfo[obj.key].splice(obj.index, 1);
                this.previewInfo[obj.key].unshift(info);
                return false;
            }

            this.$set(this.previewInfo[obj.key], obj.index, obj.value);
            // this.previewInfo[obj.key][obj.index] = obj.value;
            // this.previewInfo = clone(this.previewInfo);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static.scss';

.home-preview {
    .title-box {
        padding: 0 20px;
        line-height: 40px;

        .title {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
        }

        .name {
            font-size: 18px;
            font-weight: 500;
        }

        .detail {
            font-size: 14px;
        }
    }

    .area-box {
        padding: 0 20px;

        .image {
            width: 335px;
            height: 100px;
            border-radius: 8px;
        }
    }

    .coupon-box {
        display: flex;
        flex-wrap: wrap;
        padding-left: 8px;
        padding-bottom: 12px;

        .coupon-item {
            width: 104px;
            height: 75px;
            margin: 12px 0 0 12px;
            line-height: 75px;
            border-radius: 12px;
            overflow: hidden;

            &.cols-1 {
                width: 340px;
            }

            &.cols-2 {
                width: 162px;
            }
        }

        .image {
            width: 100%;
            height: 100%;
        }
    }

    .icon-box {
        //padding: 0 20px;
        border-radius: 8px;
        background-color: $c1;
        display: flex;
        flex-direction: row;
        justify-content: space-around;
        align-items: center;
        flex-wrap: wrap;
        padding-left: 8px;

        .icon-item {
            width: 50px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            .icon {
                width: 30px;
                height: 30px;
                margin-bottom: 10px;
                margin-top: 20px;
            }

            .name {
                font-size: 10px;
                line-height: 18px;
                white-space: nowrap;
                margin-bottom: 20px;
            }
        }
    }

    .video-box {
        padding: 0 20px;

        .video {
            width: 335px;
            height: 188px;
            border-radius: 8px;
            margin-bottom: 12px;
        }
    }

    .mask-box {
        width: 335px;
        margin: 0 20px;
        position: relative;


        .video {
            width: 335px;
            height: 171px;
        }

        .bg-image {
            width: 335px;
            height: 121px;
        }

        .top-image {
            width: 130px;
            height: 130px;
            position: absolute;
            right: 44px;
            bottom: 20px;
        }
    }

    .horizontal-box {
        width: 375px;
        overflow-x: auto;
        position: relative;
        white-space: nowrap;

        .horizontal-item {
            display: inline-block;
            margin-right: 10px;

            &:first-of-type {
                margin-left: 20px;
            }
        }

        .module-item,
        .image {
            width: 150px;
            height: 226px;
            border-radius: 8px;
            overflow: hidden;
        }
    }

    .serve-box {
        padding: 0 20px;
        width: 335px;

        .serve-swipe {
            width: 335px;

            .slide, .image {
                width: 335px;
            }
        }
    }

    .server-icon-box {
        //margin: 12px 20px 40px 20px;
        display: flex;
        flex-direction: row;
        justify-content: space-between;

        .icon-item {
            width: 106px;
            background-color: $c1;
            border-radius: 8px;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            justify-content: center;
            align-items: center;
            margin-right: 9px;

            &:last-of-type {
                margin-right: 0;
            }

            .icon {
                width: 18px;
                height: 18px;
                margin-bottom: 6px;
                margin-top: 20px;
            }

            .name {
                font-size: 10px;
                line-height: 13px;
                margin-bottom: 40px;
            }
        }
    }

    .brand-box {
        padding: 0 20px;

        .brand-item {
            width: 335px;
            border-radius: 8px;
            display: flex;
            flex-direction: column;
        }
    }

    .flex-col {
        display: flex;
        flex-direction: column;
    }

    .applet-swipe {
        width: 375px;
        height: 667px;

        .slide, .image {
            width: 375px;
            height: 764px;
        }
    }

    .swiper-pagination {
        width: 120px;
        display: flex;
        @include left_center;
        background-color: $white-light;

        ::v-deep {
            .swiper-pagination-bullet {
                flex: 1;
                height: 2px;
                margin: 0;
            }

            .swiper-pagination-bullet-active {
                background-color: $c0;
            }
        }
    }

    .content {
        margin-top: 20px;
        display: flex;
        flex-direction: column;

        .title {
            text-indent: 20px;
            font-weight: bold;
            font-size: $fs14;
            color: $c0;
            line-height: 48px;
        }

        .image {
            width: 100%;
        }
    }
}

</style>
