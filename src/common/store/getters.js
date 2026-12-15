export default {
    // 获取列表当前数据
    getListCurrent(state) {
        const banners = state.listConfig.banners;
        const products = state.listConfig.products;
        const selected = state.listConfig.selected;
        return products.find(item => item.id === selected) || banners.find(item => item.id === selected) || null;
    },
    // 获取页面配置选中数据
    getPageConfigSelect(state) {
        const sections = state.pageConfig.sections;
        const selected = state.pageConfig.selected;
        const section = sections.find(item => item.id === selected);
        // if (!section) {
        //     const obj = sections.find(item => item.prop === 'tab');
        //     if (obj) {
        //         return obj.children.find(child => child.id === obj.selected)?.children?.find(item => item.id === selected) || null;
        //     }
        // }

        return section || sections.filter(r => !r.pid)[0] || null;
    },
    // 获取页面配置选中的块数据
    getPageConfigBlockSelect(state, getters) {
        const children = getters.getPageConfigSelect?.children || [];
        const blockSelected = state.pageConfig.blockSelected;
        return children.find(item => item.id === blockSelected) || children[0] || null;
    }
};
