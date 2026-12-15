/************
 * 路由轨迹记录
 */
export default {
    routers: [],
    routerState: 0,
    push(to, from) {
        const lastIndex = this.routers.length - 1;
        const lastPrevIndex = Math.max(0, lastIndex - 1);
        // 判断是前进还是后退
        // 后退
        if (this.routers.length > 0 && from.path === this.routers[lastIndex].path && to.path === this.routers[lastPrevIndex].path) {
            this.routerState = -1;
            this.routers.splice(lastIndex, 1);
        } else {// 前进
            this.routers.push(to);
            this.routerState = 1;
        }
    },
    isPrev() {
        return this.routerState === -1;
    },
    isNext() {
        return this.routerState === 1;
    }
};