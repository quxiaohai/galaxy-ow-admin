import { isString } from 'lib/util/dataType';

/// 替换掉特殊字符
export function filterSpecString(value) {
    try {
        if (isString(value)) {
            const reg = /[^A-Za-z0-9\u4e00-\u9fa5～！@#¥%*（）=【】「」｜、’”；：《》？，。——……&\-\^\+\.\,\|\?\/\<\>\{\}\-\_\x20]/g;
            return value.replace(reg, '');
        } else {
            return value;
        }
    } catch (e) {
        return value;
    }
}
