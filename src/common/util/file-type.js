import { getFileType } from 'common/util/utils';

/***********
 * 文件类型判断(根据文件后缀类型判断)
 * @param url
 */
export default function(url) {
    const fileType = getFileType(url).toLocaleLowerCase() || '';
    const regImage = /(png|jpg|jpeg|dng|gif|webp|jfif)/;
    const regVideo = /(mp4|avi|3gp|mov|m4v|m3u8|flv|webm)/;
    const regJson = /(json)$/;
    if (regImage.test(fileType)) {
        return 'image';
    } else if (regVideo.test(fileType)) {
        return 'video';
    } else if (regJson.test(fileType)) {
        return 'json';
    }
    return 'other';
}