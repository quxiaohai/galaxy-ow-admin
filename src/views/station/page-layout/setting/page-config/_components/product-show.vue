<template>
    <div class="product-info flex-top" v-if="product">
        <div class="cover flex-center">
            <media-show :url="product.product.url" />
        </div>
        <div class="info">
            <div class="name">{{ product.product.name }}</div>
            <div class="spec" v-if="product.spec">规格：{{ product.spec }}</div>
            <div class="price">销售价：￥{{ product.price }}</div>
        </div>
        <div class="close flex-center">
            <a-icon type="close-circle" />
        </div>
    </div>
</template>

<script>
import mediaShow from 'common/components/media-show';

export default {
    name: 'product-show',
    props: {
        dataSource: Array
    },
    model: {
        prop: 'dataSource',
        event: 'change'
    },
    components: {
        mediaShow
    },
    watch: {
        dataSource() {
            this.triggerGrid();
        }
    },
    mounted() {
        this.triggerGrid();
    },
    computed: {
        getGridMap() {
            const map = {};

            this.dataSource?.forEach(item => {
                const key = item.product?.serialNumber;
                if (!map[key]) {
                    map[key] = [];
                }

                map[key].push(item);
            });

            return map;
        },
        getGridData() {
            const list = [];
            const map = this.getGridMap;
            Object.keys(map).forEach(key => {
                const len = map[key].length;
                map[key].forEach((item, i) => {
                    item.rowSpan = i === 0 ? len : 0;
                    list.push(item);
                });
            });

            return list;
        },
        product() {
            return this.getGridData[0] || null;
        }
    },
    methods: {
        handleDelete(obj) {
            this.$emit(
                'change', [
                    this.getGridData.filter(item => item.id !== obj.id)
                ]);
        },
        // 触发事件派发
        triggerGrid() {
            this.$emit('grid', this.getGridMap);
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static.scss';

.product-info {
    background-color: rgba($white-simple, 0.5);
    padding: 12px;
    position: relative;

    &:hover {
        .close {
            opacity: 1;
        }
    }

    .close {
        position: absolute;
        right: 0;
        top: 0;
        opacity: 0;
        transition: all 0.3s;
        cursor: pointer;

        &:hover {
            .anticon {
                color: $blue;
            }
        }

        .anticon {
            font-size: 16px;
        }
    }

    .cover {
        height: 80px;
        width: 80px;
        margin-right: 8px;
        border: 1px solid $white-dark;
    }

    .info {
        font-size: $fs14;
        color: $gray-dark;
        flex: 1;
    }

    .name {
        max-width: 200px;
        line-height: 26px;
        @extend %ellipsis-basic;
    }

    .spec {
        font-size: $fs12;
        color: $gray-light;
        line-height: 16px;
    }
}

.code-box {
    text-align: center;
    font-size: $fs14;
    color: $gray-dark;
}
</style>
