import calendar from 'lib/util/calendar';

/***********
 * 落地页配置，基本数据
 * @type {{}}
 */
export const pageLinkData = {
    customPageId: '',
    customPageType: '',
    activityId: '',
    productTypeId: '',
    appletId: '',
    appletPath: '',
    pageType: 0,
    pageUrl: '',
    productSerialNumber: '',
    productSku: '',
    gridList: []
};

/**********
 * 落地页配置, 验证规则
 * @type {{}}
 */
export const pageLinkRule = function () {
    return {
        pageType: [{ required: true, message: '请选择落地页' }],
        pageUrl: [
            {
                required: true,
                validator: (rules, value, callback) => {
                    const type = this.form.pageType;
                    if ((type === 1 || type === 2) && value === '') {
                        callback('请设置网址');
                    } else {
                        callback();
                    }
                }
            }
        ],
        customPageId: [
            {
                required: true,
                validator: (rules, value, callback) => {
                    if (this.form.pageType === 4 && value === '') {
                        callback('请选择自定义页面');
                    } else {
                        callback();
                    }
                }
            }
        ],
        activityId: [
            {
                required: true,
                validator: (rules, value, callback) => {
                    if (this.form.pageType === 5 && value === '') {
                        callback('请选择以旧换新活动');
                    } else {
                        callback();
                    }
                }
            }
        ],
        productSerialNumber: [
            {
                required: true,
                validator: (rules, value, callback) => {
                    if (this.form.pageType === 3 && value === '') {
                        callback('请选择商品');
                    } else {
                        callback();
                    }
                }
            }
        ],
        productTypeId: [
            {
                required: true,
                validator: (rules, value, callback) => {
                    if (this.form.pageType === 6 && value === '') {
                        callback('请选择商品分类');
                    } else {
                        callback();
                    }
                }
            }
        ],
        appletId: [
            {
                required: true,
                validator: (rules, value, callback) => {
                    if (this.form.pageType === 7 && value === '') {
                        callback('请输入小程序APPID');
                    } else {
                        callback();
                    }
                }
            }
        ]
    };
};

/***********
 * 模块展示时间配置
 * @type {{}}
 */
export const showTimeData = {
    activityPeriod: 0,
    startShowPeriod: '00:00:00',
    endShowPeriod: '23:59:59',
    repeatDay: [],
    showEndTime: '',
    showStartTime: ''
};

/*********
 * 模块展示时间配置, 验证规则
 * @type {{}}
 */
export const showTimeRule = function () {
    return {
        startShowPeriod: [
            {
                required: true,
                validator: (rules, value, callback) => {
                    const end = this.form.endShowPeriod;
                    if (value === '' || !end) {
                        return callback('请选择展示时段');
                    } else if (calendar.getCompareTimeDay(value, end) <= 0) {
                        return callback('展示开始时间不能超过展示结束时间');
                    }

                    callback();
                }
            }
        ],
        activityPeriod: [{ required: true, message: '请选择周期' }],
        repeatDay: [
            {
                required: true,
                validator: (rules, value, callback) => {
                    if (this.form.activityPeriod !== 1 && value.length === 0) {
                        callback('请选择重复日期');
                    } else {
                        callback();
                    }
                }
            }
        ],
        showStartTime: [{ required: true, message: '请选择展示时段' }],
        endStartTime: [{ required: true, message: '请选择展示时段' }]
    };
};

/************
 * 素材配置，基本数据
 * @type {{dateValue: *[], iconText: string, blockName: string, showStartTime: string, activityId: string, productSku: string, pageType: number, appletPath: string, imageColour: string, imageUrl: string, appletId: string, showEndTime: string, customPageType: string, startShowPeriod: string, iconTagText: string, sort: number, productTypeId: string, url: null, endShowPeriod: string, repeatDay: *[], productSerialNumber: string, gridList: *[], customPageId: string, pageUrl: string, iconTagType: string, activityPeriod: number}}
 */
export const resourceData = {
    ...pageLinkData,
    ...showTimeData,
    imageUrl: '',
    iconTagText: '',
    iconTagType: '',
    iconText: '',
    url: null,
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/*************
 * 标题/文字配置数据
 * @type {{backgroundColor: string, contentStyle: {size: number, color: string, weight: string, align: string}, titleStyle: {size: number, color: string, weight: string, align: string}, title: string, content: string}}
 */
export const bannerInfo = {
    title: '',
    content: '',
    backgroundColor: '#ffffff',
    titleStyle: {
        align: 'left',
        size: 16,
        weight: '400',
        color: '#2c2c2c'
    },
    contentStyle: {
        align: 'left',
        size: 12,
        weight: '400',
        color: '#2c2c2c'
    },
    padding: 24
};

/***************
 * 优惠券数据
 */
export const couponInfo = {
    couponId: '',
    couponName: '',
    couponStatus: '',
    couponUrl: '',
    remark: '',
    content: '',
    serialNumber: '',
    size: 3,
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** banner 滑动模块数据 *******/
export const bannerSlideInfo = {
    title: '',
    buttonText: '探索',
    buttonUrl: '',
    desktopImg: '',
    mobileImg: '',
    imageUrl: '',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** 3模块滑动切换 *******/
export const cardSlideInfo = {
    title: 'HEYBIKE',
    text: '骑乐无穷',
    buttonText: '了解更多',
    buttonUrl: '',
    desktopImg: '',
    mobileImg: '',
    imageUrl: '',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** 产品卡片切换 *******/
export const productCardSlideInfo = {
    title: 'Heybike Titan',
    desc: '',
    specs: '',
    tag: '全悬挂折叠胖胎车',
    productImg: '',
    imageUrl: '',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** 发展历程 *******/
export const historyCardInfo = {
    title: '2025',
    desc: '',
    image: '',
    imageUrl: '',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** 全球网点 *******/
export const globalNetworkInfo = {
    num: '170',
    sup: '+',
    unit: '',
    desc: '全球覆盖国家 / 地区',
    icon: 'global',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** 核心数据 *******/
export const coreDataInfo = {
    num: '170',
    sup: '+',
    unit: '',
    text: '全球覆盖国家 / 地区',
    desc: '',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** 品牌文化 *******/
export const brandCultureInfo = {
    title: '使命',
    desc: '依托先进的电动自行车和创新科技，超越生活常规，引领每个人迈向更深层次的喜悦与自由。',
    icon: 'mission',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** 安全与认证 *******/
export const safetyCertInfo = {
    title: 'CE / UL / FCC 等国际认证',
    mediaUrl: '',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** 创新科技 *******/
export const innovationInfo = {
    title: '电池与续航技术',
    desc: '大容量锂电池、智能 BMS 电池管理系统、双电池并联技术',
    buttonText: '了解更多',
    buttonUrl: '',
    mediaUrl: '',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};

/******** 电池与续航技术 *******/
export const batteryInfo = {
    title: '大容量锂电池',
    tab: '',
    desc: '',
    media: '',
    mediaUrl: '',
    align: 'right',
    blockName: '',
    status: 'add',
    change: false,
    id: ''
};
/**************
 * 倒计时数据
 */
