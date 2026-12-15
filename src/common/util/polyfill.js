// 适配toFixed计算不准的问题
Number.prototype.toFixed = function(decimals) {
    return Math.round(this * Math.pow(10, decimals)) / Math.pow(10, decimals);
};
