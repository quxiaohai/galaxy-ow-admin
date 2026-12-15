// 图文富文本转list
import query from 'lib/json/query';

export default function(html) {
    const aReg = /<a.*?(?:>|\/>)/gi;
    const imgReg = /<img.*?(?:>|\/>)/gi;
    const videoReg = /<video.*?(?:>|\/>)/gi;
    const srcReg = /src=['"]?([^'"]*)['"]?/i;
    const hrefReg = /href=['"]?([^'"]*)['"]?/i;

    const result = [];

    const content = html.replace(/\r|\n/g, '').replace(/(<a.*?>.*?<\/a>)|(<[^>]+>)/g, function(text) {
        if (/<(a|img|video|p)/.test(text)) {
            return '<br/>' + text + '<br/>';
        } else if (text.includes('<br')) {
            return text;
        }
        return '';
    });
    const arr = content.split(/<br.*?(?:>|\/>)/);
    arr.forEach(res => {
        const a = res.match(aReg);
        const img = res.match(imgReg);
        const video = res.match(videoReg);

        if (a && hrefReg.test(a[0])) {
            if (img && srcReg.test(img[0])) {
                const url = RegExp.$1;
                const href = RegExp.$1?.replace(/&amp;/g, '&');
                const params = query.parse(href.split('?')[1]);

                const imgObj = {
                    id: Math.random() * 10000,
                    name: '图片',
                    status: 'done',
                    type: 'image',
                    uri: url,
                    url: url,
                    links: {
                        type: 1,
                        tradeId: '',
                        appId: '',
                        appPath: '',
                        pageId: '',
                        productTypeId: '',
                        url: '',
                        link: '',
                        path: '',
                        skuId: '',
                        serialNumber: ''
                    }
                };

                if (params.type === 'detail') {// 跳转商详
                    imgObj.links.type = 1;
                    imgObj.links.skuId = params.skuId;
                    imgObj.links.serialNumber = params.serialNumber;
                    result.push(imgObj);
                } else if (params.type === 'trade') {// 跳转以旧换新
                    imgObj.links.type = 2;
                    imgObj.links.tradeId = params.tradeId;
                    result.push(imgObj);
                } else if (params.type === 'inner') {// 跳转站内路径
                    imgObj.links.type = 5;
                    imgObj.links.path = params.path;
                    result.push(imgObj);
                } else if (params.type === 'custom') {// 跳转自定义页
                    imgObj.links.type = 7;
                    imgObj.links.pageId = params.pageId;
                    result.push(imgObj);
                } else if (params.type === 'classify') {// 跳转商品分类
                    imgObj.links.type = 6;
                    imgObj.links.productTypeId = params.productTypeId;
                    result.push(imgObj);
                } else if (params.type === 'applet') {// 跳转其它小程序
                    imgObj.links.type = 4;
                    imgObj.links.appId = params.appId;
                    imgObj.links.appPath = params.appPath;
                    result.push(imgObj);
                } else {// 默认
                    imgObj.links.type = 3;
                    imgObj.links.link = href;
                    result.push(imgObj);
                }
            }
        } else if (img && srcReg.test(img[0])) {
            const url = RegExp.$1;
            result.push({
                id: Math.random() * 10000,
                name: '图片',
                status: 'done',
                type: 'image',
                uri: url,
                url: url,
                links: {}
            });
        } else if (video && srcReg.test(video[0])) {
            const url = RegExp.$1;
            result.push({
                id: Math.random() * 10000,
                name: '视频',
                status: 'done',
                type: 'image',
                uri: url,
                url: url,
                links: {}
            });
        }
    });
    return result;
}
