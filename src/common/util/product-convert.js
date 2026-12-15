/*******
 * 转换商品列表数据，方便展示
 */
export default function(list) {
    const gridList = [];
    list?.forEach(item => {
        const product = {
            id: item.skuList?.[0]?.productId || item.id,
            name: item.title || item.productName || item.internalName,
            serialNumber: item.serialNumber || item.productSerialNumber,
            url: item.attachmentList?.[0]?.url || item.skuList?.[0]?.imageUri
        };
        item?.skuList?.forEach((child, i) => {
            gridList.push({
                id: child.id,
                product: product,
                price: child.price,
                url: child.imageUri,
                productId: child.productId,
                discountedPrice: child.discountedPrice || 0,
                afterDiscountPrice: child.afterDiscountPrice || child.parent?.afterDiscountPrice || 0,
                depositPrice: child.depositPrice || child.parent?.depositPrice || 0,
                code: child.productCode,
                spec: child.skuSpecList?.map(r => r.specName + '-' + r.specValue).join(','),
                rowSpan: i === 0 ? item.skuList.length : 0,
                stockNum: child.stockNum,
                num: child.num
            });
        });
    });
    return gridList;
}
