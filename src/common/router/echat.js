/**********
 * 一洽配置
 */
export default [
    {
        path: '/echat',
        name: '一洽',
        meta: { bread: [] },
        component: () => import('views/echat/index.vue'),
        children: [
            {
                path: 'product',
                name: '一洽-商品',
                meta: { title: '商品' },
                component: () => import('views/echat/product/index.vue')
            },
            {
                path: 'shopping-cart',
                name: '一洽-购物车',
                meta: { title: '购物车' },
                component: () => import('views/echat/shopping-cart/index.vue')
            },
            {
                path: 'coupon',
                name: '一洽-优惠券',
                meta: { title: '优惠券' },
                component: () => import('views/echat/coupon/index.vue')
            },
            {
                path: 'order',
                name: '一洽-订单',
                meta: { title: '登录' },
                component: () => import('views/echat/order/index.vue')
            },
            {
                path: 'after-sales',
                name: '一洽-售后单',
                meta: { title: '售后单' },
                component: () => import('views/echat/after-sales/index.vue')
            },
            {
                path: 'coupon-user',
                name: '一洽-券包',
                meta: { title: '券包' },
                component: () => import('views/echat/coupon-user/index.vue')
            }
        ]
    }
];
