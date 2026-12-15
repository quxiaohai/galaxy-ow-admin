<template>
    <div class="m-scroll-loading flex-center" v-if="show">
        <span class="line bd-b"></span><span class="text">{{ finish ? '哎呀，扯到底了...' : text }}</span><span
        class="line bd-b"></span>
    </div>
</template>
<script>

import debounce from 'lib/util/debounce';

export default {
    props: {
        lower: {// 距离底部多远开始加载
            type: Number,
            default: 50
        },
        show: {
            type: Boolean,
            default: false
        },
        loading: {// 是否允许加载
            type: Boolean,
            default: false
        },
        finish: {// 是否全部加载完
            type: Boolean,
            default: false
        },
        text: {
            type: String,
            default: '玩儿命加载中…'
        },
        node: {
            type: Node,
            default() {
                return document.body;
            }
        }
    },
    data() {
        return {
            lastScrollTop: 0,
            isScroll: true
        };
    },
    computed: {
        loadState() {
            return this.loading && this.show && !this.finish;
        }
    },
    mounted() {
        this.debounce = debounce(this.scroll, 20);
        this.bind();
    },
    destroyed() {
        this.unbind();
    },
    watch: {
        node(n, o) {
            if (this.loadState) {
                this.unbind(o);
                this.bind();
            }
        },
        loading(bool) {
            if (bool) {
                this.bind();
            } else {
                this.unbind();
            }
        }
    },
    methods: {
        pos() {
            const clientHeight = this.node === document.body ? window.innerHeight : this.node.clientHeight;
            const scrollTop = this.node === document.body ? window.scrollY || document.documentElement.scrollTop : this.node.scrollTop;
            const top = this.node.scrollHeight - clientHeight;
            return {height: clientHeight, scrollTop: scrollTop, top: top};
        },
        bind() {
            if (this.node === document.body) {
                document.addEventListener('scroll', this.debounce);
            } else if (this.node) {
                this.node.addEventListener('scroll', this.debounce);
            }
        },
        unbind(o) {
            if ((o || this.node) === document.body) {
                document.removeEventListener('scroll', this.debounce);
            } else if (this.node) {
                this.node.removeEventListener('scroll', this.debounce);
            }
        },
        scroll() {
            if (!this.loadState) return;
            const pos = this.pos();
            if (this.isScroll && pos.scrollTop > this.lastScrollTop && (pos.top - pos.scrollTop) <= this.lower) {
                this.isScroll = false;
                this.$emit('load', {top: pos.scrollTop});
                setTimeout(() => {
                    this.isScroll = true;
                }, 50);
            }
            this.lastScrollTop = pos.scrollTop;
        }
    }
};
</script>
<style lang="scss" scoped>
@import "common/style/static";

.m-scroll-loading {
    height: 47px;
    width: 100%;

    .text {
        color: $gray-light;
        font-size: 12px;
        padding: 0 4.266%;
    }

    .line {
        width: 14.5%;
        height: 0;
        background-color: rgba($c0, 0.08);
    }
}
</style>
