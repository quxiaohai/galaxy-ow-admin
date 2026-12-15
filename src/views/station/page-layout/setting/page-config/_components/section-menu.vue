<template>
    <a-dropdown v-model="visible" class="flex-left" :trigger="['click']">
        <span class="btn-plus"><a-icon type="plus"/>添加模块</span>
        <div class="section-box" slot="overlay">
            <!--            <div class="search-wrap">-->
            <!--                <a-input-search-->
            <!--                    v-model="searchText"-->
            <!--                    @click.native.prevent.s.stop-->
            <!--                    @change="handleSearch"/>-->
            <!--            </div>-->
            <template v-for="(menu, i) in menuList">
                <div class="title" :key="i">{{ menu.title }}</div>
                <ul class="section-items flex-top" :key="`ul_${i}`">
                    <li
                        v-for="item in menu.sections"
                        :key="item.type"
                        :class="{disabled: item.disabled}"
                        @click="handleAddModule(item)"
                        class="section-item flex-center">
                        <div class="cover flex-center">
                            <img class="menu-icon" :src="item.icon" alt=""/>
                        </div>
                        <span class="menu-name">{{ item.name }}</span>
                    </li>
                </ul>
            </template>
        </div>
    </a-dropdown>
</template>

<script>
import { PAGE_CLASSIFY_SECTIONS } from 'common/util/enum-map';
import clone from 'lib/json/clone';

export default {
    name: 'section-menu',
    props: {
        // 排除的模块
        exclude: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    data() {
        return {
            searchText: '',
            visible: false
        };
    },
    watch: {
        visible(v) {
            !v && setTimeout(() => {
                this.searchText = '';
            }, 300);
        }
    },
    computed: {
        menuList() {
            const sections = this.$store.state.pageConfig.sections;
            let menus = clone(PAGE_CLASSIFY_SECTIONS);
            const isExclude = this.exclude?.length > 0;
            menus.forEach(menu => {
                if (isExclude) {
                    menu.sections = menu.sections.filter(c => !this.exclude.includes(c.type));
                }
                menu.sections.forEach(item => {
                    item.disabled = false;
                    if (item.limit) {
                        const len = sections.filter(sec => sec.type === item.type).length;
                        item.disabled = len >= item.limit;
                    }
                });
            });

            // if (this.searchText !== '') {
            //     return menus.filter(item => item.name.includes(this.searchText));
            // }

            return menus;
        }
    },
    methods: {
        // 搜索
        handleSearch(ev) {
            this.searchText = ev.target.value.trim();
        },
        handleAddModule(item) {
            if (item.disabled) {
                return false;
            }
            this.visible = false;
            this.$emit('add', item);
        }
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.btn-plus {
    color: $blue;
    font-size: 14px;
    cursor: pointer;
    line-height: 32px;
    padding-left: 14px;

    .anticon {
        margin-right: 8px;
    }

    &:hover {
        text-decoration: underline;
    }
}

.section-box {
    width: 438px;
    box-shadow: 3px 3px 12px rgba($c0, 0.2);
    background-color: $c1;
    border-radius: 8px;
    color: $gray-dark;
    padding: 16px;
    box-sizing: border-box;

    .search-wrap {
        padding: 14px 14px 7px;
    }

    .title {
        font-size: 14px;
        font-weight: bold;
        line-height: 36px;
        border-bottom: 1px solid $white-simple;
    }

    .section-items {
        flex-wrap: wrap;
        padding: 8px;
    }

    .section-item {
        transition: all 0.5s;
        cursor: pointer;
        width: 60px;
        flex-direction: column;
        border-radius: 10px;
        margin: 6px 6px 0 0;
        padding-bottom: 6px;

        &:nth-child(6n) {
            margin-right: 0;
        }

        &:hover {
            background-color: rgba($blue, 0.2);
        }

        &.disabled {
            cursor: not-allowed;

            &:hover {
                background-color: transparent;
            }

            opacity: 0.5;
        }
    }

    .cover {
        width: 100%;
        height: 30px;
    }

    .menu-icon {
        width: 24px;
        height: 24px;
    }

    .menu-name {
        font-size: 12px;
        transform: scale(0.85);
        line-height: 16px;
        max-height: 32px;
        @include line-clamp(2);
        text-align: center;
    }
}
</style>
