/*******
 * 转换商品列表数据，方便展示
 */
import productConvert from 'common/util/product-convert';

export default function(list) {
    const map = {};
    list?.forEach(item => {
        if (item.skuInfo) {
            const id = item.skuInfo.productId;
            const parent = { ...item };
            delete parent.skuInfo;
            item.skuInfo.parent = parent;
            if (map[id]) {
                map[id].skuList.push(item.skuInfo);
            } else {
                const skuList = [item.skuInfo];
                map[id] = { ...item, skuList };
            }
        }
    });

    return productConvert(Object.values(map));
}
