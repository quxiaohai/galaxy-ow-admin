/****************
 * 格式数字
 * @param value
 * @param precision
 */
export default function(value, precision = 4) {
    let val = (value + '').replace(/[^0-9.]/gi, '').trim();
    if (isNaN(val)) {
        val = (parseFloat(val) || '') + '';
    } else if (/^[0](\d+)$/.test(val)) {
        val = parseFloat(val) + '';
    }

    const arr = val.split('.');
    if (arr.length > 1) {
        if (precision === 0) {
            val = arr[0];
        } else {
            val = arr[0] + '.' + arr[1].substr(0, precision);
        }
    }

    return val;
}
