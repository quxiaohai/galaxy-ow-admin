<template>
    <div class="section-list">
        <template v-for="(menu, i) in menuList">
            <div class="title flex-left" :key="i">
                <span class="name">{{ menu.title }}</span>
            </div>
            <ul class="section-items flex-top" :key="i">
                <li
                    v-for="item in menu.sections"
                    :key="item.type"
                    :class="{disabled: item.disabled}"
                    @click="handleAddModule(item)"
                    class="section-item flex-center">
                    <div class="cover flex-center">
                        <img class="menu-icon" :src="item.icon" alt=""/>
                    </div>
                    <span class="menu-name" title="item.name">{{ item.name }}</span>
                </li>
            </ul>
        </template>
    </div>
</template>

<script>
import { PAGE_CLASSIFY_SECTIONS } from 'common/util/enum-map';
import clone from 'lib/json/clone';

export default {
    name: 'section-list',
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

            return menus;
        }
    },
    methods: {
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

.section-list {
    width: 280px;
    background-color: $c1;
    color: $gray-dark;
    box-sizing: border-box;
    border-right: 1px solid $white-light;
    overflow: auto;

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

        &:nth-child(4n) {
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
