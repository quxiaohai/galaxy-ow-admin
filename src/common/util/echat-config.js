export default function(query, callback) {
    window.echatSDK?.config({
        debug: process.env.NODE_ENV !== 'prod', // 开启调试模式,所有业务系统调用的sdk接口都会在控制台打印出来，包括调用的方法以及参数。
        timestamp: query.timestamp, // 必填，生成签名的时间戳
        nonce: query.nonce, // 必填，生成签名的随机串
        signature: query.signature// 必填，签名
    });

    window.echatSDK?.ready(() => {
        // config信息验证成功后会执行ready方法，所有接口调用都必须在config接口获得结果之后
        callback && callback(true);
    });

    window.echatSDK?.error(res => {
        // config信息验证失败会执行error函数，如签名过期导致验证失败，具体验证失败信息通过res查看。
        console.log(res);
    });
}
