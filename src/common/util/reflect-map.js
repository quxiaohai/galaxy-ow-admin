/**********
 * 数据映射
 * @param obj
 * @param data
 * @param map
 */
import {isUndefined, isObject, isArray} from 'lib/util/dataType';

export default function (obj, data, map = {}) {
    if (isObject(obj)) {
        Object.keys(obj).forEach(key => {
            const nKey = map[key] || key;
            if (!isUndefined(data[nKey])) {
                obj[nKey] = data[nKey];
            }
        });
        return obj;
    } else if (isArray(obj)) {
        const res = {};
        obj.forEach(key => {
            if (isUndefined(data[key])) {
                res[key] = '';
            } else {
                res[key] = data[key];
            }
        });
        return res;
    }

    return {};
}