/*******
 * 转换商品列表数据，方便展示
 */
export default function(list, skuId) {
    const gridList = [];
    list?.forEach(item => {
        const product = {
            id: item.skuList?.[0]?.productId || item.id,
            name: item.title || item.productName || item.internalName,
            serialNumber: item.serialNumber || item.productSerialNumber,
            url: item.attachmentList?.[0]?.url || item.skuList?.[0]?.imageUri
        };
        const skuInfo = item?.skuList.find(item => item.id === skuId);
        gridList.push({
            id: skuId,
            product: product,
            price: skuInfo.price,
            url: skuInfo.imageUri,
            productId: skuInfo.productId,
            discountedPrice: skuInfo.discountedPrice || 0,
            afterDiscountPrice: skuInfo.afterDiscountPrice || skuInfo.parent?.afterDiscountPrice || 0,
            depositPrice: skuInfo.depositPrice || skuInfo.parent?.depositPrice || 0,
            code: skuInfo.productCode,
            spec: skuInfo.skuSpecList?.map(r => r.specName + '-' + r.specValue).join(','),
            rowSpan: 1,
            stockNum: skuInfo.stockNum,
            num: skuInfo.num
        });
    });
    return gridList;
}