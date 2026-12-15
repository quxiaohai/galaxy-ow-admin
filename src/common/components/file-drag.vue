<script>
import getOffset from 'lib/dom/getOffset';
import closest from 'lib/dom/closest';

export default {
    name: 'file-drag',
    props: {
        tag: {
            type: String,
            default: 'div'
        },
        // 子模块标签名，或者类名
        childTag: {
            type: String,
            default: '.drag-item'
        },
        // 阻止移动标签名，或者类名
        stopTag: {
            type: String,
            default: '.drag-stop'
        }
    },
    render(h) {
        return h(this.tag, {
            style: {
                position: 'relative'
            },
            on: {
                mousedown: this.handleMouseDown
            }
        }, this.$slots.default);
    },
    methods: {
        /******
         *  计算模块位置， 只要占位上下各超过1/2，则占位成功
         * @param x 坐标
         * @param y 坐标
         * @param offset 父模块偏移量
         * @param index 当前移动模块
         */
        computeMod(x, y, offset, index) {
            const len = this.nodeList.length;
            const oLeft = offset.left;
            const oTop = offset.top;
            const curObj = this.nodeList[index];
            const moveX = curObj.offset.left + x - oLeft;
            const moveY = curObj.offset.top + y - oTop;
            // 左下角坐标
            const lbX = moveX;
            const lbY = moveY + curObj.height;
            // 右上角坐标
            const rtX = moveX + curObj.width;
            const rtY = moveY;
            // 右下角坐标
            const rbX = moveX + curObj.width;
            const rbY = moveY + curObj.height;

            for (let i = 0; i < len; i++) {
                const obj = this.nodeList[i];
                if (!obj) {
                    continue;
                }

                // 当前模块中间坐标
                const w = obj.width / 2;
                const h = obj.height / 2;
                const left = obj.offset.left - oLeft + w;
                const top = obj.offset.top - oTop + h;

                if ((moveX <= left && moveY <= top && moveX > left - w && moveY > top - h)
                    || (lbX <= left && lbY >= top && lbX > left - w && lbY < top + h)
                    || (rtX >= left && rtY <= top && rtX < left + w && rtY > top - h)
                    || (rbX >= left && rbY >= top && rbX < left + w && rbY < top + h)) {
                    // 最后
                    if (this.lastIndex !== i) {

                        if (this.opacityNode) {
                            this.$el.removeChild(this.opacityNode);
                            this.opacityNode = null;
                        }

                        let node = obj.node;
                        // 向右移动
                        if (this.lastIndex < i) {
                            node = this.nodeList[i + 1]?.node;
                        }

                        const dom = obj.node.cloneNode();
                        dom.style.opacity = 0;
                        dom.style.width = obj.width + 'px';
                        dom.style.height = obj.height + 'px';
                        if (node) {
                            node.parentNode.insertBefore(dom, node);
                        } else {
                            obj.node.parentNode.appendChild(dom);
                        }

                        this.opacityNode = dom;
                        this.lastIndex = i;
                        this.initChildNodes();
                        break;
                    }
                }
            }
        },
        // 移动模块
        handleMouseDown(ev) {

            if (closest(ev.target, this.stopTag, this.$el)) {
                return false;
            }

            const node = closest(ev.target, this.childTag, this.$el);
            if (!node) {
                return false;
            }

            this.initChildNodes();
            const index = parseInt(node.dataset.index);
            const obj = this.nodeList[index];
            if (!obj) {
                return false;
            }

            const offset = getOffset(this.$el);
            const boxWidth = this.$el.offsetWidth;
            const boxHeight = this.$el.offsetHeight;
            const boxStyle = this.$el.cloneNode().style.cssText;
            // 移动的dom的style
            const moveNodeStyle = node.cloneNode().style.cssText;
            this.$el.style.width = boxWidth + 'px';
            this.$el.style.height = boxHeight + 'px';

            const dom = node.cloneNode();
            dom.style.opacity = 0;
            dom.style.width = obj.width + 'px';
            dom.style.height = obj.height + 'px';
            node.parentNode.insertBefore(dom, node);
            // 当前空白位dom
            this.opacityNode = dom;
            this.lastIndex = index;

            node.style.position = 'absolute';
            node.style.left = obj.offset.left - offset.left + 'px';
            node.style.top = obj.offset.top - offset.top + 'px';
            node.style.zIndex = 99;
            node.dataset.drag = 'move';

            const pageX = ev.pageX;
            const pageY = ev.pageY;
            const minX = offset.left - obj.offset.left;
            const maxX = boxWidth + minX - obj.width;
            const minY = offset.top - obj.offset.top;
            const maxY = boxHeight + minY - obj.height;

            const _mousemove = ev => {
                const x = Math.max(minX, Math.min(maxX, ev.pageX - pageX));
                const y = Math.max(minY, Math.min(maxY, ev.pageY - pageY));

                this.computeMod(x, y, offset, index);

                node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
                ev.preventDefault();
            };

            const _mouseup = () => {
                document.removeEventListener('mousemove', _mousemove);
                document.removeEventListener('mouseup', _mouseup);

                if (!this.opacityNode) {
                    return false;
                }

                const opaOffset = getOffset(this.opacityNode);
                const moveX = opaOffset.left - obj.offset.left;
                const moveY = opaOffset.top - obj.offset.top;
                node.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
                node.style.transition = 'transform 0.3s';
                this.nodeList[this.opacityNode.dataset.index].node = node;

                setTimeout(() => {
                    const parent = node.parentNode;
                    node.style.cssText = moveNodeStyle;
                    this.$el.style.cssText = boxStyle;
                    node.removeAttribute('data-drag');
                    parent.replaceChild(node, this.opacityNode);
                    this.opacityNode = null;
                    this.lastIndex = null;

                    const sort = [];
                    this.nodeList.forEach(item => {
                        sort.push(item.node.dataset.old);
                        item.node.removeAttribute('data-old');
                        item.node.removeAttribute('data-index');
                    });

                    this.$emit('change', sort);

                }, 300);
            };

            document.addEventListener('mousemove', _mousemove);
            document.addEventListener('mouseup', _mouseup);

            ev.preventDefault();
        },
        // 初始化子模块
        initChildNodes() {
            this.nodeList = [];
            let width = 0;
            let height = 0;
            let index = 0;
            const tag = this.childTag.replace(/\./g, '');
            Array.prototype.slice.apply(this.$el.childNodes).forEach(node => {
                if (node.nodeType === 1) {

                    if (node.dataset.drag === 'move') {
                        return false;
                    }

                    if (node.classList.contains(tag)
                        || node.tagName.toLocaleLowerCase() === tag.toLocaleLowerCase()) {
                        const offset = getOffset(node);

                        // 计算宽高
                        if (width === 0) {
                            width = node.offsetWidth;
                            height = node.offsetHeight;
                        }

                        // 记录初始顺序
                        if (!node.dataset.old) {
                            node.setAttribute('data-old', index);
                        }
                        node.setAttribute('data-index', index);
                        this.nodeList.push({
                            node,
                            offset,
                            width,
                            height
                        });
                        index++;
                    }
                }
            });
        }
    }
};
</script>
