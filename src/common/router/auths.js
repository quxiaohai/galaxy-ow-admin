export default [
    {
        name: '菜单管理',
        meta: {
            bread: [{ label: '菜单管理', icon: 'menu' }]
        },
        path: '/menu',
        component: () => import('views/menu/index.vue')
    },
    {
        name: '子菜单',
        meta: {
            bread: [{ label: '菜单管理', icon: 'menu', path: '/menu/submenu' }, { label: '子菜单' }]
        },
        path: '/menu/submenu/:id',
        component: () => import('views/menu/submenu/index.vue')
    },
    {
        name: '新建子菜单',
        meta: {
            bread: [
                { label: '菜单管理', icon: 'menu', path: '/menu/submenu' },
                { label: '子菜单' },
                { label: '新建子菜单' }
            ]
        },
        path: '/menu/submenu/add/:pid',
        component: () => import('views/menu/submenu/add/index.vue')
    },
    {
        name: '编辑子菜单',
        meta: {
            bread: [
                { label: '菜单管理', icon: 'menu', path: '/menu/submenu' },
                { label: '子菜单' },
                { label: '编辑子菜单' }
            ]
        },
        path: '/menu/submenu/edit/:pid/:id',
        component: () => import('views/menu/submenu/add/index.vue')
    },
    {
        name: '页面管理',
        meta: {
            bread: [{ label: '页面管理', icon: 'chrome' }]
        },
        path: '/station/page-layout',
        component: () => import('views/station/page-layout/index.vue')
    },
    {
        name: '新建页面',
        meta: {
            bread: [{ label: '页面管理', icon: 'chrome', path: '/station/page-layout' }, { label: '新建页面' }]
        },
        path: '/station/page-layout/add',
        component: () => import('views/station/page-layout/add/index.vue')
    },
    {
        name: '编辑页面',
        meta: {
            bread: [{ label: '页面管理', icon: 'chrome', path: '/station/page-layout' }, { label: '编辑页面' }]
        },
        path: '/station/page-layout/edit/:id',
        component: () => import('views/station/page-layout/add/index.vue')
    },
    {
        name: '配置页面-首页',
        meta: {
            bread: [{ label: '页面管理', icon: 'chrome', path: '/station/page-layout' }, { label: '配置页面-首页' }]
        },
        path: '/station/page-layout/setting/index/:id',
        component: () => import('views/station/page-layout/setting/index/index.vue')
    },
    {
        name: '配置页面-商品列表',
        meta: {
            bread: [{ label: '页面管理', path: '/station/page-layout' }, { label: '配置页面-商品列表' }]
        },
        path: '/station/page-layout/setting/product-list/:id',
        component: () => import('views/station/page-layout/setting/product-list/index.vue')
    },
    {
        name: '页面配置',
        meta: {
            bread: [{ label: '页面管理', path: '/station/page-layout' }, { label: '页面配置' }]
        },
        path: '/station/page-layout/setting/page-config/:id',
        component: () => import('views/station/page-layout/setting/page-config/index.vue')
    },
    {
        name: '新闻动态',
        meta: {
            bread: [{ label: '新闻动态', icon: 'instagram' }]
        },
        path: '/content/news',
        component: () => import('views/content/news/index.vue')
    },
    {
        name: '新建新闻',
        meta: {
            bread: [{ label: '新闻动态', icon: 'instagram', path: '/content/news' }, { label: '新建新闻' }]
        },
        path: '/content/news/add',
        component: () => import('views/content/news/add/index.vue')
    },
    {
        name: '编辑新闻',
        meta: {
            bread: [{ label: '新闻动态', icon: 'instagram', path: '/content/news' }, { label: '编辑新闻' }]
        },
        path: '/content/news/edit/:id',
        component: () => import('views/content/news/add/index.vue')
    },
    {
        name: '新闻详情',
        meta: {
            bread: [{ label: '新闻动态', icon: 'instagram', path: '/content/news' }, { label: '新闻详情' }]
        },
        path: '/content/news/detail/:id',
        component: () => import('views/content/news/detail/index.vue')
    },
    {
        name: '联系我们',
        meta: {
            bread: [{ label: '联系我们', icon: 'message' }]
        },
        path: '/contact-us',
        component: () => import('views/contact-us/index.vue')
    },
    {
        name: '联系我们详情',
        meta: {
            bread: [{ label: '联系我们', icon: 'message', path: '/contact-us' }, { label: '联系我们详情' }]
        },
        path: '/contact-us/detail/:id',
        component: () => import('views/contact-us/detail/index.vue')
    }
];
