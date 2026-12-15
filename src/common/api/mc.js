export default {
    // 自定义页面
    customList: {
        url: '/customPage/list',
        proxy: process.env.ADMIN
    },
    // 自定义页面全部
    customListAll: {
        url: '/customPage/listAll',
        proxy: process.env.ADMIN
    },
    // 自定义页面详情
    getCustomInfo: {
        url: '/customPage/get',
        proxy: process.env.ADMIN
    },
    // 自定义页面添加
    customAdd: {
        url: '/customPage/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 站点装修菜单
    fitmentMenu: {
        url: '/siteMenu/getByMenuType',
        proxy: process.env.ADMIN
    },
    // 站点装修菜单删除
    fitmentMenuDel: {
        url: '/siteMenu/deleteById',
        proxy: process.env.ADMIN
    },
    // 添加装修站点
    fitmentAdd: {
        url: '/siteMenu/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 站点装修菜单排序
    fitmentMenuSort: {
        url: '/siteMenu/sort',
        proxy: process.env.ADMIN
    },
    // 站点菜单详情
    fitmentMenuInfo: {
        url: '/siteMenu/getByMenuId',
        proxy: process.env.ADMIN
    },
    // 获取市，区
    getCityArea: {
        url: '/express/getCity',
        proxy: process.env.ADMIN
    },
    // 修改快递
    updateExpress: {
        url: '/order/updateOrderExpressNo',
        proxy: process.env.ADMIN
    },
    // 手动发货
    orderManualShipping: {
        url: '/order/shipping',
        proxy: process.env.ADMIN
    },
    // 手动取消发货
    orderManualCancel: {
        url: '/order/updateStatus',
        proxy: process.env.ADMIN
    },
    // 已开专票
    orderInvoiceMark: {
        url: '/invoice/manualAdd',
        proxy: process.env.ADMIN
    },
    // 查询定制页面
    getPageList: {
        url: '/siteConf/getPage',
        proxy: process.env.ADMIN
    },
    // 添加或者更新定制页面
    addOrUpdPage: {
        url: '/siteConf/addOrUpdatePage',
        proxy: process.env.ADMIN
    },
    // 获取全部页面
    getAllPage: {
        url: '/siteConf/getAllPage',
        proxy: process.env.ADMIN
    },
    // 菜单信息
    addMenu: {
        url: '/system/addMenu',
        proxy: process.env.ADMIN
    },
    addTestMenu: {
        url: '/system/addMenu',
        proxy: '/test_admin'
    },
    // 删除菜单
    delMenu: {
        url: '/system/delete',
        proxy: process.env.ADMIN
    },
    // 资源位列表
    resourceList: {
        url: '/resourcePosition/list',
        proxy: process.env.ADMIN
    },
    // 资源位添加编辑
    resourceAdd: {
        url: '/resourcePosition/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 资源位添加图片
    resourceAddImage: {
        url: '/resourcePosition/setImage',
        proxy: process.env.ADMIN
    },
    // 资源位图片信息
    resourceImageInfo: {
        url: '/resourcePosition/getImage',
        proxy: process.env.ADMIN
    },
    // 资源位基本信息
    resourceBaseInfo: {
        url: '/resourcePosition/get',
        proxy: process.env.ADMIN
    },
    // 限时折扣列表
    discountList: {
        url: '/discount/list',
        proxy: process.env.ADMIN
    },
    // 限时折扣详情
    discountInfo: {
        url: '/discount/get',
        proxy: process.env.ADMIN
    },
    // 限时折扣添加
    discountAdd: {
        url: '/discount/addOrUpdate',
        proxy: process.env.ADMIN
    },
    discountUpdateStatus: {
        url: '/discount/updateStatus',
        proxy: process.env.ADMIN
    },
    // 限时折扣标签
    discountTag: {
        url: '/discount/allTag',
        proxy: process.env.ADMIN
    },
    // 限时折扣活动报表
    getDiscountReport: {
        url: '/discount/getDiscountReport',
        proxy: process.env.ADMIN
    },
    // 查询限时折扣活动报表数据
    queryDiscountData: {
        url: '/discount/queryDiscountData',
        proxy: process.env.ADMIN
    },
    // 导出限时折扣预约记录
    exportSubscribeLog: {
        url: '/discount/exportSubscribeLog',
        proxy: process.env.ADMIN
    },
    // 限时折扣预约记录
    subscribeLogList: {
        url: '/discount/subscribeLogList',
        proxy: process.env.ADMIN
    },
    // 获取购物车数据
    shopCartList: {
        url: '/shoppingCart/list',
        proxy: process.env.ADMIN
    },
    // 以旧换新
    tradeInList: {
        url: '/cactivity/tradeIn/admin/list',
        proxy: process.env.ADMIN
    },
    // 以旧换新状态
    tradeInStatus: {
        url: '/cactivity/tradeIn/admin/updateStatus',
        proxy: process.env.ADMIN
    },
    // 换购更改状态
    rebuyStatus: {
        url: '/cactivity/exchangePurchase/updateStatus',
        proxy: process.env.ADMIN
    },
    // sn列表
    tradeSnList: {
        url: '/cactivity/tradeIn/admin/snList',
        proxy: process.env.ADMIN
    },
    // 绑定SN
    tradeRebindSn: {
        url: '/cactivity/tradeIn/admin/rebindSn',
        proxy: process.env.ADMIN
    },
    // SN列表导出
    tradeSnExport: `${process.env.ADMIN}/cactivity/tradeIn/admin/exportSn`,
    // 预约活动用户导出
    tradeReserveUserExport: `${process.env.ADMIN}/cactivity/tradeIn/admin/exportReserveUser`,
    // 预约用户列表
    tradeUserList: {
        url: '/cactivity/tradeIn/admin/reserveList',
        proxy: process.env.ADMIN
    },
    // 活动用户列表
    renewUserList: {
        url: '/cactivity/tradeIn/admin/userList',
        proxy: process.env.ADMIN
    },
    // 焕新四期新活动用户列表
    renewNewUserList: {
        url: '/cactivity/tradeIn/admin/userListV4',
        proxy: process.env.ADMIN
    },
    // 焕新四期旧机回收列表
    renewRecycleList: {
        url: '/cactivity/tradeIn/admin/listRecycleRecordV4',
        proxy: process.env.ADMIN
    },
    // 焕新新活动记录导出
    tradeReportExport: `${process.env.ADMIN}/cactivity/tradeIn/admin/exportRecordV4`,
    // 焕新回收记录导出
    tradeRecycleExport: `${process.env.ADMIN}/cactivity/tradeIn/admin/exportRecycleRecordV4`,
    // 以旧换新标记用户免回收
    tradeInMarkNoRecycle: {
        url: '/cactivity/tradeIn/admin/markUserNoRecycle',
        proxy: process.env.ADMIN
    },
    // 新焕新活动更改备注
    renewChangeRemarkV4: {
        url: '/cactivity/tradeIn/admin/updateRemarkV4',
        proxy: process.env.ADMIN
    },
    // 以旧换新活动新建
    tradeInAdd: {
        url: '/cactivity/tradeIn/admin/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 以旧换新，详情
    tradeInDetail: {
        url: '/cactivity/tradeIn/admin/get',
        proxy: process.env.ADMIN
    },
    // 店铺运费设置,新建
    shopExpressAdd: {
        url: '/express/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 店铺运费设置,详情
    shopExpressInfo: {
        url: '/express/getAll',
        proxy: process.env.ADMIN
    },
    /// 查询物流
    queryExpressInfo: {
        url: '/order/queryExpressInfo',
        proxy: process.env.ADMIN
    },
    /// 统计待处理售后单
    countPendingOrder: {
        url: '/afterSalesOrder/countPendingOrder',
        proxy: process.env.ADMIN
    },
    // 获取商品详情
    listBySerialNumbers: {
        url: '/product/listBySerialNumbers',
        proxy: process.env.ADMIN
    },
    // 获取图片地址
    getSingedUrl: {
        url: '/file/getSingedUrl',
        proxy: process.env.BASE
    },
    // 获取商品分类一级名称
    productTopType: {
        url: '/product/category/listPrimary',
        proxy: process.env.ADMIN
    },
    // 更新物流信息
    updateSaleExpress: {
        url: '/afterSalesOrder/updateExpress',
        proxy: process.env.ADMIN
    },
    // 限售区域模板
    salesAreaList: {
        url: '/product/salesRegionTemplate/list',
        proxy: process.env.ADMIN
    },
    // 新增限售区域模板
    saleAreaAdd: {
        url: '/product/salesRegionTemplate/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 获取限售区域详情
    saleAreaInfo: {
        url: '/product/salesRegionTemplate/getById',
        proxy: process.env.ADMIN
    },
    // 限售区域状态
    saleAreaStatus: {
        url: '/product/salesRegionTemplate/updateStatus',
        proxy: process.env.ADMIN
    },
    // 获取限售区域SKU
    getSaleAreaSku: {
        url: '/product/salesRegionTemplate/listSkuByTemplateId',
        proxy: process.env.ADMIN
    },
    // 关联商品
    saleAreaAddSku: {
        url: '/product/salesRegionTemplate/addSku',
        proxy: process.env.ADMIN
    },
    // 解除关联
    saleAreaDelSku: {
        url: '/product/salesRegionTemplate/removeSku',
        proxy: process.env.ADMIN
    },
    // 数据链路追踪列表
    getUtmList: {
        url: '/data/utm/list',
        proxy: process.env.ADMIN
    },
    // 数据链路追踪详情
    getUtmInfo: {
        url: '/data/utm/get',
        proxy: process.env.ADMIN
    },
    // 数据链路追踪新增
    utmAdd: {
        url: '/data/utm/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 多买多返列表
    buyReturnList: {
        url: '/buyMoreRewardMore/listByPage',
        proxy: process.env.ADMIN
    },
    // 多买多返新增
    buyReturnAdd: {
        url: '/buyMoreRewardMore/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 多买多返详情
    buyReturnInfo: {
        url: '/buyMoreRewardMore/get',
        proxy: process.env.ADMIN
    },
    // 多买多返禁用
    buyReturnStatus: {
        url: '/buyMoreRewardMore/updateStatus',
        proxy: process.env.ADMIN
    },
    // 多买多返活动数据
    buyReturnData: {
        url: '/buyMoreRewardMore/record',
        proxy: process.env.ADMIN
    },
    // 资源错误上报
    resourceError: {
        url: '/reportLog/resourceError',
        proxy: process.env.BASE
    },
    // 以旧焕新标签
    renewTagList: {
        url: '/base/tagList',
        proxy: process.env.ADMIN
    },
    // 换购活动列表
    reBuyList: {
        url: '/cactivity/exchangePurchase/list',
        proxy: process.env.ADMIN
    },
    // 换购活动新建
    reBuyAdd: {
        url: '/cactivity/exchangePurchase/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 换购活动详情
    reBuyInfo: {
        url: '/cactivity/exchangePurchase/get',
        proxy: process.env.ADMIN
    },
    // 焕新活动更改备注
    renewChangeRemark: {
        url: '/cactivity/tradeIn/admin/updateRemark',
        proxy: process.env.ADMIN
    },
    // 焕新绑定SN
    renewBindSn: {
        url: '/cactivity/tradeIn/admin/bindSn',
        proxy: process.env.ADMIN
    },
    // 焕新数据统计
    renewStatistics: {
        url: '/cactivity/tradeIn/admin/dataStatistics',
        proxy: process.env.ADMIN
    },
    // 以旧焕新SN列表
    renewSnList: {
        url: '/cactivity/tradeIn/admin/snListV3',
        proxy: process.env.ADMIN
    },
    // 导出焕新预约用户
    renewMakeExport: `${process.env.ADMIN}/cactivity/tradeIn/admin/exportSubUser`,
    // 订单报表数据统计
    statisticalOrderV2: {
        url: '/order/statisticalOrderV2',
        proxy: process.env.ADMIN
    },
    // 订单报表数据统计
    statisticalOrderV3: {
        url: '/order/statisticalOrderV3',
        proxy: process.env.ADMIN
    },
    // 前N有礼列表
    topGiftList: {
        url: '/topnGiftActivity/listByPage',
        proxy: process.env.ADMIN
    },
    // 前N有礼详情
    topGiftInfo: {
        url: '/topnGiftActivity/getByActivityId',
        proxy: process.env.ADMIN
    },
    // 前N有礼更新状态
    topGiftUpdateStatus: {
        url: '/topnGiftActivity/updateStatus',
        proxy: process.env.ADMIN
    },
    // 前N有礼新增
    topGiftAdd: {
        url: '/topnGiftActivity/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 加载资源位，机器类型
    listArResource: {
        url: '/appPosition/listArResource',
        proxy: process.env.ADMIN
    },
    // 内容标签列表
    contentTagList: {
        url: '/tag/listByPage',
        proxy: process.env.ADMIN
    },
    // 内容标签列表
    contentTagInfo: {
        url: '/tag/get',
        proxy: process.env.ADMIN
    },
    // 内容标签列表
    contentTagAdd: {
        url: '/tag/addOrUpdate',
        proxy: process.env.ADMIN
    },
    contentTagUpdate: {
        url: '/tag/updateIsShowInTrial',
        proxy: process.env.ADMIN
    },
    contentTagSort: {
        url: '/tag/sort',
        proxy: process.env.ADMIN
    },
    contentTagTop: {
        url: '/tag/top',
        proxy: process.env.ADMIN
    },
    contentTagAll: {
        url: '/tag/listByType',
        proxy: process.env.ADMIN
    },
    // 微信视频号小店-订单列表
    channelsOrderList: {
        url: '/video/order/list',
        proxy: process.env.ADMIN
    },
    // 微信视频号小店-订单详情
    channelsOrderDetail: {
        url: '/video/order/get/detail',
        proxy: process.env.ADMIN
    },
    // 微信视频号小店-商家修改备注
    channelsOrderRemark: {
        url: '/video/order/merchant/notes/update',
        proxy: process.env.ADMIN
    },
    // 微信视频号小店-修改收货地址
    channelsOrderAddressUpdate: {
        url: '/video/order/address/update',
        proxy: process.env.ADMIN
    },
    // 微信视频号小店-同意/拒绝用户申请修改地址
    channelsOrderReviewAddress: {
        url: '/video/order/review/address/update',
        proxy: process.env.ADMIN
    },
    // 微信视频号小店-手动发货
    channelsManualShipping: {
        url: '/video/order/manual/shipping',
        proxy: process.env.ADMIN
    },
    // 编辑或新建商品列表 banner配置
    resourceBannerAdd: {
        url: '/resourcePosition/addOrUpdateForBanner',
        proxy: process.env.ADMIN
    },
    // 编辑或新建商品列表 商品配置
    resourceProductAdd: {
        url: '/resourcePosition/addOrUpdateForProductList',
        proxy: process.env.ADMIN
    },
    // 商品列表资源位获取
    resourceProductList: {
        url: '/resourcePosition/listForProductListByPageId',
        proxy: process.env.ADMIN
    },
    // 商品列表资源位删除
    resourceProductDel: {
        url: '/resourcePosition/delete',
        proxy: process.env.ADMIN
    },
    // 商品列表资源位排序
    resourceProductSort: {
        url: '/resourcePosition/updateResourcePositionSort',
        proxy: process.env.ADMIN
    },
    // 获取商品表列资源位
    listForProductList: {
        url: '/resourcePosition/listForProductList',
        proxy: process.env.ADMIN
    },
    // 花呗列表
    hbList: {
        url: '/hb/listByPage',
        proxy: process.env.ADMIN
    },
    // 花呗列表
    hbInfo: {
        url: '/hb/get',
        proxy: process.env.ADMIN
    },
    // 花呗列表
    hbAddOrUpdate: {
        url: '/hb/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 花呗列表
    hbUpdateStatus: {
        url: '/hb/updateStatus',
        proxy: process.env.ADMIN
    },
    // 花呗活动报表
    hbActReport: {
        url: '/hb/report',
        proxy: process.env.ADMIN
    },
    // echat回调，解密
    chatCallback: {
        url: '/sobot/callBack',
        proxy: process.env.ADMIN
    },
    // SN列表
    snList: {
        url: '/sn/list',
        proxy: process.env.ADMIN
    },
    // 获取SN详情
    getSnInfo: {
        url: '/sn/get',
        proxy: process.env.ADMIN
    },
    // 绑定SN
    bindSn: {
        url: '/sn/bindSn',
        proxy: process.env.ADMIN
    },
    // 全部标签权益模板
    tagRightsAll: {
        url: '/tagRightsTemplate/listAll',
        proxy: process.env.ADMIN
    },
    // 绑定SN列表
    snBindList: {
        url: '/sn/bindList',
        proxy: process.env.ADMIN
    },
    // 数据报表配置-列有
    reportSetList: {
        url: '/orderStatisticalConf/list',
        proxy: process.env.ADMIN
    },
    // 数据报表配置-新增
    reportSetAdd: {
        url: '/orderStatisticalConf/addOrUpdate',
        proxy: process.env.ADMIN
    },
    // 数据报表配置-删除
    reportSetDel: {
        url: '/orderStatisticalConf/delete',
        proxy: process.env.ADMIN
    },
    // 数据报表配置-排序
    reportSetSort: {
        url: '/orderStatisticalConf/updateSort',
        proxy: process.env.ADMIN
    },
    // 新品试用列表
    trialListByActId: {
        url: '/trial/report/listByActivityId',
        proxy: process.env.ADMIN
    },
    // 晒单礼活动列表
    actPostingList: {
        url: '/postOrderActivity/contentList',
        proxy: process.env.ADMIN
    }
};
