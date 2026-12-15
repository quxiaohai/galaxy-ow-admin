/***********
 * 视频和图片判断
 * @param url
 */
export default function(url) {
    const regImage = /(.png|.jpg|.jpeg|.dng|.gif|.webp|.jfif|.svg)/;
    const regVideo = /(.mp4|.avi|.3gp|.mov|.m4v|.m3u8|.flv|.webm)/;
    url = (url?.toLocaleLowerCase() || '').split('?')[0];
    if (regImage.test(url)) {
        return 'image';
    } else if (regVideo.test(url)) {
        return 'video';
    }
    return 'other';
}
