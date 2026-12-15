<template>
    <div class="page-search-box flex-between-top" ref="searchBox">
        <div class="form-box flex-top" ref="formBox" :style="boxStyle">
            <a-form layout="inline" ref="form" :style="formStyle">
                <slot name="form"></slot>
            </a-form>
            <div class="more flex-right" :class="{ on: isMore }" @click="isMore = !isMore" v-if="showMoreBtn">
                {{ isMore ? '折叠' : '高级搜索' }}<i class="iconfont icon-double-down"></i>
            </div>
        </div>
        <div class="btn-group flex-right">
            <slot name="search"></slot>
        </div>
    </div>
</template>

<script>
export default {
    name: 'search-box',
    computed: {
        screenWidth() {
            return this.$store.state.screenWidth;
        },
        boxStyle() {
            const style = {
                height: (this.isMore ? this.scrollHeight : 40) + 'px'
            };
            if (this.width > 0) {
                style.width = this.width + 'px';
            }

            if (this.ani) {
                style.transition = 'height 0.3s';
            }

            return style;
        },
        formStyle() {
            return {
                width: this.width - 80 + 'px'
            };
        }
    },
    data() {
        return {
            isMore: false,
            showMoreBtn: false,
            scrollHeight: 40,
            ani: false,
            width: 0
        };
    },
    watch: {
        screenWidth() {
            this.initSum();
        },
        isMore() {
            this.$broadcast_.emit('search-box-change');
        }
    },
    mounted() {
        this.initSum();
    },
    methods: {
        // 初始化
        initSum() {
            clearTimeout(this.timer);
            this.timer = setTimeout(() => {
                this.scrollHeight = 40;
                this.ani = false;
                this.$nextTick(() => {
                    const width = this.$el.offsetWidth;
                    // const scrollHeight = this.$refs.formBox.scrollHeight;
                    const scrollHeight = this.$refs?.form?.$el?.offsetHeight;
                    this.scrollHeight = scrollHeight;
                    this.showMoreBtn = scrollHeight > 50;
                    this.width = width - 160;
                    this.ani = true;
                    this.$nextTick(() => {
                        this.scrollHeight = this.$refs.form.$el.offsetHeight;
                    });
                });
            }, 200);
        }
    }
};
</script>
<style lang="scss" scoped>
@media screen and (max-width: 1000px) {
    .page-search-box {
        width: 100% !important;
        position: relative;

        .btn-group {
            position: absolute;
            left: 160px;
            top: 8px;
        }

        .form-box {
            width: 100%;

            .more {
                position: absolute;
                left: 12px;
                top: 8px;
                justify-content: flex-start;
            }

            .ant-form {
                width: 100vw !important;
                padding-top: 46px;

                ::v-deep .ant-form-item {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;

                    .ant-col, .ant-form-item-label {
                        width: auto;
                    }

                    .ant-form-item-label {
                        padding-right: 8px;
                        padding-top: 2px;
                    }
                }
            }
        }
    }
}
</style>
