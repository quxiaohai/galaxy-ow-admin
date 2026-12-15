export default {
    // 登录
    login: {
        url: '/v1/auth/login',
        proxy: process.env.ADMIN
    },
    // 退出
    logout: {
        url: '/v1/auth/logout',
        proxy: process.env.ADMIN
    },
    // 页面模板列表
    templateList: {
        url: '/v1/page-templates',
        proxy: process.env.ADMIN
    },
    // 页面模板列表
    addTemplate: {
        url: '/v1/page-templates',
        proxy: process.env.ADMIN
    },
    // 获取页面模板
    getTemplate: {
        url: '/v1/page-templates/{id}',
        proxy: process.env.ADMIN
    },
    // 更新页面模板
    putTemplate: {
        url: '/v1/page-templates/{id}',
        proxy: process.env.ADMIN
    },
    // 文件上传
    fileUpload: {
        url: '/v1/files/upload',
        proxy: process.env.ADMIN
    },
    // 新闻列表
    newsList: {
        url: '/v1/news',
        proxy: process.env.ADMIN
    },
    // 新建新闻
    addNews: {
        url: '/v1/news',
        proxy: process.env.ADMIN
    },
    // 编辑新闻
    editNews: {
        url: '/v1/news/{id}',
        proxy: process.env.ADMIN
    },
    // 新闻详情
    newsInfo: {
        url: '/v1/news/{id}',
        proxy: process.env.ADMIN
    },
    // 新闻置顶
    newsPin: {
        url: '/v1/news/{id}/pin',
        proxy: process.env.ADMIN
    },
    // 菜单列表
    menuList: {
        url: '/v1/navs',
        proxy: process.env.ADMIN
    },
    // 菜单列表
    submenuList: {
        url: '/v1/navs/{id}/entries',
        proxy: process.env.ADMIN
    },
    // 子菜单详情
    submenuInfo: {
        url: '/v1/navs/{id}/entries/{cid}',
        proxy: process.env.ADMIN
    },
    // 新增子菜单
    addSubmenu: {
        url: '/v1/navs/{id}/entries',
        proxy: process.env.ADMIN
    },
    // 编辑子菜单
    editSubmenu: {
        url: '/v1/navs/{id}/entries/{cid}',
        proxy: process.env.ADMIN
    },
    // 联系我们
    contactList: {
        url: '/v1/inquiries',
        proxy: process.env.ADMIN
    },
    // 联系我们详情
    contactInfo: {
        url: '/v1/inquiries/{id}',
        proxy: process.env.ADMIN
    }
};
