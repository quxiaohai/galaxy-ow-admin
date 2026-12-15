import { isUndefined, isNumber } from 'lib/util/dataType';
import { COUNTRY_FIND_ID } from 'common/util/enum-map';

/**
 * 最新版
 * 常用正则验证
 **/
export default {
    mobile(val) {
        // 手机
        if (isUndefined(val)) return false;
        var reg = /^((1[3-9]{1}[0-9]{1})+\d{8})$/;
        return reg.test(val);
    },
    phone(val) {
        // 电话
        if (isUndefined(val)) return false;
        var reg = /^(((0\d{2,3}-)+\d{7,8})|((0\d{2,3})+\d{7,8})|(\+\d{6,20})|(\d{6,20})|((0\d{2,3}-)+\d{7,8}-)+\d{1,6})$/;
        return reg.test(val);
    },
    phoneAddr: function(value, area) {
        // 默认检测美国
        if (area === COUNTRY_FIND_ID.zh.value) {
            return /^1[3-9]\d{9}$/.test(value);
        } else {
            value;
            return /^\w{1,20}$/.test(value);
        }
    },
    email(val) {
        // 邮箱
        if (isUndefined(val)) return false;
        var reg1 = /@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/; //防止输入过长的时候，卡死
        var reg2 = /^([a-zA-Z0-9_-]+[_|\_|\.]?)+@([a-zA-Z0-9_-])+(\.[a-zA-Z0-9_-])+/;
        if (reg1.test(val)) {
            return reg2.test(val);
        }
        return false;
    },
    code(val) {
        // 邮政编码验证
        if (isUndefined(val)) return false;
        var reg = /^(([1-9]{1})\d{5})$/;
        return reg.test(val);
    },
    zipCode(value, area) {
        // 默认检测美国
        if (area === COUNTRY_FIND_ID.zh.value) {
            return /^[1-9]\d{5}$/g.test(value);
        } else {
            return /^\w{5}$/.test(value);
        }
    },
    number(val) {
        // 只能输入数字
        if (isUndefined(val)) return false;
        var reg = /^(-?\d+)$/;
        return reg.test(val);
    },
    double(val) {
        // 小数或整数
        if (isUndefined(val)) return false;
        var reg = /^(-?\d+)\.?\d*$/;
        return reg.test(val);
    },
    url(val) {
        // 网址
        if (isUndefined(val)) return false;
        var reg = /^((https|http|ftp|rtsp|mms)?:\/\/)+[A-Za-z0-9]+\.[A-Za-z0-9]+[\/=\?%\-&_~`@[\]\':+!]*([^<>\"\"])*$/;
        return reg.test(val);
    },
    chinese(val) {
        // 验证中文
        if (isUndefined(val)) return false;
        var reg = /([\u4E00-\u9FA5]|[\uFE30-\uFFA0])+/gi;
        return reg.test(val);
    }
};
