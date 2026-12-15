const productAdd = import('views/product/list/add/index.vue');

export default [
    {
        name: '用户管理',
        code: 'user',
        meta: { bread: [{ label: '用户管理', icon: 'user' }] },
        path: '/user',
        component: () => import('views/user/index.vue')
    },
    {
        name: '用户详情',
        code: 'user',
        meta: {
            auth: 'user_detail',
            bread: [{ label: '用户管理', icon: 'user', path: '/user' }, { label: '用户详情' }]
        },
        path: '/user/detail/:id',
        component: () => import('views/user/detail/index.vue')
    },
    {
        name: '员工管理',
        code: 'auth_account',
        meta: {
            bread: [{ label: '权限管理', icon: 'safety-certificate' }, { label: '员工管理' }]
        },
        path: '/auth/account',
        component: () => import('views/auth/account/index.vue')
    },
    {
        name: '角色管理',
        code: 'auth_account',
        meta: {
            auth: 'auth_account_role',
            bread: [{ label: '权限管理', icon: 'safety-certificate' }, { label: '角色管理' }]
        },
        path: '/auth/role',
        component: () => import('views/auth/role/index.vue')
    },
    {
        name: '角色详情',
        code: 'auth_account',
        meta: {
            auth: 'auth_role_detail',
            bread: [
                { label: '权限管理', icon: 'safety-certificate' },
                { label: '角色管理', path: '/auth/role' },
                { label: '角色详情' }
            ]
        },
        path: '/auth/role/detail/:id',
        component: () => import('views/auth/role/detail/index.vue')
    },
    {
        name: '新建角色',
        code: 'auth_account',
        meta: {
            auth: 'auth_role_add',
            bread: [
                { label: '权限管理', icon: 'safety-certificate' },
                { label: '角色管理', path: '/auth/role' },
                { label: '新建角色' }
            ]
        },
        path: '/auth/role/add',
        component: () => import('views/auth/role/add/index.vue')
    },
    {
        name: '编辑角色',
        code: 'auth_account',
        meta: {
            auth: 'auth_role_edit',
            bread: [
                { label: '权限管理', icon: 'safety-certificate' },
                { label: '角色管理', path: '/auth/role' },
                { label: '编辑角色' }
            ]
        },
        path: '/auth/role/edit/:id',
        component: () => import('views/auth/role/add/index.vue')
    },
    {
        name: '发票管理',
        code: 'invoice_list',
        meta: {
            bread: [{ label: '订单管理', icon: 'bars' }, { label: '发票管理' }]
        },
        path: '/order/invoice',
        component: () => import('views/order/invoice/index.vue')
    },
    {
        name: '发票详情',
        code: 'invoice_list',
        meta: {
            auth: 'invoice_detail',
            bread: [
                { label: '订单管理', icon: 'bars' },
                { label: '发票管理', path: '/order/invoice' },
                { label: '发票详情' }
            ]
        },
        path: '/order/invoice/detail/:id',
        component: () => import('views/order/invoice/detail/index.vue')
    },
    {
        name: '订单列表',
        code: 'order_list',
        meta: {
            bread: [{ label: '订单管理', icon: 'bars' }, { label: '订单列表' }]
        },
        path: '/order/list',
        component: () => import('views/order/list/index.vue')
    },
    {
        name: '订单详情',
        code: 'order_list',
        meta: {
            auth: 'order_list_detail',
            bread: [
                { label: '订单管理', icon: 'bars' },
                { label: '订单列表', path: '/order/list' },
                { label: '订单详情' }
            ]
        },
        path: '/order/detail/:orderNo',
        component: () => import('views/order/list/detail/index.vue')
    },
    {
        name: '商品列表',
        code: 'product_list',
        meta: {
            bread: [{ label: '商品管理', icon: 'shopping' }, { label: '商品列表' }]
        },
        path: '/product/list',
        component: () => import('views/product/list/index.vue')
    },
    {
        name: '新建商品',
        code: 'product_list',
        meta: {
            auth: 'product_list_add',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '商品列表', path: '/product/list' },
                { label: '新建商品' }
            ]
        },
        path: '/product/list/add',
        component: () => productAdd
    },
    {
        name: '编辑商品',
        code: 'product_list',
        meta: {
            auth: 'product_list_edit',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '商品列表', path: '/product/list' },
                { label: '编辑商品' }
            ]
        },
        path: '/product/list/edit/:id',
        component: () => productAdd
    },
    {
        name: '商品详情',
        code: 'product_list',
        meta: {
            auth: 'product_list_details',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '商品列表', path: '/product/list' },
                { label: '商品详情' }
            ]
        },
        path: '/product/list/detail/:id',
        component: () => import('views/product/list/detail/index.vue')
    },
    {
        name: '运费设置',
        code: 'product_list',
        meta: {
            auth: 'product_list_express',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '商品列表', path: '/product/list' },
                { label: '运费设置' }
            ]
        },
        path: '/product/list/express',
        component: () => import('views/product/list/express/index.vue')
    },
    {
        name: '新建运费',
        code: 'product_list',
        meta: {
            auth: 'product_express_add',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '商品列表', path: '/product/list' },
                { label: '运费设置', path: '/product/list/express' },
                { label: '新建运费' }
            ]
        },
        path: '/product/list/express/add',
        component: () => import('views/product/list/express/add/index.vue')
    },
    {
        name: '编辑运费',
        code: 'product_list',
        meta: {
            auth: 'product_express_edit',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '商品列表', path: '/product/list' },
                { label: '运费设置', path: '/product/list/express' },
                { label: '编辑运费' }
            ]
        },
        path: '/product/list/express/edit/:id',
        component: () => import('views/product/list/express/add/index.vue')
    },
    {
        name: '运费详情',
        code: 'product_list',
        meta: {
            auth: 'product_express_detail',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '商品列表', path: '/product/list' },
                { label: '运费设置', path: '/product/list/express' },
                { label: '运费详情' }
            ]
        },
        path: '/product/list/express/detail/:id',
        component: () => import('views/product/list/express/detail/index.vue')
    },
    {
        name: '限售区域模板',
        code: 'product_area',
        meta: {
            bread: [{ label: '商品管理', icon: 'shopping' }, { label: '限售区域模板' }]
        },
        path: '/product/area',
        component: () => import('views/product/area/index.vue')
    },
    {
        name: '新建限售区域模板',
        code: 'product_area',
        meta: {
            auth: 'product_area_add',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '限售区域模板', path: '/product/area' },
                { label: '新建限售区域模板' }
            ]
        },
        path: '/product/area/add',
        component: () => import('views/product/area/add/index.vue')
    },
    {
        name: '编辑限售区域模板',
        code: 'product_area',
        meta: {
            auth: 'product_area_edit',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '限售区域模板', path: '/product/area' },
                { label: '编辑限售区域模板' }
            ]
        },
        path: '/product/area/edit/:id',
        component: () => import('views/product/area/add/index.vue')
    },
    {
        name: '限售区域模板详情',
        code: 'product_area',
        meta: {
            auth: 'product_area_detail',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '限售区域模板', path: '/product/area' },
                { label: '限售区域模板详情' }
            ]
        },
        path: '/product/area/detail/:id',
        component: () => import('views/product/area/detail/index.vue')
    },
    {
        name: '关联商品',
        code: 'product_area',
        meta: {
            auth: 'product_area_list',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '限售区域模板', path: '/product/area' },
                { label: '关联商品' }
            ]
        },
        path: '/product/area/list/:id',
        component: () => import('views/product/area/list/index.vue')
    },
    {
        name: '库存管理',
        code: 'product_stock',
        meta: {
            bread: [{ label: '商品管理', icon: 'shopping' }, { label: '库存管理' }]
        },
        path: '/product/stock',
        component: () => import('views/product/stock/index.vue')
    },
    {
        name: '店铺运费配置',
        code: 'product_freight',
        meta: {
            bread: [{ label: '商品管理', icon: 'shopping' }, { label: '店铺运费配置' }]
        },
        path: '/product/freight',
        component: () => import('views/product/freight/index.vue')
    },
    {
        name: '常见问题',
        code: 'content_problem',
        meta: {
            bread: [{ label: '内容管理', icon: 'layout' }, { label: '常见问题' }]
        },
        path: '/content/problem',
        component: () => import('views/content/problem/index.vue')
    },
    {
        name: '新建问题',
        code: 'content_problem',
        meta: {
            auth: 'content_problem_add',
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '常见问题', path: '/content/problem' },
                { label: '新建问题' }
            ]
        },
        path: '/content/problem/add',
        component: () => import('views/content/problem/add/index.vue')
    },
    {
        name: '编辑问题',
        code: 'content_problem',
        meta: {
            auth: 'content_problem_edit',
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '常见问题', path: '/content/problem' },
                { label: '编辑问题' }
            ]
        },
        path: '/content/problem/edit/:id',
        component: () => import('views/content/problem/add/index.vue')
    },
    {
        name: '问题详情',
        code: 'content_problem',
        meta: {
            auth: 'content_problem_detail',
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '常见问题', path: '/content/problem' },
                { label: '问题详情' }
            ]
        },
        path: '/content/problem/detail/:id',
        component: () => import('views/content/problem/detail/index.vue')
    },
    {
        name: '分类管理',
        code: 'content_classify',
        meta: {
            auth: 'content_problem_class',
            bread: [{ label: '内容管理', icon: 'layout' }, { label: '分类管理' }]
        },
        path: '/content/classify',
        component: () => import('views/content/classify/index.vue')
    },
    {
        name: '商务合作',
        code: 'service_business',
        meta: {
            bread: [{ label: '商务合作', icon: 'layout' }, { label: '商务合作' }]
        },
        path: '/service/business',
        component: () => import('views/service/business/index.vue')
    },
    {
        name: '限时折扣',
        code: 'finance_discount',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '限时折扣' }]
        },
        path: '/finance/discount',
        component: () => import('views/finance/discount/index.vue')
    },
    {
        name: '新建限时折扣',
        code: 'finance_discount',
        meta: {
            auth: 'finance_discount_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '限时折扣', path: '/finance/discount' },
                { label: '新建限时折扣' }
            ]
        },
        path: '/finance/discount/add',
        component: () => import('views/finance/discount/add/index.vue')
    },
    {
        name: '编辑限时折扣',
        code: 'finance_discount',
        meta: {
            auth: 'finance_discount_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '限时折扣', path: '/finance/discount' },
                { label: '编辑限时折扣' }
            ]
        },
        path: '/finance/discount/edit/:id',
        component: () => import('views/finance/discount/add/index.vue')
    },
    {
        name: '复制限时折扣',
        code: 'finance_discount',
        meta: {
            auth: 'finance_discount_copy',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '限时折扣', path: '/finance/discount' },
                { label: '编辑限时折扣' }
            ]
        },
        path: '/finance/discount/copy/:id',
        component: () => import('views/finance/discount/add/index.vue')
    },
    {
        name: '限时折扣预约记录',
        code: 'finance_discount',
        meta: {
            auth: 'finance_discount_record',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '限时折扣', path: '/finance/discount' },
                { label: '预约记录' }
            ]
        },
        path: '/finance/discount/record/:id',
        component: () => import('views/finance/discount/record/index.vue')
    },
    {
        name: '限时折扣活动报表',
        code: 'finance_discount',
        meta: {
            auth: 'finance_discount_report',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '限时折扣', path: '/finance/discount' },
                { label: '活动报表' }
            ]
        },
        path: '/finance/discount/report/:id',
        component: () => import('views/finance/discount/report/index.vue')
    },
    {
        name: '限时折扣详情',
        code: 'finance_discount',
        meta: {
            auth: 'finance_discount_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '限时折扣', path: '/finance/discount' },
                { label: '限时折扣详情' }
            ]
        },
        path: '/finance/discount/detail/:id',
        component: () => import('views/finance/discount/detail/index.vue')
    },
    {
        name: '优惠券',
        code: 'finance_coupon',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '优惠码' }]
        },
        path: '/finance/coupon',
        component: () => import('views/finance/coupon/index.vue')
    },
    {
        name: '新建优惠券',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_coupon_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '优惠券', path: '/finance/coupon' },
                { label: '新建优惠券' }
            ]
        },
        path: '/finance/coupon/add',
        component: () => import('views/finance/coupon/add/index.vue')
    },
    {
        name: '编辑优惠券',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_coupon_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '优惠券', path: '/finance/coupon' },
                { label: '编辑优惠券' }
            ]
        },
        path: '/finance/coupon/edit/:id',
        component: () => import('views/finance/coupon/add/index.vue')
    },
    {
        name: '复制优惠券',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_coupon_copy',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '优惠券', path: '/finance/coupon' },
                { label: '编辑优惠券' }
            ]
        },
        path: '/finance/coupon/copy/:id',
        component: () => import('views/finance/coupon/add/index.vue')
    },
    {
        name: '优惠券详情',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_coupon_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '优惠码', path: '/finance/coupon' },
                { label: '券码详情' }
            ]
        },
        path: '/finance/coupon/detail/:id',
        component: () => import('views/finance/coupon/detail/index.vue')
    },
    {
        name: '多买多返',
        code: 'finance_buy_return',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '多买多返' }]
        },
        path: '/finance/buy-return',
        component: () => import('views/finance/buy-return/index.vue')
    },
    {
        name: '新建多买多返',
        code: 'finance_buy_return',
        meta: {
            auth: 'finance_buy_return_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '多买多返', path: '/finance/buy-return' },
                { label: '新建多买多返' }
            ]
        },
        path: '/finance/buy-return/add',
        component: () => import('views/finance/buy-return/add/index.vue')
    },
    {
        name: '编辑多买多返',
        code: 'finance_buy_return',
        meta: {
            auth: 'finance_buy_return_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '多买多返', path: '/finance/buy-return' },
                { label: '编辑多买多返' }
            ]
        },
        path: '/finance/buy-return/edit/:id',
        component: () => import('views/finance/buy-return/add/index.vue')
    },
    {
        name: '多买多返详情',
        code: 'finance_buy_return',
        meta: {
            auth: 'finance_buy_return_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '多买多返', path: '/finance/buy-return' },
                { label: '多买多返详情' }
            ]
        },
        path: '/finance/buy-return/detail/:id',
        component: () => import('views/finance/buy-return/detail/index.vue')
    },
    {
        name: '多买多返-活动数据',
        code: 'finance_buy_return',
        meta: {
            auth: 'finance_buy_return_data',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '多买多返', path: '/finance/buy-return' },
                { label: '活动数据' }
            ]
        },
        path: '/finance/buy-return/order/:id',
        component: () => import('views/finance/buy-return/order/index.vue')
    },
    {
        name: '激活码',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_coupon_activate',
            bread: [
                { label: '营销活动', icon: 'smile' },
                { label: '优惠码', path: '/finance/coupon' },
                { label: '激活码列表' }
            ]
        },
        path: '/finance/coupon/activation/:id',
        component: () => import('views/finance/coupon/activation/index.vue')
    },
    {
        name: '手工发码',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_coupon_send',
            bread: [
                { label: '营销活动', icon: 'smile' },
                { label: '优惠码', path: '/finance/coupon' },
                { label: '手工发码' }
            ]
        },
        path: '/finance/coupon/manual',
        component: () => import('views/finance/coupon/manual/index.vue')
    },
    {
        name: '新建发码',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_code_add',
            bread: [
                { label: '营销活动', icon: 'smile' },
                { label: '优惠码', path: '/finance/coupon' },
                { label: '手工发码', path: '/finance/coupon/manual' },
                { label: '新建发码' }
            ]
        },
        path: '/finance/coupon/manual/add',
        component: () => import('views/finance/coupon/manual/add/index.vue')
    },
    {
        name: '编辑发码',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_code_edit',
            bread: [
                { label: '营销活动', icon: 'smile' },
                { label: '优惠码', path: '/finance/coupon' },
                { label: '手工发码', path: '/finance/coupon/manual' },
                { label: '编辑发码' }
            ]
        },
        path: '/finance/coupon/manual/edit/:id',
        component: () => import('views/finance/coupon/manual/add/index.vue')
    },
    {
        name: '发码详情',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_code_detail',
            bread: [
                { label: '营销活动', icon: 'smile' },
                { label: '优惠码', path: '/finance/coupon' },
                { label: '手工发码', path: '/finance/coupon/manual' },
                { label: '发码详情' }
            ]
        },
        path: '/finance/coupon/manual/detail/:id',
        component: () => import('views/finance/coupon/manual/detail/index.vue')
    },
    {
        name: '优惠券明细',
        code: 'finance_coupon',
        meta: {
            auth: 'finance_coupon_received',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '优惠码', path: '/finance/coupon' },
                { label: '优惠券明细' }
            ]
        },
        path: '/finance/coupon/received/:id',
        component: () => import('views/finance/coupon/received/index.vue')
    },
    {
        name: '一期换新',
        code: 'finance_trade-in',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '一期换新' }]
        },
        path: '/finance/trade-in',
        component: () => import('views/finance/trade-in/index.vue')
    },
    {
        name: '新建一期换新',
        code: 'finance_trade-in',
        meta: {
            auth: 'trade_in_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '一期换新', path: '/finance/trade-in' },
                { label: '新建一期换新' }
            ]
        },
        path: '/finance/trade-in/add',
        component: () => import('views/finance/trade-in/add/index.vue')
    },
    {
        name: '编辑一期换新',
        code: 'finance_trade-in',
        meta: {
            auth: 'trade_in_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '一期换新', path: '/finance/trade-in' },
                { label: '编辑一期换新' }
            ]
        },
        path: '/finance/trade-in/edit/:id',
        component: () => import('views/finance/trade-in/add/index.vue')
    },
    {
        name: '以旧换新详情-旧',
        code: 'finance_trade-in',
        meta: {
            auth: 'trade_in_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '一期换新', path: '/finance/trade-in' },
                { label: '以旧换新详情' }
            ]
        },
        path: '/finance/trade-in/detail/:id',
        component: () => import('views/finance/trade-in/detail/index.vue')
    },
    {
        name: 'SN清单',
        code: 'finance_trade-in',
        meta: {
            auth: 'trade_sn_list',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '一期换新', path: '/finance/trade-in' },
                { label: 'SN清单' }
            ]
        },
        path: '/finance/trade-in/sn-list/:id',
        component: () => import('views/finance/trade-in/sn-list/index.vue')
    },
    {
        name: '下次活动预约',
        code: 'finance_trade-in',
        meta: {
            auth: 'trade_user_list',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '一期换新', path: '/finance/trade-in' },
                { label: '下次活动预约' }
            ]
        },
        path: '/finance/trade-in/user-list/:id',
        component: () => import('views/finance/trade-in/user-list/index.vue')
    },
    {
        name: '以旧换新',
        code: 'finance_renew',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '以旧换新' }]
        },
        path: '/finance/renew',
        component: () => import('views/finance/renew/index.vue')
    },
    {
        name: '新建以旧换新',
        code: 'finance_renew',
        meta: {
            auth: 'finance_renew_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew' },
                { label: '新建以旧换新' }
            ]
        },
        path: '/finance/renew/add',
        component: () => import('views/finance/renew/add/index.vue')
    },
    {
        name: '编辑以旧换新',
        code: 'finance_renew',
        meta: {
            auth: 'finance_renew_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew' },
                { label: '编辑以旧换新' }
            ]
        },
        path: '/finance/renew/edit/:id',
        component: () => import('views/finance/renew/add/index.vue')
    },
    {
        name: '以旧换新详情',
        code: 'finance_renew',
        meta: {
            auth: 'finance_renew_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew' },
                { label: '以旧换新详情' }
            ]
        },
        path: '/finance/renew/detail/:id',
        component: () => import('views/finance/renew/detail/index.vue')
    },
    {
        name: '活动记录（废弃）',
        code: 'finance_renew',
        meta: {
            auth: 'finance_renew_activity',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew' },
                { label: '活动记录（废弃）' }
            ]
        },
        path: '/finance/renew/activity/:id',
        component: () => import('views/finance/renew/activity/index.vue')
    },
    {
        name: '活动记录',
        code: 'finance_renew',
        meta: {
            auth: 'finance_renew_new_activity',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew' },
                { label: '活动记录' }
            ]
        },
        path: '/finance/renew/new-activity/:id',
        component: () => import('views/finance/renew/new-activity/index.vue')
    },
    {
        name: '焕新回收列表',
        code: 'finance_renew',
        meta: {
            auth: 'finance_renew_recycle',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew' },
                { label: '焕新回收列表' }
            ]
        },
        path: '/finance/renew/recycle/:id',
        component: () => import('views/finance/renew/recycle/index.vue')
    },
    {
        name: '焕新统计报表',
        code: 'finance_renew',
        meta: {
            auth: 'finance_renew_report',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew' },
                { label: '统计报表' }
            ]
        },
        path: '/finance/renew/report/:id',
        component: () => import('views/finance/renew/report/index.vue')
    },
    {
        name: 'SN查询',
        code: 'finance_renew_sn',
        meta: {
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: 'SN查询' }
            ]
        },
        path: '/finance/renew/sn-list',
        component: () => import('views/finance/renew/sn-list/index.vue')
    },
    {
        name: '老用户换购',
        code: 'finance_rebuy',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '老用户换购' }]
        },
        path: '/finance/rebuy',
        component: () => import('views/finance/rebuy/index.vue')
    },
    {
        name: '新建老用户换购',
        code: 'finance_rebuy',
        meta: {
            auth: 'finance_rebuy_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '老用户换购', path: '/finance/rebuy' },
                { label: '新建老用户换购' }
            ]
        },
        path: '/finance/rebuy/add',
        component: () => import('views/finance/rebuy/add/index.vue')
    },
    {
        name: '编辑老用户换购',
        code: 'finance_rebuy',
        meta: {
            auth: 'finance_rebuy_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '老用户换购', path: '/finance/renew' },
                { label: '编辑老用户换购' }
            ]
        },
        path: '/finance/rebuy/edit/:id',
        component: () => import('views/finance/rebuy/add/index.vue')
    },
    {
        name: '老用户换购详情',
        code: 'finance_rebuy',
        meta: {
            auth: 'finance_rebuy_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '老用户换购', path: '/finance/rebuy' },
                { label: '老用户换购详情' }
            ]
        },
        path: '/finance/rebuy/detail/:id',
        component: () => import('views/finance/rebuy/detail/index.vue')
    },
    {
        name: '渠道管理',
        code: 'promote_channel',
        meta: { bread: [{ label: '推广管理', icon: 'read' }, { label: '渠道管理' }] },
        path: '/promote/channel',
        component: () => import('views/promote/channel/index.vue')
    },
    {
        name: '花呗分期',
        code: 'finance_credit_pay',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '花呗分期' }]
        },
        path: '/finance/credit-pay',
        component: () => import('views/finance/credit-pay/index.vue')
    },
    {
        name: '新建花呗分期',
        code: 'finance_credit_pay',
        meta: {
            auth: 'finance_credit_pay_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '花呗分期', path: '/finance/credit-pay' },
                { label: '新建花呗分期' }
            ]
        },
        path: '/finance/credit-pay/add',
        component: () => import('views/finance/credit-pay/add/index.vue')
    },
    {
        name: '编辑花呗分期',
        code: 'finance_credit_pay',
        meta: {
            auth: 'finance_credit_pay_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '花呗分期', path: '/finance/credit-pay' },
                { label: '编辑花呗分期' }
            ]
        },
        path: '/finance/credit-pay/edit/:id',
        component: () => import('views/finance/credit-pay/add/index.vue')
    },
    {
        name: '花呗分期详情',
        code: 'finance_credit_pay',
        meta: {
            auth: 'finance_credit_pay_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '花呗分期', path: '/finance/credit-pay' },
                { label: '花呗分期详情' }
            ]
        },
        path: '/finance/credit-pay/detail/:id',
        component: () => import('views/finance/credit-pay/detail/index.vue')
    },
    {
        name: '花呗活动报表',
        code: 'finance_credit_pay',
        meta: {
            auth: 'finance_credit_pay_report',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '花呗分期', path: '/finance/credit-pay' },
                { label: '花呗活动报表' }
            ]
        },
        path: '/finance/credit-pay/report/:id',
        component: () => import('views/finance/credit-pay/report/index.vue')
    },
    {
        name: '新建渠道',
        code: 'promote_channel',
        meta: {
            auth: 'promote_channel_add',
            bread: [
                { label: '推广管理', icon: 'read' },
                { label: '渠道管理', icon: 'read', path: '/promote/channel' },
                { label: '新建渠道' }
            ]
        },
        path: '/promote/channel/add',
        component: () => import('views/promote/channel/add/index.vue')
    },
    {
        name: '编辑渠道',
        code: 'promote_channel',
        meta: {
            auth: 'promote_channel_edit',
            bread: [
                { label: '推广管理', icon: 'read' },
                { label: '渠道管理', icon: 'read', path: '/promote/channel' },
                { label: '编辑渠道' }
            ]
        },
        path: '/promote/channel/edit/:id',
        component: () => import('views/promote/channel/add/index.vue')
    },
    {
        name: '佣金结算',
        code: 'promote_commission',
        meta: { bread: [{ label: '推广管理', icon: 'read' }, { label: '佣金结算' }] },
        path: '/promote/commission',
        component: () => import('views/promote/commission')
    },
    {
        name: '结算详情',
        code: 'promote_commission',
        meta: {
            auth: 'promote_commission_detail',
            bread: [
                { label: '推广管理', icon: 'read' },
                { label: '佣金结算', path: '/promote/commission' },
                { label: '结算详情' }
            ]
        },
        path: '/promote/commission/detail/:id',
        component: () => import('views/promote/commission/detail/index.vue')
    },
    {
        name: '自定义页面',
        code: 'custom',
        meta: {
            bread: [{ label: '站点管理', icon: 'reconciliation' }, { label: '自定义页面' }]
        },
        path: '/station/custom',
        component: () => import('views/station/custom/index.vue')
    },
    {
        name: '自定义页面详情',
        code: 'custom',
        meta: {
            auth: 'custom_detail',
            bread: [
                { label: '站点管理', icon: 'reconciliation' },
                { label: '自定义页面', path: '/station/custom' },
                { label: '自定义页面详情' }
            ]
        },
        path: '/station/custom/detail/:id',
        component: () => import('views/station/custom/detail/index.vue')
    },
    {
        name: '新建自定义页面',
        code: 'custom',
        meta: {
            auth: 'custom_add',
            bread: [
                { label: '站点管理', icon: 'reconciliation' },
                { label: '自定义页面', path: '/station/custom' },
                { label: '新建自定义页面' }
            ]
        },
        path: '/station/custom/add',
        component: () => import('views/station/custom/add/index.vue')
    },
    {
        name: '编辑自定义页面',
        code: 'custom',
        meta: {
            auth: 'custom_edit',
            bread: [
                { label: '站点管理', icon: 'reconciliation' },
                { label: '自定义页面', path: '/station/custom' },
                { label: '编辑自定义页面' }
            ]
        },
        path: '/station/custom/edit/:id',
        component: () => import('views/station/custom/add/index.vue')
    },
    {
        name: '复制自定义页面',
        code: 'custom',
        meta: {
            auth: 'custom_copy',
            bread: [
                { label: '站点管理', icon: 'reconciliation' },
                { label: '自定义页面', path: '/station/custom' },
                { label: '编辑自定义页面' }
            ]
        },
        path: '/station/custom/copy/:id',
        component: () => import('views/station/custom/add/index.vue')
    },
    {
        name: 'APP自定义页面',
        code: 'custom_app',
        meta: {
            bread: [{ label: 'APP自定义页面' }]
        },
        path: '/station/custom-app',
        component: () => import('views/station/custom-app/index.vue')
    },
    {
        name: '页面详情',
        code: 'custom_app',
        meta: {
            // auth: 'custom_app_detail',
            bread: [
                { label: 'APP自定义页面', path: '/station/custom' },
                { label: '页面详情' }
            ]
        },
        path: '/station/custom-app/detail/:id',
        component: () => import('views/station/custom-app/detail/index.vue')
    },
    {
        name: '新建页面',
        code: 'custom_app',
        meta: {
            // auth: 'custom_app_add',
            bread: [
                { label: 'APP自定义页面', path: '/station/custom-app' },
                { label: '新建页面' }
            ]
        },
        path: '/station/custom-app/add',
        component: () => import('views/station/custom-app/add/index.vue')
    },
    {
        name: '编辑页面',
        code: 'custom_app',
        meta: {
            // auth: 'custom_app_edit',
            bread: [
                { label: 'APP自定义页面', path: '/station/custom-app' },
                { label: '编辑页面' }
            ]
        },
        path: '/station/custom-app/edit/:id',
        component: () => import('views/station/custom-app/add/index.vue')
    },
    {
        name: '站点配置',
        code: 'station_config',
        meta: {
            bread: [{ label: '站点管理', icon: 'reconciliation' }, { label: '站点配置' }]
        },
        path: '/station/configuration',
        component: () => import('views/station/configuration/index.vue')
    },
    // {
    //     name: '站点装修',
    //     code: 'fitment',
    //     meta: {
    //         bread: [{ label: '站点管理', icon: 'reconciliation' }, { label: '站点装修' }]
    //     },
    //     path: '/station/fitment',
    //     component: () => import('views/station/fitment/index.vue')
    // },
    // {
    //     name: '站点装修编辑',
    //     code: 'fitment',
    //     meta: {
    //         auth: 'site_fitment',
    //         bread: [
    //             { label: '站点管理', icon: 'reconciliation' },
    //             { label: '站点装修', path: '/station/fitment' },
    //             { label: '编辑' }
    //         ]
    //     },
    //     path: '/station/fitment/edit/:id',
    //     component: () => import('views/station/fitment/edit/index.vue')
    // },
    // {
    //     name: '企业购管理',
    //     code: 'company_shopping',
    //     meta: { bread: [{ label: '企业购管理', icon: 'company_shopping' }] },
    //     path: '/company',
    //     component: () => import('views/company/index.vue')
    // },
    // {
    //     name: '添加企业',
    //     code: 'company_shopping',
    //     meta: {
    //         auth: 'company_shopping_add',
    //         bread: [{ label: '企业购管理', icon: 'company_shopping', path: '/company' }, { label: '添加企业' }]
    //     },
    //     path: '/company/add',
    //     component: () => import('views/company/add/index.vue')
    // },
    // {
    //     name: '编辑企业',
    //     code: 'product_list',
    //     meta: {
    //         auth: 'company_shopping_edit',
    //         bread: [{ label: '企业购管理', icon: 'company_shopping', path: '/company' }, { label: '编辑企业' }]
    //     },
    //     path: '/company/edit/:id',
    //     component: () => import('views/company/add/index.vue')
    // },
    {
        name: '定制页面',
        code: 'station_pages',
        meta: {
            bread: [{ label: '站点管理', icon: 'reconciliation' }, { label: '定制页面' }]
        },
        path: '/station/pages',
        component: () => import('views/station/pages/index.vue')
    },
    {
        name: '菜单配置',
        code: 'menu_config',
        meta: {
            bread: [{ label: '菜单配置', icon: 'profile-outlined' }]
        },
        path: '/menu/dev/config',
        component: () => import('views/menu/index.vue')
    },
    {
        name: '资源位',
        code: 'station_resource',
        meta: {
            bread: [{ label: '站点管理', icon: 'company_shopping' }, { label: '资源位' }]
        },
        path: '/station/resource',
        component: () => import('views/station/resource/index.vue')
    },
    {
        name: '新建资源位',
        code: 'station_resource',
        meta: {
            auth: 'resource_add',
            bread: [
                { label: '站点管理', icon: 'company_shopping' },
                { label: '资源位', path: '/station/resource' },
                { label: '新建资源位' }
            ]
        },
        path: '/station/resource/add',
        component: () => import('views/station/resource/add/index.vue')
    },
    {
        name: '编辑资源位',
        code: 'station_resource',
        meta: {
            auth: 'resource_edit',
            bread: [
                { label: '站点管理', icon: 'company_shopping' },
                { label: '资源位', path: '/station/resource' },
                { label: '编辑资源位' }
            ]
        },
        path: '/station/resource/edit/:id',
        component: () => import('views/station/resource/add/index.vue')
    },
    {
        name: '设置资源位图片',
        code: 'station_resource',
        meta: {
            auth: 'resource_setimg',
            bread: [
                { label: '站点管理', icon: 'company_shopping' },
                { label: '资源位', path: '/station/resource' },
                { label: '设置图片' }
            ]
        },
        path: '/station/resource/image/:id',
        component: () => import('views/station/resource/set-image/index.vue')
    },
    {
        name: '素材库',
        code: 'station_material',
        meta: {
            bread: [{ label: '站点管理', icon: 'company_shopping' }, { label: '素材库' }]
        },
        path: '/station/material',
        component: () => import('views/station/material/index.vue')
    },
    {
        name: '运营资源位',
        code: 'station_resource_app',
        meta: {
            bread: [{ label: '站点管理', icon: 'company_shopping' }, { label: '运营资源位' }]
        },
        path: '/station/resource-app',
        component: () => import('views/station/resource-app/index.vue')
    },
    {
        name: '配置APP资源位',
        code: 'station_resource_app',
        meta: {
            bread: [{ label: '站点管理', icon: 'company_shopping' }, { label: '配置APP资源位' }]
        },
        path: '/station/resource-app/setting/:id',
        component: () => import('views/station/resource-app/setting/index.vue')
    },
    {
        name: '售后单管理',
        code: 'order_after_sales',
        meta: {
            bread: [{ label: '订单管理', icon: 'bars' }, { label: '售后单管理' }]
        },
        path: '/order/after-sales',
        component: () => import('views/order/after-sales/index.vue')
    },
    {
        name: '售后单详情',
        code: 'order_after_sales',
        meta: {
            auth: 'order_after_sales_detail',
            bread: [
                { label: '订单管理', icon: 'bars' },
                { label: '售后单管理', path: '/order/after-sales' },
                { label: '售后单详情' }
            ]
        },
        path: '/order/after-sales/detail/:id',
        component: () => import('views/order/after-sales/detail/index.vue')
    },
    {
        name: '评价管理',
        code: 'product_comment',
        meta: {
            bread: [{ label: '商品管理', icon: 'shopping' }, { label: '评价管理' }]
        },
        path: '/product/comment',
        component: () => import('views/product/comment/index.vue')
    },
    {
        name: '前台分类',
        code: 'product_category',
        meta: {
            bread: [{ label: '商品管理', icon: 'shopping' }, { label: '前台分类' }]
        },
        path: '/product/category',
        component: () => import('views/product/category/index.vue')
    },
    {
        name: '买赠/送',
        code: 'finance_buy-gifts',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '买赠/送' }]
        },
        path: '/finance/buy-gifts',
        component: () => import('views/finance/buy-gifts/index.vue')
    },
    {
        name: '新建买赠',
        code: 'finance_buy-gifts',
        meta: {
            auth: 'buy_gifts_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '买赠/送', path: '/finance/buy-gifts' },
                { label: '新建买赠' }
            ]
        },
        path: '/finance/buy-gifts/add',
        component: () => import('views/finance/buy-gifts/add/index.vue')
    },
    {
        name: '编辑买赠',
        code: 'finance_buy-gifts',
        meta: {
            auth: 'buy_gifts_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '买赠/送', path: '/finance/buy-gifts' },
                { label: '编辑买赠' }
            ]
        },
        path: '/finance/buy-gifts/edit/:id',
        component: () => import('views/finance/buy-gifts/add/index.vue')
    },
    {
        name: '云鲸鲸喜',
        code: 'surprise',
        meta: { bread: [{ label: '云鲸鲸喜', icon: 'smile' }] },
        path: '/surprise',
        component: () => import('views/surprise/index.vue')
    },
    {
        name: '云鲸鲸喜/新建',
        code: 'surprise',
        meta: {
            auth: 'surprise_add',
            bread: [{ label: '云鲸鲸喜', icon: 'smile' }, { label: '云鲸鲸喜/新建' }]
        },
        path: '/surprise/add',
        component: () => import('views/surprise/add/index.vue')
    },
    {
        name: '云鲸鲸喜/编辑',
        code: 'surprise',
        meta: {
            auth: 'surprise_edit',
            bread: [{ label: '云鲸鲸喜', icon: 'smile' }, { label: '云鲸鲸喜/编辑' }]
        },
        path: '/surprise/edit/:id',
        component: () => import('views/surprise/add/index.vue')
    },
    {
        name: '鲸喜绑定列表',
        code: 'surprise',
        meta: {
            auth: 'surprise_bind_list',
            bread: [{ label: '云鲸鲸喜', icon: 'smile' }, { label: '鲸喜绑定列表' }]
        },
        path: '/surprise/bind-list/:id',
        component: () => import('views/surprise/bind-list/index.vue')
    },
    {
        name: '未绑定鲸喜列表',
        code: 'surprise',
        meta: {
            auth: 'surprise_unbind_list',
            bread: [{ label: '云鲸鲸喜', icon: 'smile' }, { label: '未绑定鲸喜列表' }]
        },
        path: '/surprise/unbind-list/:id',
        component: () => import('views/surprise/unbind-list/index.vue')
    },
    {
        name: '活动消息',
        code: 'news',
        meta: { bread: [{ label: '活动消息', icon: 'sound' }] },
        path: '/news',
        component: () => import('views/news/index.vue')
    },
    {
        name: '活动消息/新建',
        code: 'news',
        meta: {
            auth: 'news_add',
            bread: [{ label: '活动消息', icon: 'sound' }, { label: '活动消息/新建' }]
        },
        path: '/news/add',
        component: () => import('views/news/add/index.vue')
    },
    {
        name: '活动消息/编辑',
        code: 'news',
        meta: {
            auth: 'news_edit',
            bread: [{ label: '活动消息', icon: 'sound' }, { label: '活动消息/编辑' }]
        },
        path: '/news/edit/:id',
        component: () => import('views/news/add/index.vue')
    },
    {
        name: '查看活动消息',
        code: 'news',
        meta: {
            auth: 'news_detail',
            bread: [{ label: '活动消息', icon: 'sound' }, { label: '查看活动消息' }]
        },
        path: '/news/detail/:id',
        component: () => import('views/news/detail/index.vue')
    },
    {
        name: '服务通知',
        code: 'notify',
        meta: { bread: [{ label: '服务通知', icon: 'sound' }] },
        path: '/notify',
        component: () => import('views/notify/index.vue')
    },
    {
        name: '服务通知/新建',
        code: 'notify',
        meta: {
            auth: 'notify_add',
            bread: [{ label: '服务通知', icon: 'sound' }, { label: '服务通知/新建' }]
        },
        path: '/notify/add',
        component: () => import('views/notify/add/index.vue')
    },
    {
        name: '服务通知/编辑',
        code: 'notify',
        meta: {
            auth: 'notify_edit',
            bread: [{ label: '服务通知', icon: 'sound' }, { label: '服务通知/编辑' }]
        },
        path: '/notify/edit/:id',
        component: () => import('views/notify/add/index.vue')
    },
    {
        name: '查看详情',
        code: 'notify',
        meta: {
            auth: 'notify_detail',
            bread: [{ label: '服务通知', icon: 'sound' }, { label: '查看详情' }]
        },
        path: '/notify/detail/:id',
        component: () => import('views/notify/detail/index.vue')
    },
    {
        name: '未领取鲸喜列表',
        code: 'surprise',
        meta: {
            auth: 'surprise_unreceive_list',
            bread: [{ label: '云鲸鲸喜', icon: 'smile' }, { label: '未领取鲸喜列表' }]
        },
        path: '/surprise/unreceive-list/:id',
        component: () => import('views/surprise/unreceive-list/index.vue')
    },
    {
        name: '推荐有礼',
        code: 'finance_old_with_new',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '推荐有礼' }]
        },
        path: '/finance/old-with-new',
        component: () => import('views/finance/old-with-new/index.vue')
    },
    {
        name: '推荐有礼新建',
        code: 'finance_old_with_new',
        meta: {
            auth: 'finance_old_with_new_add',
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '推荐有礼新建' }]
        },
        path: '/finance/old-with-new/add',
        component: () => import('views/finance/old-with-new/add/index.vue')
    },
    {
        name: '推荐有礼编辑',
        code: 'finance_old_with_new',
        meta: {
            auth: 'finance_old_with_new_edit',
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '推荐有礼编辑' }]
        },
        path: '/finance/old-with-new/edit/:id',
        component: () => import('views/finance/old-with-new/add/index.vue')
    },
    {
        name: '推荐有礼详情',
        code: 'finance_old_with_new',
        meta: {
            auth: 'finance_old_with_new_detail',
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '推荐有礼详情' }]
        },
        path: '/finance/old-with-new/detail/:id',
        component: () => import('views/finance/old-with-new/detail/index.vue')
    },
    {
        name: '订单记录',
        code: 'finance_old_with_new',
        meta: {
            auth: 'finance_old_with_new_data',
            bread: [{ label: '推荐有礼', icon: 'tags' }, { label: '订单记录' }]
        },
        path: '/finance/old-with-new/data/:id',
        component: () => import('views/finance/old-with-new/data/index.vue')
    },
    {
        name: '数据总览',
        code: 'finance_old_with_new',
        meta: {
            auth: 'finance_old_with_new_analyze',
            bread: [{ label: '推荐有礼', icon: 'tags' }, { label: '数据总览' }]
        },
        path: '/finance/old-with-new/analyze/:id',
        component: () => import('views/finance/old-with-new/analyze/index.vue')
    },
    {
        name: '分享记录',
        code: 'finance_old_with_new',
        meta: {
            auth: 'finance_old_with_new_share',
            bread: [{ label: '推荐有礼', icon: 'tags' }, { label: '分享记录' }]
        },
        path: '/finance/old-with-new/share/:id',
        component: () => import('views/finance/old-with-new/share/index.vue')
    },
    // {
    //     name: '查看已校验老用户清单',
    //     code: 'finance_old_with_new',
    //     meta: {
    //         auth: 'finance_old_with_new_oldNum',
    //         bread: [{ label: '老带新', icon: 'tags' }, { label: '查看已校验老用户清单' }]
    //     },
    //     path: '/finance/old-with-new/old-user',
    //     component: () => import('views/finance/old-with-new/old-user/index.vue')
    // },
    {
        name: 'APP功能开关',
        code: 'switch',
        meta: {
            bread: [{ label: 'APP功能开关', icon: 'control' }]
        },
        path: '/switch',
        component: () => import('views/switch/index.vue')
    },
    {
        name: '订单概览',
        code: 'analyze_report',
        meta: {
            bread: [{ label: '数据分析', icon: 'bar-chart' }, { label: '订单概览' }]
        },
        path: '/analyze/report',
        component: () => import('views/analyze/report/index.vue')
    },
    {
        name: '活动数据链路追踪',
        code: 'analyze_trace',
        meta: {
            bread: [
                { label: '数据分析', icon: 'bar-chart' },
                { label: '活动数据链路追踪' }
            ]
        },
        path: '/analyze/trace',
        component: () => import('views/analyze/trace/index.vue')
    },
    {
        name: '新建数据链路追踪',
        code: 'analyze_trace',
        meta: {
            auth: 'analyze_trace_add',
            bread: [
                { label: '数据分析', icon: 'bar-chart' },
                { label: '活动数据链路追踪', path: '/analyze/trace' },
                { label: '新建数据链路追踪' }
            ]
        },
        path: '/analyze/trace/add',
        component: () => import('views/analyze/trace/add/index.vue')
    },
    {
        name: '编辑数据链路追踪',
        code: 'analyze_trace',
        meta: {
            auth: 'analyze_trace_edit',
            bread: [
                { label: '数据分析', icon: 'bar-chart' },
                { label: '活动数据链路追踪', path: '/analyze/trace' },
                { label: '编辑数据链路追踪' }
            ]
        },
        path: '/analyze/trace/edit/:id',
        component: () => import('views/analyze/trace/add/index.vue')
    },
    {
        name: '查看数据链路追踪',
        code: 'analyze_trace',
        meta: {
            auth: 'analyze_trace_detail',
            bread: [
                { label: '数据分析', icon: 'bar-chart' },
                { label: '活动数据链路追踪', path: '/analyze/trace' },
                { label: '查看数据链路追踪' }
            ]
        },
        path: '/analyze/trace/detail/:id',
        component: () => import('views/analyze/trace/detail/index.vue')
    },
    {
        name: '产研版报表',
        code: 'analyze_order',
        meta: {
            bread: [
                { label: '数据分析', icon: 'bar-chart' },
                { label: '产研版报表' }
            ]
        },
        path: '/analyze/order',
        component: () => import('views/analyze/order/index.vue')
    },
    {
        name: '营销版报表',
        code: 'analyze_order_new',
        meta: {
            bread: [
                { label: '数据分析', icon: 'bar-chart' },
                { label: '营销版报表' }
            ]
        },
        path: '/analyze/order-new',
        component: () => import('views/analyze/order-new/index.vue')
    },
    {
        name: '报表设置',
        code: 'analyze_order_new',
        meta: {
            auth: 'analyze_order_set',
            bread: [
                { label: '数据分析', icon: 'bar-chart' },
                { label: '营销版报表', path: '/analyze/order-new' },
                { label: '报表设置' }
            ]
        },
        path: '/analyze/order-set',
        component: () => import('views/analyze/order-set/index.vue')
    },
    {
        name: '新品试用',
        code: 'finance_trial',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '新品试用' }]
        },
        path: '/finance/trial',
        component: () => import('views/finance/trial/index.vue')
    },
    {
        name: '新建新品试用',
        code: 'finance_trial',
        meta: {
            auth: 'finance_trial_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '新品试用', path: '/finance/trial' },
                { label: '新建新品试用' }
            ]
        },
        path: '/finance/trial/add',
        component: () => import('views/finance/trial/add/index.vue')
    },
    {
        name: '编辑新品试用',
        code: 'finance_trial',
        meta: {
            auth: 'finance_trial_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '新品试用', path: '/finance/trial' },
                { label: '编辑新品试用' }
            ]
        },
        path: '/finance/trial/edit/:id',
        component: () => import('views/finance/trial/add/index.vue')
    },
    {
        name: '复制新品试用',
        code: 'finance_trial',
        meta: {
            auth: 'finance_trial_copy',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '新品试用', path: '/finance/trial' },
                { label: '编辑新品试用' }
            ]
        },
        path: '/finance/trial/copy/:id',
        component: () => import('views/finance/trial/add/index.vue')
    },
    {
        name: '查看新品试用',
        code: 'finance_trial',
        meta: {
            auth: 'finance_trial_detail',
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '查看新品试用' }]
        },
        path: '/finance/trial/detail/:id',
        component: () => import('views/finance/trial/detail/index.vue')
    },
    {
        name: '报名用户',
        code: 'finance_trial',
        meta: {
            auth: 'finance_trial_user',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '新品试用', path: '/finance/trial' },
                { label: '报名用户' }
            ]
        },
        path: '/finance/trial/trial-user/:id',
        component: () => import('views/finance/trial/trial-user/index.vue')
    },
    {
        name: '问卷管理',
        code: 'content_questionnaire',
        meta: {
            bread: [{ label: '内容管理', icon: 'layout' }, { label: '问卷管理' }]
        },
        path: '/content/questionnaire',
        component: () => import('views/content/questionnaire/index.vue')
    },
    {
        name: '问卷查看',
        code: 'content_questionnaire',
        meta: {
            auth: 'content_questionnaire_detail',
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '问卷管理', path: '/content/questionnaire' },
                { label: '问卷查看' }
            ]
        },
        path: '/content/questionnaire/detail/:id',
        component: () => import('views/content/questionnaire/detail/index.vue')
    },
    {
        name: '试用报告管理',
        code: 'content_report',
        meta: {
            bread: [{ label: '内容管理', icon: 'layout' }, { label: '试用报告管理' }]
        },
        path: '/content/report',
        component: () => import('views/content/report/index.vue')
    },
    {
        name: '上传试用报告',
        code: 'content_report',
        meta: {
            auth: 'content_report_add',
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '试用报告管理', path: '/content/report' },
                { label: '上传试用报告' }
            ]
        },
        path: '/content/report/add',
        component: () => import('views/content/report/add/index.vue')
    },
    {
        name: '查看报告',
        code: 'content_report',
        meta: {
            auth: 'content_report_detail',
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '试用报告管理', path: '/content/report' },
                { label: '查看报告' }
            ]
        },
        path: '/content/report/detail/:id',
        component: () => import('views/content/report/detail/index.vue')
    },
    {
        name: '标签管理',
        code: 'product_comment',
        meta: {
            auth: 'product_comment_label',
            bread: [
                { label: '商品管理', icon: 'shopping' },
                { label: '评价管理', path: '/product/comment' },
                { label: '标签管理' }
            ]
        },
        path: '/product/comment/label',
        component: () => import('views/product/comment/label/index.vue')
    },
    {
        name: '活动计划管理',
        code: 'activity_plan',
        meta: {
            bread: [{ label: '活动系统', icon: 'sound' }, { label: '活动计划管理' }]
        },
        path: '/activity/plan',
        component: () => import('views/activity/plan/index.vue')
    },
    {
        name: '新建活动计划',
        code: 'activity_plan',
        meta: {
            auth: 'activity_plan_add',
            bread: [{ label: '活动系统', icon: 'sound' }, { label: '新建活动计划' }]
        },
        path: '/activity/plan/add',
        component: () => import('views/activity/plan/add/index.vue')
    },
    {
        name: '编辑活动计划',
        code: 'activity_plan',
        meta: {
            auth: 'activity_plan_edit',
            bread: [{ label: '活动系统', icon: 'sound' }, { label: '编辑活动计划' }]
        },
        path: '/activity/plan/edit/:id',
        component: () => import('views/activity/plan/add/index.vue')
    },
    {
        name: '查看活动计划',
        code: 'activity_plan',
        meta: {
            auth: 'activity_plan_detail',
            bread: [{ label: '活动系统', icon: 'sound' }, { label: '查看活动计划' }]
        },
        path: '/activity/plan/detail/:id',
        component: () => import('views/activity/plan/detail/index.vue')
    },
    {
        name: '活动数据详情',
        code: 'activity_plan',
        meta: {
            auth: 'activity_data_detail',
            bread: [{ label: '活动系统', icon: 'sound' }, { label: '新建活动计划' }]
        },
        path: '/activity/plan/data/:id',
        component: () => import('views/activity/plan/data/index.vue')
    },
    {
        name: '定金预售',
        code: 'finance_deposit',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '定金预售' }]
        },
        path: '/finance/deposit',
        component: () => import('views/finance/deposit/index.vue')
    },
    {
        name: '新建定金预售',
        code: 'finance_deposit',
        meta: {
            auth: 'finance_deposit_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '定金预售', path: '/finance/deposit' },
                { label: '新建定金预售' }
            ]
        },
        path: '/finance/deposit/add',
        component: () => import('views/finance/deposit/add/index.vue')
    },
    {
        name: '编辑定金预售',
        code: 'finance_deposit',
        meta: {
            auth: 'finance_deposit_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '定金预售', path: '/finance/deposit' },
                { label: '编辑定金预售' }
            ]
        },
        path: '/finance/deposit/edit/:id',
        component: () => import('views/finance/deposit/add/index.vue')
    },
    {
        name: '定金预售详情',
        code: 'finance_deposit',
        meta: {
            auth: 'finance_deposit_detail',
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '定金预售详情' }]
        },
        path: 'finance/deposit/detail/:id',
        component: () => import('views/finance/deposit/detail/index.vue')
    },
    {
        name: '主题管理',
        code: 'skin_theme',
        meta: {
            bread: [{ label: '主题皮肤', icon: 'skin' }, { label: '主题管理' }]
        },
        path: '/skin/theme',
        component: () => import('views/skin/theme/index.vue')
    },
    {
        name: '新建主题皮肤',
        code: 'skin_theme',
        meta: {
            auth: 'skin_theme_add',
            bread: [{ label: '主题皮肤', icon: 'skin' }, { label: '新建主题皮肤' }]
        },
        path: '/skin/theme/add',
        component: () => import('views/skin/theme/add/index.vue')
    },
    {
        name: '编辑主题皮肤',
        code: 'skin_theme',
        meta: {
            auth: 'skin_theme_edit',
            bread: [{ label: '主题皮肤', icon: 'skin' }, { label: '编辑主题皮肤' }]
        },
        path: '/skin/theme/edit/:id',
        component: () => import('views/skin/theme/add/index.vue')
    },
    {
        name: '覆盖',
        code: 'activity_plan',
        meta: {
            auth: 'activity_plan_cover',
            bread: [{ label: '活动系统', icon: 'sound' }, { label: '覆盖' }]
        },
        path: '/activity/plan/cover/:id',
        component: () => import('views/activity/plan/cover/index.vue')
    },
    {
        name: '页面装修',
        code: 'station_home',
        meta: {
            bread: [{ label: '站点管理', icon: 'reconciliation' }, { label: '页面装修' }]
        },
        path: '/station/page-layout',
        component: () => import('views/station/page-layout/index.vue')
    },
    {
        name: '新建装修',
        code: 'station_home',
        meta: {
            auth: 'station_home_add',
            bread: [
                { label: '站点管理', icon: 'reconciliation' },
                { label: '页面装修', path: '/station/page-layout' },
                { label: '新建装修' }
            ]
        },
        path: '/station/page-layout/add',
        component: () => import('views/station/page-layout/add/index.vue')
    },
    {
        name: '编辑装修',
        code: 'station_home',
        meta: {
            auth: 'station_home_edit',
            bread: [
                { label: '站点管理', icon: 'reconciliation' },
                { label: '页面装修', path: '/station/page-layout' },
                { label: '编辑装修' }
            ]
        },
        path: '/station/page-layout/edit/:id',
        component: () => import('views/station/page-layout/add/index.vue')
    },
    {
        name: '配置页面-首页',
        code: 'station_home',
        meta: {
            auth: 'station_home_setting',
            bread: [{ label: '站点管理', icon: 'reconciliation' },
                { label: '页面装修', path: '/station/page-layout' },
                { label: '配置页面-首页' }
            ]
        },
        path: '/station/page-layout/setting/index/:id',
        component: () => import('views/station/page-layout/setting/index/index.vue')
    },
    {
        name: '配置页面-商品列表',
        code: 'station_home',
        meta: {
            auth: 'station_home_setting',
            bread: [{ label: '站点管理', icon: 'reconciliation' },
                { label: '页面装修', path: '/station/page-layout' },
                { label: '配置页面-商品列表' }
            ]
        },
        path: '/station/page-layout/setting/product-list/:id',
        component: () => import('views/station/page-layout/setting/product-list/index.vue')
    },
    {
        name: '配置页面-活动聚合页',
        code: 'station_home',
        meta: {
            auth: 'station_home_setting',
            bread: [{ label: '站点管理', icon: 'reconciliation' },
                { label: '页面装修', path: '/station/page-layout' },
                { label: '配置页面-活动聚合页' }
            ]
        },
        path: '/station/page-layout/setting/activity-group/:id',
        component: () => import('views/station/page-layout/setting/activity-group/index.vue')
    },
    {
        name: '配置页面-活动聚合页2.0',
        code: 'station_home',
        meta: {
            auth: 'station_home_setting',
            bread: [{ label: '站点管理', icon: 'reconciliation' },
                { label: '页面装修', path: '/station/page-layout' },
                { label: '配置页面-活动聚合页2.0' }
            ]
        },
        path: '/station/page-layout/setting/activity-all/:id',
        component: () => import('views/station/page-layout/setting/activity-all/index.vue')
    },
    {
        name: '配置页面-活动聚合页-以旧换新',
        code: 'station_home',
        meta: {
            auth: 'station_home_setting',
            bread: [{ label: '站点管理', icon: 'reconciliation' },
                { label: '页面装修', path: '/station/page-layout' },
                { label: '配置页面-活动聚合页-以旧换新' }
            ]
        },
        path: '/station/page-layout/setting/activity-renew/:id',
        component: () => import('views/station/page-layout/setting/activity-renew/index.vue')
    },
    {
        name: '页面配置',
        code: 'station_home',
        meta: {
            auth: 'station_home_setting',
            bread: [{ label: '站点管理', icon: 'reconciliation' },
                { label: '页面装修', path: '/station/page-layout' },
                { label: '页面配置' }
            ]
        },
        path: '/station/page-layout/setting/page-config/:id',
        component: () => import('views/station/page-layout/setting/page-config/index.vue')
    },
    {
        name: '晒单礼',
        code: 'finance_posting',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '晒单礼' }]
        },
        path: '/finance/posting',
        component: () => import('views/finance/posting/index.vue')
    },
    {
        name: '新建晒单礼',
        code: 'finance_posting',
        meta: {
            auth: 'finance_posting_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '晒单礼', path: '/finance/posting' },
                { label: '新建晒单礼' }
            ]
        },
        path: '/finance/posting/add',
        component: () => import('views/finance/posting/add/index.vue')
    },
    {
        name: '编辑晒单礼',
        code: 'finance_posting',
        meta: {
            auth: 'finance_posting_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '晒单礼', path: '/finance/posting' },
                { label: '编辑晒单礼' }
            ]
        },
        path: '/finance/posting/edit/:id',
        component: () => import('views/finance/posting/add/index.vue')
    },
    {
        name: '复制晒单礼',
        code: 'finance_posting',
        meta: {
            auth: 'finance_posting_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '晒单礼', path: '/finance/posting' },
                { label: '编辑晒单礼' }
            ]
        },
        path: '/finance/posting/copy/:id',
        component: () => import('views/finance/posting/add/index.vue')
    },
    {
        name: '晒单礼详情',
        code: 'finance_posting',
        meta: {
            auth: 'finance_posting_post_detail',
            bread: [{ label: '权益管理', icon: 'tags' },
                { label: '晒单礼', path: '/finance/posting' },
                { label: '晒单礼详情' }]
        },
        path: 'finance/posting/post-detail/:id',
        component: () => import('views/finance/posting/post-detail/index.vue')
    },
    {
        name: '晒单次数',
        code: 'finance_posting',
        meta: {
            auth: 'finance_posting_time',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '晒单礼', path: '/finance/posting' },
                { label: '晒单次数' }
            ]
        },
        path: '/finance/posting/post-time/:id',
        component: () => import('views/finance/posting/post-time/index.vue')
    },
    {
        name: '晒单人数',
        code: 'finance_posting',
        meta: {
            auth: 'finance_posting_user',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '晒单礼', path: '/finance/posting' },
                { label: '晒单人数' }
            ]
        },
        path: '/finance/posting/post-user/:id',
        component: () => import('views/finance/posting/post-user/index.vue')
    },
    {
        name: '晒单详情',
        code: 'finance_posting',
        meta: {
            auth: 'finance_posting_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '晒单礼', path: '/finance/posting' },
                { label: '晒单详情' }
            ]
        },
        path: '/finance/posting/detail/:id',
        component: () => import('views/finance/posting/detail/index.vue')
    },
    {
        name: '分享卡片设置',
        code: 'finance_share_card',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '分享卡片设置' }]
        },
        path: '/finance/share-card',
        component: () => import('views/finance/share-card/index.vue')
    },
    {
        name: '新建分享卡片',
        code: 'finance_share_card',
        meta: {
            auth: 'finance_share_card_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '分享卡片设置', path: '/finance/posting' },
                { label: '新建分享卡片' }
            ]
        },
        path: '/finance/share-card/add',
        component: () => import('views/finance/share-card/add/index.vue')
    },
    {
        name: '编辑分享卡片',
        code: 'finance_share_card',
        meta: {
            auth: 'finance_share_card_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '分享卡片设置', path: '/finance/posting' },
                { label: '编辑分享卡片' }
            ]
        },
        path: '/finance/share-card/edit/:id',
        component: () => import('views/finance/share-card/add/index.vue')
    },
    {
        name: '分享卡片详情',
        code: 'finance_share_card',
        meta: {
            auth: 'finance_share_card_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '分享卡片设置', path: '/finance/posting' },
                { label: '分享卡片详情' }
            ]
        },
        path: '/finance/share-card/detail/:id',
        component: () => import('views/finance/share-card/detail/index.vue')
    },
    {
        name: '购机礼',
        code: 'finance_purchase',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '购机礼' }]
        },
        path: '/finance/purchase',
        component: () => import('views/finance/purchase/index.vue')
    },
    {
        name: '新建购机礼',
        code: 'finance_purchase',
        meta: {
            auth: 'finance_purchase_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '购机礼', path: '/finance/purchase' },
                { label: '新建购机礼' }
            ]
        },
        path: '/finance/purchase/add',
        component: () => import('views/finance/purchase/add/index.vue')
    },
    {
        name: '编辑购机礼',
        code: 'finance_purchase',
        meta: {
            auth: 'finance_purchase_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '购机礼', path: '/finance/purchase' },
                { label: '编辑购机礼' }
            ]
        },
        path: '/finance/purchase/edit/:id',
        component: () => import('views/finance/purchase/add/index.vue')
    },
    {
        name: '购机用户',
        code: 'finance_purchase',
        meta: {
            auth: 'finance_purchase_user',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '购机礼', path: '/finance/purchase' },
                { label: '购机用户' }
            ]
        },
        path: '/finance/purchase/purchase-user/:id',
        component: () => import('views/finance/purchase/purchase-user/index.vue')
    },
    {
        name: '购机礼详情',
        code: 'finance_purchase',
        meta: {
            auth: 'finance_purchase_detail',
            bread: [{ label: '权益管理', icon: 'tags' },
                { label: '购机礼', path: '/finance/purchase' },
                { label: '购机礼详情' }]
        },
        path: 'finance/purchase/detail/:id',
        component: () => import('views/finance/purchase/detail/index.vue')
    },
    {
        name: '短链管理',
        code: 'analyze_short_url',
        meta: {
            bread: [{ label: '数据分析', icon: 'bar-chart' }, { label: '短链管理' }]
        },
        path: '/analyze/short-url',
        component: () => import('views/analyze/short-url/index.vue')
    },
    {
        name: '添加短链',
        code: 'analyze_short_url',
        meta: {
            auth: 'analyze_short_url_add',
            bread: [{ label: '数据分析', icon: 'bar-chart' },
                { label: '短链管理', path: '/analyze/short-url' },
                { label: '添加短链' }]
        },
        path: '/analyze/short-url/add',
        component: () => import('views/analyze/short-url/add/index.vue')
    },
    {
        name: '编辑短链',
        code: 'analyze_short_url',
        meta: {
            auth: 'analyze_short_url_edit',
            bread: [{ label: '数据分析', icon: 'bar-chart' },
                { label: '短链管理', path: '/analyze/short-url' },
                { label: '编辑短链' }]
        },
        path: '/analyze/short-url/edit/:id',
        component: () => import('views/analyze/short-url/add/index.vue')
    },
    {
        name: '查看短链',
        code: 'analyze_short_url',
        meta: {
            auth: 'analyze_short_url_detail',
            bread: [{ label: '数据分析', icon: 'bar-chart' },
                { label: '短链管理', path: '/analyze/short-url' },
                { label: '查看短链' }]
        },
        path: '/analyze/short-url/detail/:id',
        component: () => import('views/analyze/short-url/detail/index.vue')
    },
    {
        name: '内容标签管理',
        code: 'content_tag',
        meta: {
            bread: [{ label: '内容管理', icon: 'layout' },
                { label: '内容标签管理' }]
        },
        path: '/content/tag',
        component: () => import('views/content/tag/index.vue')
    },
    {
        name: '新建内容标签',
        code: 'content_tag',
        meta: {
            auth: 'content_tag_add',
            bread: [{ label: '内容管理', icon: 'layout' },
                { label: '内容标签管理', path: '/content/tag' },
                { label: '新建内容标签' }]
        },
        path: '/content/tag/add',
        component: () => import('views/content/tag/add/index.vue')
    },
    {
        name: '编辑内容标签',
        code: 'content_tag',
        meta: {
            auth: 'content_tag_edit',
            bread: [{ label: '内容管理', icon: 'layout' },
                { label: '内容标签管理', path: '/content/tag' },
                { label: '编辑内容标签' }]
        },
        path: '/content/tag/edit/:id',
        component: () => import('views/content/tag/add/index.vue')
    },
    {
        name: '内容标签详情',
        code: 'content_tag',
        meta: {
            auth: 'content_tag_detail',
            bread: [{ label: '内容管理', icon: 'layout' },
                { label: '内容标签管理', path: '/content/tag' },
                { label: '内容标签详情' }]
        },
        path: '/content/tag/detail/:id',
        component: () => import('views/content/tag/detail/index.vue')
    },
    {
        name: '前N有礼',
        code: 'finance_top_gift',
        meta: {
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '前N有礼' }
            ]
        },
        path: '/finance/top-gift',
        component: () => import('views/finance/top-gift/index.vue')
    },
    {
        name: '新建前N有礼',
        code: 'finance_top_gift',
        meta: {
            auth: 'top_gift_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '前N有礼', path: '/finance/top-gift' },
                { label: '新建前N有礼' }
            ]
        },
        path: '/finance/top-gift/add',
        component: () => import('views/finance/top-gift/add/index.vue')
    },
    {
        name: '编辑前N有礼',
        code: 'finance_top_gift',
        meta: {
            auth: 'top_gift_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '前N有礼', path: '/finance/top-gift' },
                { label: '编辑前N有礼' }
            ]
        },
        path: '/finance/top-gift/edit/:id',
        component: () => import('views/finance/top-gift/add/index.vue')
    },
    {
        name: '前N有礼详情',
        code: 'finance_top_gift',
        meta: {
            auth: 'top_gift_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '前N有礼', path: '/finance/top-gift' },
                { label: '前N有礼详情' }
            ]
        },
        path: '/finance/top-gift/detail/:id',
        component: () => import('views/finance/top-gift/detail/index.vue')
    },
    {
        name: '短信模板管理',
        code: 'base_message',
        meta: {
            bread: [{ label: '基础配置', icon: 'profile' }, { label: '短信模板管理' }]
        },
        path: '/base/message',
        component: () => import('views/base/message/index.vue')
    },
    {
        name: '添加短信模板',
        code: 'base_message',
        meta: {
            auth: 'base_message_add',
            bread: [{ label: '基础配置', icon: 'profile' },
                { label: '短信模板管理', path: '/base/message' },
                { label: '添加短信模板' }]
        },
        path: '/base/message/add',
        component: () => import('views/base/message/add/index.vue')
    },
    {
        name: '编辑短信模板',
        code: 'base_message',
        meta: {
            auth: 'base_message_edit',
            bread: [{ label: '基础配置', icon: 'profile' },
                { label: '短信模板管理', path: '/base/message' },
                { label: '编辑短信模板' }]
        },
        path: '/base/message/edit/:id',
        component: () => import('views/base/message/add/index.vue')
    },
    {
        name: '查看短信模板',
        code: 'base_message',
        meta: {
            auth: 'base_message_detail',
            bread: [{ label: '基础配置', icon: 'profile' },
                { label: '短信模板管理', path: '/base/message' },
                { label: '查看短信模板' }]
        },
        path: '/base/message/detail/:id',
        component: () => import('views/base/message/detail/index.vue')
    },
    {
        name: '设备资源位',
        code: 'station_device_resource',
        meta: {
            bread: [{ label: '站点管理', icon: 'company_shopping' }, { label: '设备资源位' }]
        },
        path: '/station/device-resource',
        component: () => import('views/station/device-resource/index.vue')
    },
    {
        name: '小店订单列表',
        code: 'channels_shop_order_list',
        meta: {
            bread: [{ label: '视频号小店', icon: 'wechat' }, { label: '小店订单列表' }]
        },
        path: '/channels-shop/order/list',
        component: () => import('views/channels-shop/order/list/index.vue')
    },
    {
        name: '小店订单详情',
        code: 'channels_shop_order_detail',
        meta: {
            auth: 'channels_shop_order_detail',
            bread: [
                { label: '视频号小店', icon: 'wechat' },
                { label: '小店订单列表', path: '/channels-shop/order/list' },
                { label: '小店订单详情' }
            ]
        },
        path: '/channels-shop/order/detail/:orderNo',
        component: () => import('views/channels-shop/order/list/detail/index.vue')
    },
    {
        name: '审核修改地址',
        code: 'channels_shop_review_address',
        meta: {
            auth: 'channels_shop_review_address',
            bread: [
                { label: '视频号小店', icon: 'wechat' },
                { label: '审核修改地址' }
            ]
        },
        path: '/channels-shop/order/review-address',
        component: () => import('views/channels-shop/order/review-address/index.vue')
    },
    {
        name: '预售活动报表',
        code: 'finance_deposit',
        meta: {
            auth: 'finance_deposit_report',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '定金预售', path: '/finance/deposit' },
                { label: '预售活动报表' }]
        },
        path: 'finance/deposit/report/:id',
        component: () => import('views/finance/deposit/report/index.vue')
    },
    {
        name: '耗材推荐购买',
        code: 'data_analyze_supplies',
        meta: {
            bread: [{ label: '用户运营数据分析', icon: 'line-chart' }, { label: '耗材推荐购买' }]
        },
        path: 'data-analyze/supplies',
        component: () => import('views/data-analyze/supplies/index.vue')
    },
    {
        name: 'SN权益模板',
        code: 'finance_renew',
        meta: {
            auth: 'finance_sn_equity',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew'  },
                { label: 'SN权益模板' }
            ]
        },
        path: '/finance/renew/sn-equity',
        component: () => import('views/finance/renew/sn-equity/index.vue')
    },
    {
        name: '新建SN权益模板',
        code: 'finance_sn_equity',
        meta: {
            auth: 'sn_equity_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: 'SN权益模板', path: '/finance/renew/sn-equity' },
                { label: '新建SN权益模板' }
            ]
        },
        path: '/finance/renew/sn-equity/add',
        component: () => import('views/finance/renew/sn-equity/add/index.vue')
    },
    {
        name: '编辑SN权益模板',
        code: 'finance_sn_equity',
        meta: {
            auth: 'sn_equity_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: 'SN权益模板', path: '/finance/renew/sn-equity' },
                { label: '编辑SN权益模板' }
            ]
        },
        path: '/finance/renew/sn-equity/edit/:id',
        component: () => import('views/finance/renew/sn-equity/add/index.vue')
    },
    {
        name: 'SN库详情',
        code: 'finance_renew_sn',
        meta: {
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: 'SN查询', path: '/finance/renew/sn-list' },
                { label: 'SN库详情' }
            ]
        },
        path: '/finance/renew/sn-list/detail/:id',
        component: () => import('views/finance/renew/sn-list/detail/index.vue')
    },
    {
        name: 'SN与用户绑定关系',
        code: 'finance_sn_relation',
        meta: {
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: 'SN与用户绑定关系' }
            ]
        },
        path: '/finance/sn-relation',
        component: () => import('views/finance/sn-relation/index.vue')
    },
    {
        name: '待审核人数',
        code: 'finance_posting',
        meta: {
            auth: 'finance_posting_review',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '晒单礼', path: '/finance/posting' },
                { label: '待审核人数' }
            ]
        },
        path: '/finance/posting/post-review/:id',
        component: () => import('views/finance/posting/post-review/index.vue')
    },
    {
        name: '审核失败人数',
        code: 'finance_posting',
        meta: {
            auth: 'finance_posting_fail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '晒单礼', path: '/finance/posting' },
                { label: '审核失败人数' }
            ]
        },
        path: '/finance/posting/post-fail/:id',
        component: () => import('views/finance/posting/post-fail/index.vue')
    },
    {
        name: '对账模块',
        code: 'reconciliation',
        meta: {
            bread: [{ label: '系统监控', icon: 'monitor' }, { label: '对账模块' }]
        },
        path: '/monitor/reconciliation',
        component: () => import('views/monitor/reconciliation/index.vue')
    },
    {
        name: '问卷星',
        code: 'content_star',
        meta: {
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '问卷星' }
            ]
        },
        path: '/content/survey-star',
        component: () => import('views/content/survey-star/index.vue')
    },
    {
        name: '新建问卷星',
        code: 'content_star',
        meta: {
            auth: 'content_star_add',
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '问卷星', path: '/content/survey-star' },
                { label: '新建问卷星' }
            ]
        },
        path: '/content/survey-star/add',
        component: () => import('views/content/survey-star/add/index.vue')
    },
    {
        name: '编辑问卷星',
        code: 'content_star',
        meta: {
            auth: 'content_star_edit',
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '问卷星', path: '/content/survey-star' },
                { label: '编辑问卷星' }
            ]
        },
        path: '/content/survey-star/edit/:id',
        component: () => import('views/content/survey-star/add/index.vue')
    },
    {
        name: '查看问卷星',
        code: 'content_star',
        meta: {
            auth: 'content_star_detail',
            bread: [
                { label: '内容管理', icon: 'layout' },
                { label: '问卷星', path: '/content/survey-star' },
                { label: '查看问卷星' }
            ]
        },
        path: '/content/survey-star/detail/:id',
        component: () => import('views/content/survey-star/detail/index.vue')
    },
    {
        name: '数据导出',
        code: 'analyze_data_output',
        meta: {
            bread: [
                { label: '数据分析', icon: 'bar-chart' },
                { label: '数据导出' }
            ]
        },
        path: '/analyze/data-output',
        component: () => import('views/analyze/data-output/index.vue')
    },
    {
        name: '参数配置',
        code: 'station_sql',
        meta: {
            bread: [{ label: '站点管理', icon: 'reconciliation' }, { label: '参数配置' }]
        },
        path: '/station/sql',
        component: () => import('views/station/sql/index.vue')
    },
    {
        name: '用户列表',
        code: 'cdp_user_list',
        meta: {
            bread: [
                { label: '用户管理', icon: 'user' },
                { label: '用户列表' }
            ]
        },
        path: '/cdp/user/list',
        component: () => import('views/cdp/user/list/index.vue')
    },
    {
        name: '用户管理-详情',
        code: 'cdp_user_list',
        meta: {
            bread: [
                { label: '用户管理', icon: 'user' },
                { label: '用户列表', path: '/cdp/user/detail' },
                { label: '用户详情' }
            ]
        },
        path: '/cdp/user/detail/:id',
        component: () => import('views/cdp/user/detail/index.vue')
    },
    {
        name: '标签列表',
        code: 'label',
        meta: {
            bread: [{ label: '标签管理', icon: 'reconciliation' }, { label: '标签列表' }]
        },
        path: '/label/list',
        component: () => import('views/label/list/index.vue')
    },
    {
        name: '标签详情',
        code: 'label',
        meta: {
            auth: 'label_detail',
            bread: [{ label: '标签管理', icon: 'reconciliation', path: '/label' }, { label: '标签详情' }]
        },
        path: '/label/list/detail',
        component: () => import('views/label/list/detail/index.vue')
    },
    {
        name: '权益保护登记',
        code: 'finance_insured',
        meta: {
            bread: [{ label: '权益管理', icon: 'tags' }, { label: '权益保护登记' }]
        },
        path: '/finance/insured',
        component: () => import('views/finance/insured/index.vue')
    },
    {
        name: '新建权益保护登记',
        code: 'finance_insured',
        meta: {
            auth: 'finance_insured_add',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '权益保护登记', path: '/finance/insured' },
                { label: '新建权益保护登记' }
            ]
        },
        path: '/finance/insured/add',
        component: () => import('views/finance/insured/add/index.vue')
    },
    {
        name: '编辑权益保护登记',
        code: 'finance_insured',
        meta: {
            auth: 'finance_insured_edit',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '权益保护登记', path: '/finance/insured' },
                { label: '编辑权益保护登记' }
            ]
        },
        path: '/finance/insured/edit/:id',
        component: () => import('views/finance/insured/add/index.vue')
    },
    {
        name: '权益保护登记用户',
        code: 'finance_insured',
        meta: {
            auth: 'finance_insured_user',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '权益保护登记', path: '/finance/insured' },
                { label: '权益保护登记用户' }
            ]
        },
        path: '/finance/insured/insured-user/:id',
        component: () => import('views/finance/insured/insured-user/index.vue')
    },
    {
        name: '权益保护详情',
        code: 'finance_insured',
        meta: {
            auth: 'finance_insured_detail',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '权益保护登记', path: '/finance/insured' },
                { label: '权益保护详情' }
            ]
        },
        path: '/finance/insured/detail-user/:id',
        component: () => import('views/finance/insured/detail-user/index.vue')
    },
    {
        name: '补录数据',
        code: 'finance_insured',
        meta: {
            auth: 'finance_insured_entry',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '权益保护登记', path: '/finance/insured' },
                { label: '补录数据' }
            ]
        },
        path: '/finance/insured/entry/:id',
        component: () => import('views/finance/insured/entry/index.vue')
    },
    {
        name: '特殊礼包用户',
        code: 'finance_insured',
        meta: {
            auth: 'finance_insured_user',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '权益保护登记', path: '/finance/insured' },
                { label: '特殊礼包用户' }
            ]
        },
        path: '/finance/insured/insured-cash/:id',
        component: () => import('views/finance/insured/insured-cash/index.vue')
    },
    {
        name: '耗材与包管理',
        code: 'supplies',
        meta: {
            bread: [{ label: '耗材管理', icon: 'fire' }, { label: '耗材与包管理' }]
        },
        path: '/supplies/list',
        component: () => import('views/supplies/list/index.vue')
    },
    {
        name: '耗材与包管理-新增耗材',
        code: 'supplies',
        meta: {
            auth: 'supplies_add',
            bread: [
                { label: '耗材管理', icon: 'fire' },
                { label: '耗材与包管理', path: '/supplies/list' },
                { label: '详情' }
            ]
        },
        path: '/supplies/list/add',
        component: () => import('views/supplies/list/add/index.vue')
    },
    {
        name: '耗材与包管理-编辑耗材',
        code: 'supplies',
        meta: {
            auth: 'supplies_edit',
            bread: [
                { label: '耗材管理', icon: 'fire' },
                { label: '耗材与包管理', path: '/supplies/list' },
                { label: '详情' }
            ]
        },
        path: '/supplies/list/edit/:id',
        component: () => import('views/supplies/list/add/index.vue')
    },
    {
        name: '耗材与包管理-详情',
        code: 'supplies',
        meta: {
            auth: 'supplies_detail',
            bread: [
                { label: '耗材管理', icon: 'fire' },
                { label: '耗材与包管理', path: '/supplies/list' },
                { label: '详情' }
            ]
        },
        path: '/supplies/list/detail/:id',
        component: () => import('views/supplies/list/detail/index.vue')
    },
    {
        name: '用户活动信息',
        code: 'finance_renew',
        meta: {
            auth: 'finance_renew_user',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew' },
                { label: '用户活动信息' }
            ]
        },
        path: '/finance/renew/renew-user/:id',
        component: () => import('views/finance/renew/renew-user/index.vue')
    },
    {
        name: '旧机入库验收',
        code: 'finance_renew',
        meta: {
            auth: 'finance_acceptance',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '以旧换新', path: '/finance/renew' },
                { label: '旧机入库验收' }
            ]
        },
        path: '/finance/renew/acceptance',
        component: () => import('views/finance/renew/acceptance/index.vue')
    },
    {
        name: '预约记录',
        code: 'analyze_reserve',
        meta: {
            bread: [{ label: '数据分析', icon: 'bar-chart' }, { label: '预约记录' }]
        },
        path: '/analyze/reserve',
        component: () => import('views/analyze/reserve/index.vue')
    },
    {
        name: '旧机回收记录',
        code: 'finance_trial',
        meta: {
            auth: 'finance_trial_recycle',
            bread: [
                { label: '权益管理', icon: 'tags' },
                { label: '新品试用', path: '/finance/trial' },
                { label: '旧机回收记录' }
            ]
        },
        path: '/finance/trial/recycle/:id',
        component: () => import('views/finance/trial/recycle/index.vue')
    },
];
