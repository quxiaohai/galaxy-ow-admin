/****************
 * 枚举类型集合
 */

/**********
 * @列表转map
 * @param list
 * @returns {{}}
 * @private
 */
export const LIST_TO_MAP = function (list) {
    const map = {};
    list.forEach((item) => {
        if (item.value !== '') {
            map[item.value] = item.label;
        }
    });
    return map;
};

/**********
 * @列表转map对象
 * @param list
 * @param key 键值
 * @returns {{}}
 * @private
 */
export const LIST_TO_MAP_OBJ = function (list, key = 'id') {
    const map = {};
    list.forEach((item) => {
        if (item.value !== '') {
            map[item[key]] = item;
        }
    });
    return map;
};
export const APPLET_ID_MAP = {};
/********
 * @国家
 */
export const COUNTRY_LIST = [
    {
        label: '中国',
        en: 'China',
        value: 44,
        field: 'cname',
        labelSelect: '中国',
        reason: 'reason',
        unit: '¥'
    },
    {
        label: '美国',
        en: 'United States',
        value: 226,
        field: 'name',
        labelSelect: 'United States',
        reason: 'reasonEnglish',
        unit: '$'
    }
];
// 直接取国家对应ID
export const COUNTRY_FIND_ID = {
    us: COUNTRY_LIST[1],
    zh: COUNTRY_LIST[0]
};
export const PAGE_CLASSIFY_SECTIONS = [
    {
        title: 'Banner模块',
        sections: [
            {
                type: 0,
                name: 'Banner',
                icon: '/assets/images/svg/menu-one.svg'
            },
            {
                type: 2,
                name: '轮播',
                icon: '/assets/images/svg/menu-any.svg',
                block: true, // 是否有块级
                blockText: '素材',
                unfold: true // 是否展开block
            }
        ]
    },
    {
        title: '基础模块',
        sections: [
            {
                type: 1,
                name: '核心数据',
                icon: '/assets/images/svg/menu-core.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                unfold: true // 是否展开block
            },
            {
                type: 3,
                name: '文字标题',
                icon: '/assets/images/svg/menu-word.svg'
            },
            {
                type: 4,
                name: '品牌矩阵',
                icon: '/assets/images/svg/menu-three-card.svg',
                block: true, // 是否有块级
                blockText: '素材',
                blockLimit: 4,
                unfold: true // 是否展开block
            },
            {
                type: 5,
                name: '多产品卡片',
                icon: '/assets/images/svg/menu-product-card.svg',
                block: true, // 是否有块级
                blockText: '素材',
                unfold: true // 是否展开block
            },
            {
                type: 6,
                name: '空白模块',
                icon: '/assets/images/svg/menu-empty.svg'
            },
            {
                type: 7,
                limit: 1, // 最多只能添加一个
                name: '横向布局标签页',
                icon: '/assets/images/svg/menu-tab.svg',
                prop: 'tab',
                unfold: true // 是否展开block
            },
            {
                type: 8,
                name: '文本媒体卡片',
                icon: '/assets/images/svg/menu-media-card.svg'
            },
            {
                type: 9,
                name: '倒计时',
                icon: '/assets/images/svg/menu-countdown.svg'
            },
            {
                type: 10,
                limit: 1,
                name: '发展历程',
                icon: '/assets/images/svg/menu-appointment.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                unfold: true // 是否展开block
            },
            {
                type: 11,
                name: '多参数产品',
                icon: '/assets/images/svg/menu-product-card.svg',
                block: true, // 是否有块级
                blockText: '素材',
                unfold: true // 是否展开block
            },
            {
                type: 12,
                name: '媒体推荐',
                icon: '/assets/images/svg/menu-media.svg',
                block: true, // 是否有块级
                blockText: '素材',
                unfold: true // 是否展开block
            },
            {
                type: 13,
                name: '创新科技',
                icon: '/assets/images/svg/menu-innovation.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                blockLimit: 5,
                unfold: true // 是否展开block00
            },
            {
                type: 14,
                name: '荣誉奖项',
                icon: '/assets/images/svg/menu-media.svg',
                block: true, // 是否有块级
                blockText: '素材',
                unfold: true // 是否展开block
            },
            {
                type: 15,
                name: '新闻动态',
                icon: '/assets/images/svg/menu-news.svg'
            },
            {
                type: 16,
                name: '全球网点',
                icon: '/assets/images/svg/menu-global.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                blockLimit: 4,
                unfold: true // 是否展开block
            },
            {
                type: 17,
                name: '关于星途',
                icon: '/assets/images/svg/menu-galaxy.svg'
            },
            {
                type: 18,
                name: '在星途',
                icon: '/assets/images/svg/menu-galaxy.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                unfold: true // 是否展开block
            },
            {
                type: 19,
                name: '电池与续航技术',
                icon: '/assets/images/svg/menu-battery.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                unfold: true // 是否展开block
            },
            {
                type: 20,
                name: '电机与驱动',
                icon: '/assets/images/svg/menu-motor.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                blockLimit: 5,
                unfold: true // 是否展开block00
            },
            {
                type: 21,
                name: '车架与结构',
                icon: '/assets/images/svg/menu-carframe.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                unfold: true // 是否展开block
            },
            {
                type: 22,
                name: '智能互联',
                icon: '/assets/images/svg/menu-internet.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                blockLimit: 4,
                unfold: true // 是否展开block
            },
            {
                type: 23,
                name: '品牌文化',
                icon: '/assets/images/svg/menu-brand-culture.svg',
                block: true, // 是否有块级
                blockText: '图标',
                unfold: true // 是否展开block
            },
            {
                type: 24,
                name: '安全与认证',
                icon: '/assets/images/svg/menu-safety.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                unfold: true // 是否展开block
            },
            {
                type: 25,
                name: '测试能力',
                icon: '/assets/images/svg/menu-rich-text.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                unfold: true // 是否展开block
            },
            {
                type: 26,
                name: '大屏媒体',
                icon: '/assets/images/svg/menu-media.svg'
            },
            {
                type: 27,
                name: '产业基地',
                icon: '/assets/images/svg/menu-internet.svg',
                block: true, // 是否有块级
                blockText: '卡片',
                blockLimit: 4,
                unfold: true // 是否展开block
            },
            {
                type: 28,
                name: '携手同行',
                icon: '/assets/images/svg/menu-internet.svg'
            }
        ]
    }
];
/*************
 * 页面配置sections
 * @type {*[]}
 */
export const PAGE_CONFIG_SECTIONS = PAGE_CLASSIFY_SECTIONS.reduce((a, b) => {
    return a.concat(b.sections);
}, []);

/**
 * 装修页面类型
 */
export const PAGE_CONFIG_TYPE_MAP = {
    '': '通用页面',
    1: '以旧换新权益页面'
};

/**
 * 装修页面类型列表
 */
export const PAGE_CONFIG_TYPE_LIST = [
    { label: '首页', value: 'index' },
    { label: '普通页面', value: 'pages' },
    { label: 'Heybike', value: 'heybike' },
    { label: 'Jasion', value: 'jasion' },
    { label: 'Yozma', value: 'yozma' }
];
