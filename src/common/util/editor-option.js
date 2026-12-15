/****************
 * 编辑器配置
 * @param placeholder
 * @returns {{theme: string, placeholder: string, modules: {toolbar: (string[]|[{align: *[]}])[]}}}
 */
import {Quill} from 'vue-quill-editor';
import {QuillWatch, QuillVideoWatch, ImageExtend, VideoExtend} from 'quill-video-image-module';
import video from 'quill-video-image-module/video';
import {TOKEN} from 'common/util/constant';
import storage from 'lib/util/storage';
import {bus} from 'lib/comp/bus';

import 'quill/dist/quill.core.css';
import 'quill/dist/quill.snow.css';
import 'quill/dist/quill.bubble.css';

Quill.register(video, true);

Quill.register('modules/ImageExtend', ImageExtend);
Quill.register('modules/VideoExtend', VideoExtend);

export default function (placeholder, urlObj) {
    const fileUpload = {
        loading: true,
        name: 'file',
        action: urlObj.proxy + urlObj.url,
        headers: xhr => {
            // headers.Authorization = token.access;
            // set custom token(optional)
            const token = storage.get(TOKEN) || {};
            xhr.setRequestHeader('Authorization', token.access);
        },
        response: res => {
            if (res.result === 1) {
                return res.data.uri;
            }
            return false;
        }
    };

    return {
        modules: {
            ImageExtend: fileUpload,
            VideoExtend: fileUpload,
            toolbar: {
                container: [
                    ['bold', 'italic', 'underline', 'strike'],
                    ['blockquote', 'code-block'],
                    [{'header': 1}, {'header': 2}],
                    [{'list': 'ordered'}, {'list': 'bullet'}],
                    [{'script': 'sub'}, {'script': 'super'}],
                    [{indent: '-1'}, {indent: '+1'}],
                    [{direction: 'rtl'}],
                    [{'size': ['small', false, 'large', 'huge']}],  // custom dropdown
                    [{'header': [1, 2, 3, 4, 5, 6, false]}],

                    [{'color': []}, {'background': []}],          // dropdown with defaults from theme
                    [{'font': []}],
                    ['code-block'],
                    [{align: []}],
                    ['link', 'image', 'video'],
                    ['clean'],
                    ['omega']
                ],
                handlers: {
                    image: function () {
                        QuillWatch.emit(this.quill.id);
                    },
                    video: function () {
                        QuillVideoWatch.emit(this.quill.id);
                    },
                    omega: function () {
                        const node = this.quill.container;
                        const box = node.parentNode;
                        if (box.classList.contains('full-screen')) {
                            node.parentNode.classList.remove('full-screen');
                            node.style.height = null;
                            bus.$emit('toggle.collapse', true);
                        } else {
                            box.classList.add('full-screen');
                            node.style.height = window.innerHeight - node.previousSibling.offsetHeight + 'px';
                            bus.$emit('toggle.collapse', false);
                        }

                    }
                }
            }
        },
        theme: 'snow',
        placeholder: placeholder || '请输入详情'
    };
}
