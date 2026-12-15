import fileSaver from 'lib/util/file-saver';
import axios from 'axios';
import Vue from 'vue';
import storage from 'lib/util/storage';
import { TOKEN } from 'common/util/constant';
import { isFunction } from 'lib/util/dataType';
import router from 'common/router';

/// 全部导出
export default function downFile(options, name, callback) {
    const vm = Vue.prototype;
    const token = storage.get(TOKEN);
    vm.$layer.wait('正在下载...');
    axios({
        ...{
            method: 'get',
            responseType: 'blob',
            timeout: 1000 * 60 * 30,
            headers: {
                Authorization: token.access,
                'ZONE-ID': router.app.$store.state.timeZoneInfo?.code || 'America/Los_Angeles'
            }
        },
        ...options
    })
        .then(response => {
            if (response.status === 200) {
                if (!name) name = getFileName(response);
                var blob = new Blob([response.data]);
                fileSaver.saveAs(blob, name);
                if (isFunction(callback)) callback();
            } else {
                vm.$message.warning('下载出问题拉~');
            }
        })
        .finally(() => {
            vm.$layer.closeWait();
        });
}

export function getFileName(response) {
    try {
        const content = response?.headers?.['content-disposition'] || '';
        const list = content.split(';');
        let name = '';
        list.forEach(val => {
            if (val.indexOf('filename') > -1 && !name) name = val;
        });
        const key = name.indexOf('"');
        name = name.substring(key + 1, name.length - 1);
        return decodeURIComponent(name);
    } catch (e) {
        throw Error('找不到文件名哦~~~');
    }
}
