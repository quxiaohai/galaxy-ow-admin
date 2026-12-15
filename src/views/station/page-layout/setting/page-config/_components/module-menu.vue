<template>
    <div class="left-menu">
        <div class="title flex-left">
            <span class="name">页面模块</span>
        </div>
        <ul class="items" ref="items" :style="boxStyle">
            <template v-for="(item, i) in sectionsList">
                <li
                    :data-index="i"
                    :key="item.id"
                    class="item tab-item"
                    :class="{ disabled: item.disabled }"
                    v-if="item.prop === 'tab'"
                >
                    <div
                        @click.stop="handleChangeMenu(item, 0, 0)"
                        :class="{ selected: item.id === selected && blockSelected === 0 }"
                        class="item-wrap flex-left"
                    >
                        <div
                            @click.stop="handleChildToggle(item)"
                            class="more-box flex-center"
                            :class="{ off: !item.unfold }"
                        >
                            <a-icon type="down" />
                        </div>
                        <div
                            class="icon-box flex-center"
                            @click.stop.prevent
                            @mousedown.stop="handleMouseDown(item, i, $event)"
                        >
                            <img alt="" :src="item.icon" class="menu-icon" />
                            <img alt="" src="/assets/images/svg/move.svg" class="menu-move" />
                        </div>
                        <span class="name">
                            {{ item.name || menuMap[item.type].name }}
                        </span>
                        <div @click.stop="item.disabled = !item.disabled" class="eye-box flex-center">
                            <a-icon :type="`eye${item.disabled ? '-invisible' : ''}`" />
                        </div>
                        <a-popconfirm placement="topRight" @confirm.stop="() => handleDelete(item, i, 0)">
                            <template slot="title"> 确定要删除吗？ </template>
                            <div @click.stop class="del-box flex-center">
                                <a-icon type="delete" />
                            </div>
                        </a-popconfirm>
                        <template v-if="item.status === 'add' || item.change">
                            <a-tooltip
                                placement="topLeft"
                                arrowPointAtCenter
                                :title="`${item.status === 'add' ? '新增模块,未保存' : '数据有变更,未保存'}`"
                            >
                                <div class="tips flex-center"><i class="dot"></i></div>
                            </a-tooltip>
                        </template>
                    </div>
                    <template v-if="item.unfold">
                        <a-tabs class="tabs-wrap" v-model="item.selected">
                            <a-tab-pane
                                v-for="(tab, ti) in item.children"
                                :key="tab.id"
                                :tab="tab.name || `标签${ti + 1}`"
                            />
                        </a-tabs>
                        <ul class="module-items" :ref="`moduleItems${item.id}`">
                            <li
                                v-for="(mod, index) in getTabList(item)"
                                :key="mod.id"
                                :class="{ disabled: mod.disabled }"
                                class="module-item"
                            >
                                <div
                                    @click.stop="handleChangeMenu(mod, 0, 0)"
                                    :class="{ selected: mod.id === selected && blockSelected === 0 }"
                                    class="item-wrap flex-left"
                                >
                                    <div
                                        @click.stop="handleChildToggle(mod)"
                                        class="more-box flex-center"
                                        :class="{ off: !mod.unfold }"
                                        v-if="mod.block"
                                    >
                                        <a-icon type="down" />
                                    </div>
                                    <div
                                        class="icon-box flex-center"
                                        @click.stop.prevent
                                        @mousedown.stop="handleMouseDown(item, index, $event, item.prop)"
                                    >
                                        <img alt="" :src="mod.icon" class="menu-icon" />
                                        <img alt="" src="/assets/images/svg/move.svg" class="menu-move" />
                                    </div>
                                    <span class="name">
                                        {{ mod.name || menuMap[mod.type].name }}
                                    </span>
                                    <div @click.stop="mod.disabled = !mod.disabled" class="eye-box flex-center">
                                        <a-icon :type="`eye${mod.disabled ? '-invisible' : ''}`" />
                                    </div>
                                    <a-popconfirm
                                        placement="topRight"
                                        @confirm.stop="() => handleDelete(mod, mod.index, 0, item)"
                                    >
                                        <template slot="title"> 确定要删除吗？ </template>
                                        <div @click.stop class="del-box flex-center">
                                            <a-icon type="delete" />
                                        </div>
                                    </a-popconfirm>
                                    <template v-if="mod.status === 'add' || mod.change">
                                        <a-tooltip
                                            placement="topLeft"
                                            arrowPointAtCenter
                                            :title="`${mod.status === 'add' ? '新增模块,未保存' : '数据有变更,未保存'}`"
                                        >
                                            <div class="tips flex-center"><i class="dot"></i></div>
                                        </a-tooltip>
                                    </template>
                                </div>
                                <ul
                                    class="block-items"
                                    v-if="mod.block"
                                    v-show="mod.unfold"
                                    :ref="`blockItems${mod.id}`"
                                >
                                    <li
                                        class="block-item flex-left"
                                        :key="child.id"
                                        @click.stop="handleChangeMenu(mod, child.id, 1)"
                                        :class="{ selected: mod.id === selected && child.id === blockSelected }"
                                        v-for="(child, ci) in mod.children"
                                    >
                                        <div
                                            class="icon-box flex-center"
                                            @click.stop.prevent
                                            @mousedown.stop="handleChildMouseDown(mod, ci, $event)"
                                        >
                                            <img alt="" src="/assets/images/svg/block.svg" class="menu-icon" />
                                            <img alt="" src="/assets/images/svg/move.svg" class="menu-move" />
                                        </div>
                                        <span class="name">
                                            {{ child.blockName || `素材${ci + 1}` }}
                                        </span>
                                        <a-popconfirm
                                            placement="topRight"
                                            v-if="mod.children.length > 1"
                                            @confirm.stop="() => handleDelete(mod, ci, 1)"
                                        >
                                            <template slot="title"> 确定要删除吗？ </template>
                                            <div @click.stop class="del-box flex-center">
                                                <a-icon type="delete" />
                                            </div>
                                        </a-popconfirm>
                                        <template v-if="child.status === 'add' || child.change">
                                            <a-tooltip
                                                placement="topLeft"
                                                arrowPointAtCenter
                                                :title="`${
                                                    child.status === 'add' ? '新增块,未保存' : '数据有变更,未保存'
                                                }`"
                                            >
                                                <div class="tips flex-center"><i class="dot"></i></div>
                                            </a-tooltip>
                                        </template>
                                    </li>
                                    <li
                                        v-if="!mod.blockLimit || mod.blockLimit > mod.children.length"
                                        @click="handleAddBlock(mod)"
                                        class="block-item-plus flex-left"
                                    >
                                        <a-icon type="plus" />
                                        添加{{ mod.blockText || '块' }}
                                    </li>
                                </ul>
                            </li>
                        </ul>
                        <div class="btn-box flex-left">
                            <section-menu :exclude="excludeRenew" @add="handleAddSection($event, item)" />
                        </div>
                    </template>
                </li>
                <li
                    :data-index="i"
                    :key="item.id"
                    class="item"
                    :class="{ disabled: item.disabled }"
                    v-else-if="!item.pid"
                >
                    <div
                        @click.stop="handleChangeMenu(item, 0, 0)"
                        :class="{ selected: item.id === selected && blockSelected === 0 }"
                        class="item-wrap flex-left"
                    >
                        <div
                            @click.stop="handleChildToggle(item)"
                            class="more-box flex-center"
                            :class="{ off: !item.unfold }"
                            v-if="item.block"
                        >
                            <a-icon type="down" />
                        </div>
                        <div
                            class="icon-box flex-center"
                            @click.stop.prevent
                            @mousedown.stop="handleMouseDown(item, i, $event)"
                        >
                            <img alt="" :src="item.icon" class="menu-icon" />
                            <img alt="" src="/assets/images/svg/move.svg" class="menu-move" />
                        </div>
                        <span class="name">
                            {{ item.name || menuMap[item.type].name }}
                        </span>
                        <div @click.stop="item.disabled = !item.disabled" class="eye-box flex-center">
                            <a-icon :type="`eye${item.disabled ? '-invisible' : ''}`" />
                        </div>
                        <a-popconfirm placement="topRight" @confirm.stop="() => handleDelete(item, i, 0)">
                            <template slot="title"> 确定要删除吗？ </template>
                            <div @click.stop class="del-box flex-center">
                                <a-icon type="delete" />
                            </div>
                        </a-popconfirm>
                        <template v-if="item.status === 'add' || item.change">
                            <a-tooltip
                                placement="topLeft"
                                arrowPointAtCenter
                                :title="`${item.status === 'add' ? '新增模块,未保存' : '数据有变更,未保存'}`"
                            >
                                <div class="tips flex-center"><i class="dot"></i></div>
                            </a-tooltip>
                        </template>
                    </div>
                    <ul class="block-items" v-if="item.block" v-show="item.unfold" :ref="`blockItems${item.id}`">
                        <li
                            class="block-item flex-left"
                            :key="child.id"
                            @click.stop="handleChangeMenu(item, child.id, 1)"
                            :class="{ selected: item.id === selected && child.id === blockSelected }"
                            v-for="(child, ci) in item.children"
                        >
                            <div
                                class="icon-box flex-center"
                                @click.stop.prevent
                                @mousedown.stop="handleChildMouseDown(item, ci, $event)"
                            >
                                <img alt="" src="/assets/images/svg/block.svg" class="menu-icon" />
                                <img alt="" src="/assets/images/svg/move.svg" class="menu-move" />
                            </div>
                            <span class="name">
                                {{ child.blockName || `素材${ci + 1}` }}
                            </span>
                            <a-popconfirm
                                placement="topRight"
                                v-if="item.children.length > 1"
                                @confirm.stop="() => handleDelete(item, ci, 1)"
                            >
                                <template slot="title"> 确定要删除吗？ </template>
                                <div @click.stop class="del-box flex-center">
                                    <a-icon type="delete" />
                                </div>
                            </a-popconfirm>
                            <template v-if="child.status === 'add' || child.change">
                                <a-tooltip
                                    placement="topLeft"
                                    arrowPointAtCenter
                                    :title="`${child.status === 'add' ? '新增块,未保存' : '数据有变更,未保存'}`"
                                >
                                    <div class="tips flex-center"><i class="dot"></i></div>
                                </a-tooltip>
                            </template>
                        </li>
                        <li
                            v-if="!item.blockLimit || item.blockLimit > item.children.length"
                            @click="handleAddBlock(item)"
                            class="block-item-plus flex-left"
                        >
                            <a-icon type="plus" />
                            添加{{ item.blockText || '块' }}
                        </li>
                    </ul>
                </li>
            </template>
        </ul>
        <section-menu @add="handleAddSection" />
    </div>
</template>

<script>
import getOffset from 'lib/dom/getOffset';
import { PAGE_CONFIG_SECTIONS, LIST_TO_MAP_OBJ } from 'common/util/enum-map';
import {
    cardSlideInfo,
    innovationInfo,
    historyCardInfo,
    globalNetworkInfo,
    bannerSlideInfo,
    productCardSlideInfo,
    brandCultureInfo,
    coreDataInfo,
    batteryInfo,
    safetyCertInfo
} from './form-data';
import { fire } from 'lib/comp/bus';
import closest from 'lib/dom/closest';
import sectionMenu from './section-menu';

export default {
    name: 'module-menu',
    data() {
        return {
            menuMap: LIST_TO_MAP_OBJ(PAGE_CONFIG_SECTIONS, 'type'),
            isMove: false
        };
    },
    components: {
        sectionMenu
    },
    computed: {
        pageInfo() {
            return this.$store.state.pageConfig;
        },
        sectionsList() {
            return this.pageInfo.sections;
        },
        boxStyle() {
            const height = this.$store.state.screenHeight;
            return {
                maxHeight: height - 233 + 'px'
            };
        },
        selected() {
            return this.pageInfo.selected;
        },
        blockSelected() {
            return this.pageInfo.blockSelected;
        },
        excludeRenew() {
            return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20];
        }
    },
    methods: {
        // 添加分区
        handleAddSection(item, source) {
            const id = Date.now();
            const data = {
                ...item,
                children: [],
                change: false,
                status: 'add',
                disabled: false,
                pageId: this.$route.params.id,
                id
            };

            if (source?.prop === 'tab') {
                data.pid = source.id;
                const obj = source.children?.find((item) => source.selected === item.id)?.order;
                if (obj) {
                    obj.push(id);
                } else {
                    source.selected = source.children[0].id;
                    source.children[0].order.push(id);
                }
            }

            if (data.block) {
                this.handleAddBlock(data);
            } else if (data.prop) {
                this.onAddModule(data);
            }

            this.pageInfo.sections.push(data);
            if (this.pageInfo.sections.filter((item) => !item.pid).length === 1) {
                this.pageInfo.selected = id;
            }
        },
        // 添加模块
        onAddModule(item) {
            const id = Date.now();
            switch (item.prop) {
                case 'tab':
                    item.children.push({
                        id,
                        name: '标签1',
                        order: []
                    });
                    Object.assign(item, {
                        selected: id,
                        backgroundColor: '#ffffff',
                        color: '#969696',
                        activeColor: '#000000',
                        title: 'Galaxy',
                        layout: 1 //1:horizontal, 2:vertical
                    });
                    break;
            }
        },
        // 添加块
        handleAddBlock(item) {
            const id = Date.now();
            switch (item.type) {
                case 1: // 核心数据
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            backgroundColor: '#FFFFFF',
                            title: '核心数据',
                            desc: ''
                        });
                    }
                    item.children.push({
                        ...coreDataInfo,
                        id,
                        blockName: `模块${item.children.length + 1}`
                    });
                    break;
                case 2: // 横向轮播
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            backgroundColor: '#FFFFFF',
                            desktopHeight: 800,
                            mobileHeight: 800
                        });
                    }
                    item.children.push({
                        ...bannerSlideInfo,
                        id,
                        blockName: `素材${item.children.length + 1}`
                    });
                    break;
                case 4: // 三模块卡片
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            backgroundColor: '#FFFFFF',
                            title: '品牌矩阵',
                            intro: ''
                        });
                    }
                    item.children.push({
                        ...cardSlideInfo,
                        id,
                        blockName: `素材${item.children.length + 1}`
                    });
                    break;
                case 5: // 产品卡片切换
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            backgroundColor: '#FFFFFF',
                            title: '旗舰产品'
                        });
                    }
                    item.children.push({
                        ...productCardSlideInfo,
                        id,
                        blockName: `素材${item.children.length + 1}`
                    });
                    break;
                case 10: // 发展历程
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            backgroundColor: '#000201',
                            backgroundImg: '',
                            mbBackgroundImg: '',
                            theme: 'style-1',
                            title: '发展历程'
                        });
                    }
                    item.children.push({
                        ...historyCardInfo,
                        id,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 11: // 产品多参数卡片
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            backgroundColor: '#FFFFFF',
                            title: '旗舰产品'
                        });
                    }
                    item.children.push({
                        ...productCardSlideInfo,
                        id,
                        blockName: `素材${item.children.length + 1}`
                    });
                    break;
                case 12: // 媒体推荐
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            backgroundColor: '#ffffff',
                            title: '媒体推荐'
                        });
                    }

                    item.children.push({
                        id,
                        status: 'add',
                        change: false,
                        blockName: `媒体${item.children.length + 1}`,
                        icon: ''
                    });
                    break;
                case 13: // 创新科技
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '创新科技',
                            backgroundColor: '#ffffff'
                        });
                    }
                    item.children.push({
                        ...innovationInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 14: // 荣誉奖项
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            backgroundColor: '#ffffff',
                            title: '荣誉奖项'
                        });
                    }

                    item.children.push({
                        id,
                        status: 'add',
                        change: false,
                        blockName: `素材${item.children.length + 1}`,
                        icon: ''
                    });
                    break;
                case 16: // 全球网点
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '全球网点',
                            desc: '',
                            backgroundColor: '#f7f7f7',
                            mapImage: '',
                            mbMapImage: ''
                        });
                    }

                    item.children.push({
                        ...globalNetworkInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 18: // 在星途
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '在星途',
                            backgroundColor: '#ffffff'
                        });
                    }

                    item.children.push({
                        ...historyCardInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 19: // 电池与续航技术
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '电池与续航技术',
                            backgroundColor: '#ffffff'
                        });
                    }

                    item.children.push({
                        ...batteryInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 20: // 电机与驱动
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '电机与驱动',
                            backgroundColor: '#ffffff'
                        });
                    }
                    item.children.push({
                        ...innovationInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 21: // 车架与结构
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '车架与结构',
                            backgroundColor: '#ffffff'
                        });
                    }

                    item.children.push({
                        ...batteryInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 22: // 智能互联
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '智能互联',
                            backgroundColor: '#ffffff'
                        });
                    }

                    item.children.push({
                        ...batteryInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 23: // 品牌文化
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '品牌文化',
                            backgroundColor: '#ffffff'
                        });
                    }

                    item.children.push({
                        ...brandCultureInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 24: // 安全与认证
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '安全与认证',
                            backgroundColor: '#ffffff',
                            backgroundImg: ''
                        });
                    }

                    item.children.push({
                        ...safetyCertInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 25: // 测试能力
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '测试能力',
                            backgroundColor: '#ffffff'
                        });
                    }

                    item.children.push({
                        ...batteryInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
                case 27: // 产业基地
                    if (item.children.length === 0) {
                        Object.assign(item, {
                            title: '产业基地展示',
                            backgroundColor: '#ffffff'
                        });
                    }

                    item.children.push({
                        ...batteryInfo,
                        id,
                        status: 'add',
                        change: false,
                        blockName: `卡片${item.children.length + 1}`
                    });
                    break;
            }

            if (this.selected === item.id && item.children.length === 1) {
                this.pageInfo.blockSelected = id;
            }
        },
        // 删除模块
        handleDelete(obj, i, type, source) {
            switch (type) {
                case 0: // 父模块
                    this.sectionsList.splice(i, 1);

                    if (obj.prop === 'tab') {
                        const orderList = [];
                        obj.children.forEach((item) => {
                            orderList.push(...item.order);
                        });
                        this.pageInfo.sections = this.sectionsList.filter((item) => !orderList.includes(item.id));
                    } else if (source) {
                        const info = source.children?.find((item) => obj.selected === item.id);
                        const index = info?.order?.indexOf(obj.id);
                        if (index > -1) {
                            info.order.splice(index, 0);
                        }
                    }

                    if (this.selected === obj.id) {
                        const sections = this.sectionsList.filter((r) => !r.pid);
                        if (sections[0]) {
                            this.handleChangeMenu(sections[0], 0, type);
                        } else {
                            this.pageInfo.selected = null;
                        }
                    }
                    break;
                case 1: // 子模块
                    const cid = obj.children[i]?.id;
                    obj.children.splice(i, 1);
                    if (this.blockSelected === cid) {
                        if (obj.children[0]) {
                            this.handleChangeMenu(obj, obj.children[0].id, type);
                        } else {
                            this.handleChangeMenu(obj, 0, type);
                        }
                    }
                    break;
            }
        },
        // 展开/隐藏子模块
        handleChildToggle(item) {
            if (item.pid) {
                const obj = this.sectionsList.find((sec) => sec.id === item.id);
                obj.unfold = !obj.unfold;
                return false;
            }
            item.unfold = !item.unfold;
        },
        // 更换模块
        handleChangeMenu(obj, blockId, type) {
            if (this.isMove) {
                return false;
            }

            const data = {
                id: obj.id,
                blockId,
                oldId: this.selected,
                oldBlockId: this.blockSelected
            };

            if (type === 0) {
                // 父级
                if (this.selected === obj.id) {
                    if (obj.block) {
                        fire('CHANGE.MENU.BEFORE', data);
                        fire(`CHANGE.MENU.${obj.type + 1}`, data);
                        fire('CHANGE.MENU.AFTER', data);
                        this.pageInfo.blockSelected = blockId;
                    }

                    return false;
                }
            } else if (type === 1) {
                // 子级
                if (this.selected === obj.id && this.blockSelected === blockId) {
                    return false;
                }
            }

            fire('CHANGE.MENU.BEFORE', data);
            this.pageInfo.selected = obj.id;
            this.pageInfo.blockSelected = blockId;
            fire(`CHANGE.MENU.${obj.type + 1}`, data);
            fire('CHANGE.MENU.AFTER', data);
        },
        // 移动排版
        handleMouseDown(item, index, ev, type) {
            const isTab = type === 'tab';
            const sectionsList = isTab ? this.getTabList(item) : this.sectionsList.filter((item) => !item.pid);
            if (sectionsList.length <= 1) {
                return false;
            }

            const parent = isTab ? this.$refs[`moduleItems${item.id}`][0] : this.$refs.items;
            const node = closest(ev.target, isTab ? '.module-item' : '.item', parent);
            if (!node) {
                return false;
            }
            const currentIndex = isTab ? index : sectionsList.findIndex((sec) => sec.id === item.id);
            const offset = getOffset(parent);
            let temp = null;
            let nodeRects = null;
            let len = sectionsList.length;
            let max = 0;
            let lastIndex = currentIndex;
            let currentMove = 0;
            const nodeTranslate = (cur, prev) => {
                cur.translateY += -prev.height;
                cur.top += -prev.height;
                prev.translateY += cur.height;
                prev.top += cur.height;
                cur.node.style.transitionDuration = '300ms';
                prev.node.style.transitionDuration = '300ms';
                cur.node.style.transform = `translate3d(0, ${cur.translateY}px, 0)`;
                prev.node.style.transform = `translate3d(0, ${prev.translateY}px, 0)`;
            };
            const moveFinish = (i, type) => {
                if (type === 1) {
                    // 下移
                    const cur = nodeRects[i];
                    const prev = nodeRects[i - 1];
                    nodeTranslate(cur, prev);
                    nodeRects[i] = prev;
                    nodeRects[i - 1] = cur;
                } else if (type === 0) {
                    // 上移
                    const cur = nodeRects[i + 1];
                    const prev = nodeRects[i];
                    nodeTranslate(cur, prev);
                    nodeRects[i] = cur;
                    nodeRects[i + 1] = prev;
                }
                lastIndex = i;
            };

            let curTop = 0;
            const { left, top } = getOffset(node);

            const _mousemove = (e) => {
                if (!this.isMove) {
                    this.isMove = true;
                    temp = node.cloneNode();
                    node.style.left = `${left + 20}px`;
                    node.style.top = `${top}px`;
                    node.classList.add('move');
                    node.style.transitionDuration = '0s';
                    temp.className = 'item item-empty';
                    parent.insertBefore(temp, node);
                    const childNodes = [...parent.childNodes].filter((item) => {
                        return item.nodeType === 1 && !item.classList.contains('move');
                    });

                    nodeRects = childNodes.map((item) => {
                        return {
                            top: getOffset(item, parent).top - offset.top,
                            translateY: 0,
                            height: item.offsetHeight,
                            node: item
                        };
                    });
                    const boxHeight = parent.scrollHeight;
                    max = boxHeight - (nodeRects[currentIndex + 1]?.top || boxHeight);
                    curTop = nodeRects[currentIndex].top;
                }

                const offsetY = Math.max(-curTop, Math.min(max, e.pageY - ev.pageY));
                node.style.transform = `translate3d(0, ${offsetY}px, 0)`;
                const moveY = offsetY + curTop;
                if (moveY - currentMove > 0) {
                    // 下移
                    for (let i = lastIndex + 1; i < len; i++) {
                        const cur = nodeRects[i];
                        if (moveY + 19 > cur.top) {
                            moveFinish(i, 1);
                            break;
                        }
                    }
                } else if (moveY - currentMove < 0) {
                    // 上移
                    for (let i = lastIndex - 1; i >= 0; i--) {
                        const cur = nodeRects[i];
                        if (moveY - 19 < cur.top) {
                            moveFinish(i, 0);
                            break;
                        }
                    }
                }

                currentMove = moveY;
                e.preventDefault();
                e.stopPropagation();
            };

            const _mouseup = (e) => {
                if (this.isMove) {
                    const emptyIndex = nodeRects.findIndex((rect) => rect.node === temp);
                    node.style.transitionDuration = '300ms';
                    node.style.left = `${left}px`;
                    node.style.transform = `translate3d(0, ${nodeRects[emptyIndex].translateY}px, 0)`;

                    setTimeout(() => {
                        parent.removeChild(temp);
                        node.style.transitionDuration = '0s';
                        node.classList.remove('move');
                        setTimeout(() => {
                            const moveIndex = isTab
                                ? emptyIndex
                                : this.sectionsList.findIndex((item) => item.id === sectionsList[emptyIndex].id);
                            if (moveIndex !== index) {
                                // 移动了
                                if (isTab) {
                                    const info = item.children.find((child) => item.selected === child.id);
                                    const curData = info.order[index];
                                    info.order.splice(index, 1);
                                    info.order.splice(moveIndex, 0, curData);
                                } else {
                                    console.log(moveIndex, index);
                                    const curData = this.sectionsList[index];
                                    this.sectionsList.splice(index, 1);
                                    this.sectionsList.splice(moveIndex, 0, curData);
                                }
                            } else {
                                node.style.transform = `translate3d(0, 0, 0)`;
                            }

                            this.$nextTick(() => {
                                [...parent.childNodes]
                                    .filter((item) => item.nodeType === 1)
                                    .forEach((node) => {
                                        node.style.cssText = '';
                                    });
                                this.isMove = false;
                            });
                        }, 30);
                    }, 300);
                }

                document.removeEventListener('mousemove', _mousemove);
                document.removeEventListener('mouseup', _mouseup);
                e.preventDefault();
            };

            document.addEventListener('mousemove', _mousemove);
            document.addEventListener('mouseup', _mouseup);
            ev.preventDefault();
            ev.stopPropagation();
        },
        // 子模块移动
        handleChildMouseDown(item, index, ev) {
            if (item.children.length <= 1) {
                return false;
            }
            const parent = this.$refs[`blockItems${item.id}`][0];
            const node = closest(ev.target, '.block-item', parent);
            if (!node) {
                return false;
            }

            const offset = getOffset(parent);
            let temp = null;
            let nodeRects = null;
            let len = item.children.length;
            let max = 0;
            let lastIndex = index;
            let currentMove = 0;
            const nodeTranslate = (cur, prev) => {
                cur.translateY += -prev.height;
                cur.top += -prev.height;
                prev.translateY += cur.height;
                prev.top += cur.height;
                cur.node.style.transitionDuration = '300ms';
                prev.node.style.transitionDuration = '300ms';
                cur.node.style.transform = `translate3d(0, ${cur.translateY}px, 0)`;
                prev.node.style.transform = `translate3d(0, ${prev.translateY}px, 0)`;
            };
            const moveFinish = (i, type) => {
                if (type === 1) {
                    // 下移
                    const cur = nodeRects[i];
                    const prev = nodeRects[i - 1];
                    nodeTranslate(cur, prev);
                    nodeRects[i] = prev;
                    nodeRects[i - 1] = cur;
                } else if (type === 0) {
                    // 上移
                    const cur = nodeRects[i + 1];
                    const prev = nodeRects[i];
                    nodeTranslate(cur, prev);
                    nodeRects[i] = cur;
                    nodeRects[i + 1] = prev;
                }
                lastIndex = i;
            };

            let curTop = 0;
            const { left, top } = getOffset(node);
            const _mousemove = (e) => {
                if (!this.isMove) {
                    this.isMove = true;
                    temp = node.cloneNode();
                    node.classList.add('child-move');
                    node.style.transitionDuration = '0s';
                    node.style.top = `${top}px`;
                    node.style.left = `${left + 20}px`;
                    temp.className = 'block-item item-empty';
                    parent.insertBefore(temp, node);
                    const childNodes = [...parent.childNodes].filter((item) => {
                        return (
                            item.nodeType === 1 &&
                            !item.classList.contains('child-move') &&
                            !item.classList.contains('block-item-plus')
                        );
                    });

                    nodeRects = childNodes.map((item) => {
                        return {
                            top: getOffset(item, parent).top - offset.top,
                            translateY: 0,
                            height: item.offsetHeight,
                            node: item
                        };
                    });
                    const boxHeight = parent.scrollHeight;
                    max = Math.max(0, boxHeight - (nodeRects[index + 1]?.top || boxHeight) - 32);
                    curTop = nodeRects[index].top;
                }

                const offsetY = Math.max(-curTop, Math.min(max, e.pageY - ev.pageY));
                node.style.transform = `translate3d(0, ${offsetY}px, 0)`;
                const moveY = offsetY + curTop;
                if (moveY - currentMove > 0) {
                    // 下移
                    for (let i = lastIndex + 1; i < len; i++) {
                        const cur = nodeRects[i];
                        if (moveY + 19 > cur.top) {
                            moveFinish(i, 1);
                            break;
                        }
                    }
                } else if (moveY - currentMove < 0) {
                    // 上移
                    for (let i = lastIndex - 1; i >= 0; i--) {
                        const cur = nodeRects[i];
                        if (moveY - 19 < cur.top) {
                            moveFinish(i, 0);
                            break;
                        }
                    }
                }

                currentMove = moveY;
                e.preventDefault();
                e.stopPropagation();
            };

            const _mouseup = (e) => {
                if (this.isMove) {
                    const emptyIndex = nodeRects.findIndex((rect) => rect.node === temp);
                    node.style.transitionDuration = '300ms';
                    node.style.left = `${left}px`;
                    node.style.transform = `translate3d(0, ${nodeRects[emptyIndex].translateY}px, 0)`;

                    setTimeout(() => {
                        parent.removeChild(temp);
                        node.style.transitionDuration = '0s';
                        node.classList.remove('child-move');
                        setTimeout(() => {
                            if (emptyIndex !== index) {
                                // 移动了
                                const curData = item.children[index];
                                item.children.splice(index, 1);
                                item.children.splice(emptyIndex, 0, curData);
                            } else {
                                node.style.transform = `translate3d(0, 0, 0)`;
                            }

                            this.$nextTick(() => {
                                [...parent.childNodes]
                                    .filter((item) => item.nodeType === 1)
                                    .forEach((node) => {
                                        node.style.cssText = '';
                                    });
                                this.isMove = false;
                            });
                        }, 30);
                    }, 300);
                }
                document.removeEventListener('mousemove', _mousemove);
                document.removeEventListener('mouseup', _mouseup);
                e.preventDefault();
            };

            document.addEventListener('mousemove', _mousemove);
            document.addEventListener('mouseup', _mouseup);
            ev.preventDefault();
            ev.stopPropagation();
        },
        // 获取标签下的模块
        getTabList(obj) {
            const order = obj.children?.find((item) => obj.selected === item.id)?.order;
            if (order) {
                const map = {};
                this.sectionsList.forEach((item, index) => {
                    map[item.id] = {
                        index,
                        ...item
                    };
                });
                return order.filter((key) => map[key]).map((key) => map[key]);
            }

            return [];
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.left-menu {
    width: 240px;
    min-width: 240px;
    background-color: $c1;
    box-sizing: border-box;
    height: 100%;
    position: relative;
    border-right: 1px solid $white-simple;

    .title {
        height: 46px;
        padding-top: 8px;
        border-bottom: 1px solid $white-light;
        position: relative;
        padding-left: 16px;

        .name {
            color: $gray-dark;
            font-size: $fs16;
            font-weight: 500;
            position: relative;
            padding-left: 5px;

            &:before {
                content: '';
                position: absolute;
                left: 0;
                top: 50%;
                width: 2px;
                height: 12px;
                border-radius: 2px;
                background-color: $blue;
                margin-top: -6px;
            }
        }
    }

    .items {
        position: relative;
        background-color: $c1;
        overflow-y: auto;

        .tabs-wrap {
            height: 38px;

            ::v-deep {
                .ant-tabs-bar {
                    margin: 0;
                    border-bottom: 0 none;
                }

                .ant-tabs-tab {
                    margin: 0;
                    line-height: 38px;
                    padding: 0 8px;
                    font-size: 12px;
                }
            }
        }

        .item {
            width: 100%;
            min-height: 38px;
            border-bottom: 1px solid $white-simple;
            background-color: $c1;
            box-sizing: content-box;

            &.disabled,
            .disabled {
                opacity: 0.5;
            }

            &.tab-item {
                background-color: rgba($purple, 0.01);
            }

            .btn-box {
                ::v-deep {
                    .btn-plus {
                        font-size: 12px;
                        cursor: pointer;
                        line-height: 32px;
                        padding-left: 26px;
                    }

                    .anticon {
                        margin-right: 8px;
                    }
                }
            }

            .module-items {
                min-height: 12px;
                position: relative;

                .item {
                    border-bottom: 0 none;
                }
            }

            &.item-empty,
            .item-empty {
                background-color: rgba($c0, 0.1);
            }

            .tips {
                position: absolute;
                right: 0;
                top: 0;
                width: 15px;
                height: 15px;
                z-index: 10;

                .dot {
                    width: 5px;
                    height: 5px;
                    border-radius: 5px;
                    background-color: $red;
                }
            }

            .icon-box {
                width: 20px;
                height: 100%;
                border-radius: 6px;

                .menu-icon {
                    width: 16px;
                    height: 16px;
                }

                .menu-move {
                    display: none;
                    width: 12px;
                    height: 12px;
                }

                &:hover {
                    background-color: rgba($c0, 0.1);
                }
            }

            .eye-box,
            .del-box {
                height: 38px;
                width: 20px;
                border-radius: 6px;
                display: none;

                .anticon {
                    font-size: 16px;
                    color: $gray-dark;
                    font-weight: bold;
                }

                &:hover {
                    background-color: rgba($c0, 0.1);
                }
            }

            &.move,
            .move,
            .child-move {
                position: fixed;
                background-color: $white-light;
                left: 20px;
                box-shadow: 3px 3px 12px rgba($c0, 0.2);
                z-index: 5;
                border-radius: 6px;
                width: 239px;

                .item-wrap {
                    border-radius: 6px;
                }

                .icon-box {
                    &:hover {
                        background-color: transparent !important;
                    }

                    .menu-icon {
                        display: none !important;
                    }

                    .menu-move {
                        display: block !important;
                    }
                }

                .more-box,
                .eye-box,
                .del-box,
                .block-items,
                .tabs-wrap,
                .module-items,
                .btn-box {
                    display: none !important;
                }
            }
        }

        .block-items {
            width: 100%;
            box-sizing: border-box;
            padding-left: 24px;
            position: relative;

            .block-item {
                width: 100%;
                height: 38px;
                padding: 0 4px 0 24px;
                box-sizing: border-box;
                cursor: pointer;
                border-radius: 8px;
                position: relative;

                &.child-move {
                    left: 44px;
                    width: 215px;
                    position: fixed;
                }

                &:hover {
                    background-color: $white-light;

                    .menu-move {
                        display: block;
                    }

                    .menu-icon {
                        display: none;
                    }

                    .del-box {
                        display: flex;
                    }
                }

                .name {
                    padding-left: 4px;
                }

                &.selected {
                    background-color: $white-simple;
                }
            }

            .block-item-plus {
                color: $blue;
                font-size: 12px;
                cursor: pointer;
                line-height: 32px;
                padding-left: 26px;

                .anticon {
                    margin-right: 8px;
                }

                &:hover {
                    text-decoration: underline;
                }
            }
        }

        .item-wrap {
            width: 100%;
            height: 38px;
            cursor: pointer;
            position: relative;
            padding: 0 4px 0 24px;
            box-sizing: border-box;

            .more-box {
                height: 38px;
                width: 20px;
                position: absolute;
                left: 4px;
                top: 0;
                border-radius: 6px;

                &.off {
                    .anticon {
                        @include rotate(-90deg);
                    }
                }

                .anticon {
                    font-size: 12px;
                    color: $gray-light;
                    font-weight: bold;
                    transition: all 0.3s;
                }

                &:hover {
                    background-color: rgba($c0, 0.1);
                }
            }

            &:hover {
                background-color: $white-light;

                .menu-move {
                    display: block;
                }

                .menu-icon {
                    display: none;
                }

                .eye-box,
                .del-box {
                    display: flex;
                }
            }

            &.selected {
                background-color: $white-simple;
            }
        }

        .move {
            cursor: ns-resize;
        }

        .name {
            font-size: $fs12;
            color: $gray-dark;
            @include flex(1);
            @extend %ellipsis-basic;
            box-sizing: border-box;
            padding-left: 8px;
        }
    }
}
</style>
