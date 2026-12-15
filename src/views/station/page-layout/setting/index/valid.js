export const home_valid = {
    pageType: [{required: true, message: '请选择落地页'}],
    pageUrl: [
        {
            required: true,
            validator: (rules, value, callback) => {
                if (value === '') {
                    callback('请设置网址');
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
                if (value === '') {
                    callback('请选择商品');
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
                if (value === '') {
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
                if (value === '') {
                    callback('请选择以旧换新活动');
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
                if (value === '') {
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
                if (value === '') {
                    callback('请输入小程序APPID');
                } else {
                    callback();
                }
            }
        }
    ],
    // imageUrl: [{ required: true, message: '请上传图片' }],
    // showStartTime: [{ required: true, message: '请选择展示时段' }],
    // endStartTime: [{ required: true, message: '请选择展示时段' }],
    // activityPeriod: [{ required: true, message: '请选择周期' }],
    // repeatDay: [
    //     {
    //         required: true,
    //         validator: (rules, value, callback) => {
    //             if (value === '') {
    //                 callback('请选择重复日期');
    //             } else {
    //                 callback();
    //             }
    //         }
    //     }
    // ],
    // startShowPeriod: [
    //     {
    //         required: true,
    //         validator: (rules, value, callback) => {
    //             const { start, end } = value
    //             if (!start || !end) {
    //                 return callback('请选择展示时段');
    //             } else if (calendar.getCompareTimeDay(value, end) <= 0) {
    //                 return callback('展示开始时间不能超过展示结束时间');
    //             }
    //
    //             callback();
    //         }
    //     }
    // ],
}
