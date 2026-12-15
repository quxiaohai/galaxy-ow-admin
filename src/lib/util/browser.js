/*************
 * 判断浏览器
 * @type {string}
 */


const userAgentInfo = navigator.appVersion.toLocaleLowerCase();

const browser = {
    isAndroid: !!userAgentInfo.match(/android/gi),
    isIPhone: !!userAgentInfo.match(/iphone|ipad|ipod/gi),
    isWeChat: !!userAgentInfo.match(/MicroMessenger/gi)
};

export default {
    ...browser,
    isPc: !browser.isAndroid && !browser.isIPhone && !browser.isWeChat
};