import { isArray, isObject } from 'lib/util/dataType';

/************
 * 比较2个数据是否一致
 * @param n
 * @param o
 */
export default function(n, o) {
    let isOk = true;
    const comparison = (a, b) => {
        if (!isOk) {
            return false;
        }
        if (isObject(a) && isObject(b)) {
            Object.keys(a).forEach(key => {
               comparison(a[key], b[key]);
            });
        } else if (isArray(a) && isArray(b)) {
            a.forEach((item, i) => {
                comparison(item, b[i]);
            });
        }else if (a !== b){
            isOk = false;
        }
    }

    comparison(n, o);
    comparison(o, n);

    return isOk;
}
