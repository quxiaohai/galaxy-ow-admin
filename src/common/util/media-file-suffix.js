/***********
 * 图片后缀
 * @param url
 */
export default function(url) {
    if (/(.png)/.test(url)) {
        return 'png';
    } else if (/(.jpg|.jpeg|.jfif|.dng)/.test(url)) {
        return 'jpeg';
    } else if (/(.gif)/.test(url)) {
        return 'gif';
    } else if (/(.webp)/.test(url)) {
        return 'gif';
    } else if (/(.svg)/.test(url)) {
        return 'svg';
    }

    return 'jpeg';
}
