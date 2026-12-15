import E from 'wangeditor';
import formatNum from 'common/util/format-num';
import getOffset from 'lib/dom/getOffset';
import colors from './colors';
import layer from 'common/plugin/dialog';
import { bus } from 'lib/comp/bus';

const { $, PanelMenu, Panel } = E;

// 第一，菜单 class ，Button 菜单继承 BtnMenu class
export class PaddingExtend extends PanelMenu {
    constructor(editor) {
        // data-title属性表示当鼠标悬停在该按钮上时提示该按钮的功能简述
        const $elem = E.$(`<div class="w-e-menu" data-title="设置填充大小">
               <svg t="1632464737836" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2662" width="14" height="14"><path d="M192 128a64 64 0 0 0-64 64v640a64 64 0 0 0 64 64h640a64 64 0 0 0 64-64v-640a64 64 0 0 0-64-64h-640m0-128h640a192 192 0 0 1 192 192v640a192 192 0 0 1-192 192h-640a192 192 0 0 1-192-192v-640a192 192 0 0 1 192-192z" fill="#999999" p-id="2663"></path><path d="M640 192m0 64l0 0q0 64-64 64l-128 0q-64 0-64-64l0 0q0-64 64-64l128 0q64 0 64 64Z" fill="#999999" p-id="2664"></path><path d="M640 704m0 64l0 0q0 64-64 64l-128 0q-64 0-64-64l0 0q0-64 64-64l128 0q64 0 64 64Z" fill="#999999" p-id="2665"></path><path d="M832 640m-64 0l0 0q-64 0-64-64l0-128q0-64 64-64l0 0q64 0 64 64l0 128q0 64-64 64Z" fill="#999999" p-id="2666"></path><path d="M320 640m-64 0l0 0q-64 0-64-64l0-128q0-64 64-64l0 0q64 0 64 64l0 128q0 64-64 64Z" fill="#999999" p-id="2667"></path></svg>
               </div>`);
        super($elem, editor);
    }

    // 菜单点击事件
    clickHandler() {
        const editor = this.editor;
        const isSelectEmpty = editor.selection.isSelectionEmpty();

        if (isSelectEmpty) {
            // 选区范围是空的，插入并选中一个“空白”
            editor.selection.createEmptyRange();
        }

        if (isSelectEmpty) {
            // 需要将选区范围折叠起来
            editor.selection.collapseRange();
            editor.selection.restoreSelection();
        }
        this.createPanel();
    }

    // 创建输入框
    createPanel() {
        const conf = createPanelConf(this.editor);
        const panel = new Panel(this, conf);
        panel.create();
    }

    tryChangeActive() {
        try {
            const dom = this.editor.$toolbarElem.elems[0].querySelector('.w-e-menu-tooltip');
            dom.style.visibility = 'hidden';
        } catch (e) {
        }
    }
}

function createPanelConf(editor) {
    // panel 中需要用到的id
    const inputTop = 'padding-extend-top';
    const inputBottom = 'padding-extend-bottom';
    const inputLeft = 'padding-extend-left';
    const inputRight = 'padding-extend-right';
    const setButton = 'padding-extend-setbutton';

    return {
        width: 300,
        height: 0,
        // panel 中可包含多个 tab
        tabs: [
            {
                // tab 的标题
                title: '填充大小（像素）',
                // 模板
                tpl: `<div>
                        <input
                            id="${inputTop}"
                            type="text"
                            class="block"
                            placeholder="选中元素顶部距离（像素）"/>
                        </td>
                        <input
                            id="${inputBottom}"
                            type="text"
                            class="block"
                             placeholder="选中元素底部距离（像素）"/>
                        </td>
                        <input
                            id="${inputLeft}"
                            type="text"
                            class="block"
                             placeholder="选中元素左侧距离（像素）"/>
                        </td>
                        <input
                            id="${inputRight}"
                            type="text"
                            class="block"
                             placeholder="选中元素右侧距离（像素）"/>
                        </td>
                        <div class="w-e-button-container">
                            <button type="button" id="${setButton}" class="right">
                                设置
                            </button>
                        </div>
                    </div>`,
                // 事件绑定
                events: [
                    // 插入链接
                    {
                        selector: '#' + setButton,
                        type: 'click',
                        fn: () => {
                            const it = $('#' + inputTop);
                            const ib = $('#' + inputBottom);
                            const il = $('#' + inputLeft);
                            const ir = $('#' + inputRight);
                            const itValue = formatNum(it?.elems?.[0]?.value, 0) || 0;
                            const ibValue = formatNum(ib?.elems?.[0]?.value, 0) || 0;
                            const ilValue = formatNum(il?.elems?.[0]?.value, 0) || 0;
                            const irValue = formatNum(ir?.elems?.[0]?.value, 0) || 0;
                            const padding = `${itValue}px ${irValue}px ${ibValue}px ${ilValue}px`;
                            const target = editor.selection.getSelectionContainerElem().elems[0];
                            if (target) {
                                const wrap = target.getAttribute('contenteditable');
                                if (wrap) {
                                    /// 全选了
                                    const content = `<div style="padding:${padding};">${target.innerHTML}</div>`;
                                    editor?.txt.html(content);
                                } else {
                                    /// 部分选中
                                    target.style.padding = padding;
                                }
                            }

                            // 返回 true，表示该事件执行完之后，panel 要关闭。否则 panel 不会关闭
                            return true;
                        },
                        bindEnter: true
                    }
                ]
            } // tab end
        ] // tabs end
    };
}

export class CustomColor extends PanelMenu {
    constructor(editor) {
        // data-title属性表示当鼠标悬停在该按钮上时提示该按钮的功能简述
        const $elem = E.$(`<div class="w-e-menu" data-title="自定义字体颜色">
                <svg t="1639817500159" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2081" width="18" height="18"><path fill="#999999" d="M413 637.5c-81.9 4.6-118.8-10.2-110.6-44.4 0-13.7 6.8-35.3 20.5-64.9 13.6-27.3 23.1-47.8 28.6-61.5h245.8c38.2 72.9 58.7 119.5 61.5 140 8.2 25.1-20.5 35.3-86 30.7v30.7h295v-30.7c-57.4 6.8-97-20.5-118.8-81.9L519.6 63.9h-36.9l-213 481.4c-19.1 66-62.8 96.8-131.1 92.2v30.7H413v-30.7z m57.4-437L581 429.3H363.9l106.5-228.8zM872.5 765.3h-728c-10.1 0-18.2 8.1-18.2 18.2v157.8c0 10 8.1 18.2 18.2 18.2h728c10.1 0 18.2-8.2 18.2-18.2V783.5c0-10-8.2-18.2-18.2-18.2z" p-id="2082"></path></svg>
               </div>`);
        super($elem, editor);
    }

    // 菜单点击事件
    clickHandler() {
        this.createPanel();
    }

    // 创建取色板
    createPanel() {
        const conf = createPanelColor(this.editor, '自定义字体颜色', 'color');
        const panel = new Panel(this, conf);
        panel.create();
        createColorPicker('color');
    }

    tryChangeActive() {
        try {
            const dom = this.editor.$toolbarElem.elems[0].querySelector('.w-e-menu-tooltip');
            dom.style.visibility = 'hidden';
        } catch (e) {
        }
    }
}


// 自定义背景色
export class CustomBgColor extends PanelMenu {
    constructor(editor) {
        // data-title属性表示当鼠标悬停在该按钮上时提示该按钮的功能简述
        const $elem = E.$(`<div class="w-e-menu" data-title="自定义背景颜色">
                <svg t="1639967667082" class="icon" viewBox="0 0 1037 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2213" width="18" height="18"><path fill="#999999" d="M168.910848 577.874944m-28.672 0a28 28 0 1 0 57.344 0 28 28 0 1 0-57.344 0Z" p-id="2214"></path><path fill="#999999" d="M229.326848 433.05472m-44.964864 0a43.911 43.911 0 1 0 89.929728 0 43.911 43.911 0 1 0-89.929728 0Z" p-id="2215"></path><path fill="#999999" d="M408.513536 315.220992m-58.020864 0a56.661 56.661 0 1 0 116.041728 0 56.661 56.661 0 1 0-116.041728 0Z" p-id="2216"></path><path fill="#999999" d="M642.842624 315.220992m-72.868864 0a71.161 71.161 0 1 0 145.737728 0 71.161 71.161 0 1 0-145.737728 0Z" p-id="2217"></path><path fill="#999999" d="M1012.110336 244.247552l-0.77312-0.671744c-10.673152-9.270272-26.843136-8.132608-36.113408 2.541568L589.09696 690.716672l-48.813056 95.97952 87.571456-60.961792 386.797568-445.37344C1023.9232 269.686784 1022.784512 253.5168 1012.110336 244.247552z" p-id="2218"></path><path fill="#999999" d="M945.957888 491.52c-13.732864 0-24.981504 10.60352-26.02496 24.06912l-0.086016-0.006144c0 0-36.182016 191.830016-193.878016 294.228992-170.133504 110.475264-364.883968 60.75904-401.06496-3.069952-19.881984-35.075072-50.176-94.208-67.412992-108.545024-46.288896-38.500352-163.328 14.848-187.904-43.52-45.676544-108.48256 62.123008-389.632 329.387008-459.264 186.98752-49.563648 346.205184 10.143744 426.067968 76.672l0-0.01024c4.4288 3.77856 10.171392 6.065152 16.449536 6.065152 14.00832 0 25.363456-11.355136 25.363456-25.363456 0-8.409088-4.094976-15.858688-10.397696-20.473856C822.82496 204.030976 610.65728 41.769984 314.32192 174.932992c-323.584 145.408-344.064 448.512-276.48 524.288s166.500352 15.837184 188.416 40.96c13.995008 16.043008 32.228352 58.630144 56.148992 97.281024 34.644992 55.977984 207.919104 173.529088 472.23296 16.723968 158.611456-94.096384 215.380992-310.782976 217.428992-334.505984l-0.08704-0.007168c0.052224-0.673792 0.08704-1.353728 0.08704-2.040832C972.069888 503.211008 960.37888 491.52 945.957888 491.52z" p-id="2219"></path></svg>
               </div>`);
        super($elem, editor);
    }

    // 菜单点击事件
    clickHandler() {
        this.createPanel();
    }

    // 创建取色板
    createPanel() {
        const conf = createPanelColor(this.editor, '自定义背景颜色', 'bg');
        const panel = new Panel(this, conf);
        panel.create();
        createColorPicker('bg');
    }

    tryChangeActive() {
        try {
            const dom = this.editor.$toolbarElem.elems[0].querySelector('.w-e-menu-tooltip');
            dom.style.visibility = 'hidden';
        } catch (e) {
        }
    }
}

function createColorPicker(type) {
    const picker = document.getElementById(`padding-extend-${type}-picker`);
    const ctx = picker.getContext('2d');
    var image = new Image();
    image.onload = function() {
        ctx.drawImage(image, 0, 0, 300, 300);
    };
    image.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAIAAAD2HxkiAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAt9JREFUeNrs2TGKQkEUBdFucf9bVlMzwaCCew5GAz8ZKC70u+e8Pr/7/Tvn3J/+eHzrW9/++e3jAKnnuf4JIEIQISBCECFQ8DoKlhBECIgQRAiIEEQIBJwowBKCCAERgggBEYIIgYATBVhCECEgQhAhIELY5HUULCGIEBAhiBAQIYgQCDhRgCUEEQIiBBECIgQRAgEnCrCEIEJAhCBCQISwyesoWEIQISBCECEgQhAhEHCiAEsIIgRECCIERAgiBAJOFGAJQYSACEGEgAhhk9dRsIQgQkCEIEJAhCBCIOBEAZYQRAiIEEQIiBBECAScKMASgggBEYIIARHCJq+jYAlBhIAIQYSACEGEQMCJAiwhiBAQIYgQECGIEAg4UYAlBBECIgQRAiKETV5HwRKCCAERgggBEYIIgYATBVhCECEgQhAhIEIQIRBwogBLCCIERAgiBEQIm7yOgiUEEQIiBBECIgQRAgEnCrCEIEJAhCBCQIQgQiDgRAGWEEQIiBBECIgQNnkdBUsIIgRECCIERAgiBAJOFGAJQYSACEGEgAhBhEDAiQIsIYgQECGIEBAhbPI6CpYQRAiIEEQIiBBECAScKMASgggBEYIIARGCCIGAEwVYQhAhIEIQISBC2OR1FCwhiBAQIYgQECGIEAg4UYAlBBECIgQRAiIEEQIBJwqwhCBCQIQgQkCEsMnrKFhCECEgQhAhIEIQIRBwogBLCCIERAgiBEQIIgQCThRgCUGEgAhBhIAIYZPXUbCEIEJAhCBCQIQgQiDgRAGWEEQIiBBECIgQRAgEnCjAEoIIARGCCAERwiavo2AJQYSACEGEgAhBhEDAiQIsIYgQECGIEBAhiBAIOFGAJQQRAiIEEQIihE1eR8ESgggBEYIIARGCCIGAEwVYQhAhIEIQISBCECEQcKIASwgiBEQIIgRECJu8joIlBBECIgQRAiIEEQIBJwqwhCBCQIQgQkCEsOktwAAHtAVf7vuZYgAAAABJRU5ErkJggg==';
    _pickerCtx = ctx;
}

let _pickerOffset = { top: 0, left: 0 };
let _pickerCtx = null;

function formatInputColor(ev, opt) {
    const val = ev.target.value.replace(/[^0-9]/g, '');
    ev.target.value = Math.max(0, Math.min(255, val));
    const r = $(`#${opt.r}`);
    const g = $(`#${opt.g}`);
    const b = $(`#${opt.b}`);
    const hex = $(`#${opt.hex}`);
    const colorBg = $(`#${opt.color}`);

    const pixel = [r.elems[0].value, g.elems[0].value, b.elems[0].value];
    const dColor = pixel[2] + 256 * pixel[1] + 65536 * pixel[0];
    hex.elems[0].value = '#' + ('0000' + dColor.toString(16)).substr(-6);
    // update preview color
    colorBg.elems[0].style.backgroundColor = `rgb(${pixel[0]},${pixel[1]},${pixel[2]})`;
}

function formatInputHex(ev, opt) {
    const val = ev.target.value;
    const pixel = colors.hexToRgb(val);
    if (pixel) {
        const r = $(`#${opt.r}`);
        const g = $(`#${opt.g}`);
        const b = $(`#${opt.b}`);
        const colorBg = $(`#${opt.color}`);

        r.elems[0].value = pixel[0];
        g.elems[0].value = pixel[1];
        b.elems[0].value = pixel[2];
        // update preview color
        colorBg.elems[0].style.backgroundColor = `rgb(${pixel[0]},${pixel[1]},${pixel[2]})`;
    }
}

function backColorCommand(editor, hex, type) {
    var isEmptySelection = editor.selection.isSelectionEmpty();
    var $selectionElem = editor.selection.getSelectionContainerElem().elems[0];
    if ($selectionElem == null || !$selectionElem) return;

    if (type === 'bg') {
        var isSpan = $selectionElem.nodeName.toLowerCase() !== 'p';
        var bgColor = $selectionElem.style.backgroundColor;
        const arr = colors.hexToRgb(hex) || [];
        var isSameColor = `rgb(${arr[0]}, ${arr[1]}, ${arr[2]})` === bgColor;

        if (isEmptySelection) {
            if (isSpan && !isSameColor) {
                var $elems = editor.selection.getSelectionRangeTopNodes();
                editor.selection.createRangeByElem($elems[0]);
                editor.selection.moveCursor($elems[0].elems[0]);
            }

            // 插入空白选区
            editor.selection.createEmptyRange();
        }

        editor.cmd['do']('backColor', hex);
    } else {
        var $selectionText = editor.selection.getSelectionText(); // 如果设置的是 a 标签就特殊处理一下，避免回车换行设置颜色无效的情况
        // 只处理选中a标签内全部文字的情况，因为选中部分文字不存在换行颜色失效的情况
        if ($selectionElem.nodeName === 'A' && $selectionElem.textContent === $selectionText) {
            // 创建一个相当于占位的元素
            const node = document.createElement('span');
            node.innerHTML = '&#8203;';
            $selectionElem.appendChild(node);
        }

        editor.cmd['do']('foreColor', hex);
    }

    if (isEmptySelection) {
        // 需要将选区范围折叠起来
        editor.selection.collapseRange();
        editor.selection.restoreSelection();
    }
}

function createPanelColor(editor, title, type) {
    // panel 中需要用到的id
    const color = `padding-extend-${type}`;
    const picker = `padding-extend-${type}-picker`;
    const inputR = `padding-extend-${type}-r`;
    const inputG = `padding-extend-${type}-g`;
    const inputB = `padding-extend-${type}-b`;
    const inputHEX = `padding-extend-${type}-hex`;
    const setButton = `padding-extend-${type}-btn`;
    const move = `padding-extend-${type}-move`;

    const colorMove = ev => {
        const node = $(`#${move}`).elems[0];
        const r = $(`#${inputR}`);
        const g = $(`#${inputG}`);
        const b = $(`#${inputB}`);
        const hex = $(`#${inputHEX}`);
        const colorBg = $(`#${color}`);
        _pickerOffset = getOffset(document.getElementById(picker));

        const _mouseMove = ev => {
            const left = Math.max(0, Math.min(299, Math.floor(ev.pageX - _pickerOffset.left)));
            const top = Math.max(0, Math.min(299, Math.floor(ev.pageY - _pickerOffset.top)));
            node.style.top = top - 5 + 'px';
            node.style.left = left - 5 + 'px';

            // get current pixel
            var imageData = _pickerCtx.getImageData(left, top, 1, 1);
            var pixel = imageData.data;

            r.elems[0].value = pixel[0];
            g.elems[0].value = pixel[1];
            b.elems[0].value = pixel[2];

            const dColor = pixel[2] + 256 * pixel[1] + 65536 * pixel[0];
            hex.elems[0].value = '#' + ('0000' + dColor.toString(16)).substr(-6);
            // update preview color
            colorBg.elems[0].style.backgroundColor = `rgb(${pixel[0]},${pixel[1]},${pixel[2]})`;
            ev.preventDefault();
        };

        _mouseMove(ev);

        const _mouseUp = ev => {
            window.removeEventListener('mousemove', _mouseMove);
            window.removeEventListener('mouseup', _mouseUp);
        };

        window.addEventListener('mousemove', _mouseMove);
        window.addEventListener('mouseup', _mouseUp);
    };

    return {
        width: 460,
        height: 0,
        // panel 中可包含多个 tab
        tabs: [
            {
                // tab 的标题
                title: title,
                // 模板
                tpl: `<div>
                        <div class="flex-between-top" style="position: relative">
                            <div id="${move}" style="width: 12px; height: 12px; border: 1px solid #fff; box-shadow: 0 0 0 1px #000; border-radius: 6px; top: -5px; left: -5px; position: absolute;"></div>
                            <canvas id="${picker}" width="300" height="300"></canvas>
                            <div>
                                <div class="flex-left"><label>R</label>&nbsp;&nbsp;<input value="0" style="width: 100px" type="text" id="${inputR}" /></div>
                                <div class="flex-left"><label>G</label>&nbsp;&nbsp;<input value="0" style="width: 100px" type="text" id="${inputG}" /></div>
                                <div class="flex-left"><label>B</label>&nbsp;&nbsp;<input value="0" style="width: 100px" type="text" id="${inputB}" /></div>
                                <div class="flex-left"><label>HEX</label>&nbsp;&nbsp;<input value="#000000" style="width: 80px" type="text" id="${inputHEX}" /></div>
                                <div id="${color}" style="width: 116px; height: 116px; background-color: #000000"></div>
                            </div>
                        </div>
                        <div class="w-e-button-container">
                            <button type="button" id="${setButton}" class="right">
                                设置
                            </button>
                        </div>
                    </div>`,
                // 事件绑定
                events: [
                    // 设置
                    {
                        selector: `#${setButton}`,
                        type: 'click',
                        fn: () => {
                            backColorCommand(editor, $(`#${inputHEX}`)?.elems[0]?.value || null, type);
                            // 返回 true，表示该事件执行完之后，panel 要关闭。否则 panel 不会关闭
                            return true;
                        },
                        bindEnter: true
                    },
                    {
                        selector: `#${inputR}`,
                        type: 'input',
                        fn: (ev) => {
                            formatInputColor(ev, {
                                r: inputR,
                                g: inputG,
                                b: inputB,
                                hex: inputHEX,
                                color: color
                            });
                            return false;
                        },
                        bindEnter: true
                    },
                    {
                        selector: `#${inputG}`,
                        type: 'input',
                        fn: (ev) => {
                            formatInputColor(ev, {
                                r: inputR,
                                g: inputG,
                                b: inputB,
                                hex: inputHEX,
                                color: color
                            });
                            return false;
                        },
                        bindEnter: true
                    },
                    {
                        selector: `#${inputB}`,
                        type: 'input',
                        fn: (ev) => {
                            formatInputColor(ev, {
                                r: inputR,
                                g: inputG,
                                b: inputB,
                                hex: inputHEX,
                                color: color
                            });
                            return false;
                        },
                        bindEnter: true
                    },
                    {
                        selector: `#${inputHEX}`,
                        type: 'input',
                        fn: (ev) => {
                            formatInputHex(ev, {
                                r: inputR,
                                g: inputG,
                                b: inputB,
                                color: color
                            });
                            return false;
                        },
                        bindEnter: true
                    },
                    {
                        selector: `#${move}`,
                        type: 'mousedown',
                        fn: ev => {
                            colorMove(ev);
                            return false;
                        },
                        bindEnter: true
                    },
                    {
                        selector: `#${picker}`,
                        type: 'mousedown',
                        fn: ev => {
                            colorMove(ev);
                            return false;
                        },
                        bindEnter: true
                    }
                ]
            } // tab end
        ] // tabs end
    };
}

// 编辑代码
export class EditCode extends PanelMenu {
    constructor(editor) {
        // data-title属性表示当鼠标悬停在该按钮上时提示该按钮的功能简述
        const $elem = E.$(`<div class="w-e-menu" data-title="编辑代码">
                <svg t="1661239480851" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3515" width="18" height="18"><path fill="#999999" d="M916.107636 114.967273H110.778182a62.836364 62.836364 0 0 0-62.789818 62.789818v686.778182c0 34.629818 28.16 62.836364 62.789818 62.836363h805.329454c34.629818 0 62.836364-28.16 62.836364-62.836363V177.710545a62.929455 62.929455 0 0 0-62.836364-62.743272z m-7.028363 69.818182v62.650181h-791.272728V184.785455h791.272728z m-791.272728 672.721454V317.207273h791.272728v540.253091h-791.272728z m506.88-472.064L460.660364 821.061818a34.909091 34.909091 0 1 1-65.349819-24.669091l163.979637-435.572363a34.955636 34.955636 0 0 1 65.396363 24.622545zM341.969455 549.236364l-68.00291 68.002909 68.00291 68.049454a34.909091 34.909091 0 0 1-49.338182 49.384728l-92.718546-92.718546a34.862545 34.862545 0 0 1 0-49.338182l92.718546-92.672a34.909091 34.909091 0 0 1 49.338182 49.291637z m485.701818-29.882182a34.909091 34.909091 0 0 1 0 49.384727l-92.718546 92.718546a34.816 34.816 0 0 1-49.338182 0 34.909091 34.909091 0 0 1 0-49.384728l68.049455-68.049454-68.049455-68.049455a34.909091 34.909091 0 1 1 49.384728-49.384727l92.672 92.765091z" p-id="3516"></path></svg>
               </div>`);
        super($elem, editor);
    }

    // 菜单点击事件
    clickHandler() {
        bus.$emit('EDITOR.CODE', { editor: this.editor });
    }

    tryChangeActive() {
        try {
            const dom = this.editor.$toolbarElem.elems[0].querySelector('.w-e-menu-tooltip');
            dom.style.visibility = 'hidden';
        } catch (e) {
        }
    }
}


// 编辑文档
export class EditWord extends PanelMenu {
    constructor(editor) {
        // data-title属性表示当鼠标悬停在该按钮上时提示该按钮的功能简述
        const $elem = E.$(`<div class="w-e-menu" data-title="编辑文档">
                <svg t="1695371514912" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3190" width="18" height="18"><path d="M236.864 64C176.736 64 128 114.144 128 176v672c0 61.856 48.736 112 108.864 112h544.32C841.28 960 896 909.856 896 848V261.12L709.856 64H236.864zM672 128l160 160H698.144A26.144 26.144 0 0 1 672 261.856V128z m106.656 768H245.344C215.904 896 192 871.424 192 841.152V182.848C192 152.576 215.872 128 245.344 128h373.312v164.576c0 30.304 23.904 54.848 53.344 54.848h160v493.728C832 871.424 808.128 896 778.656 896z m-227.36-480H280.704c-14.528-1.696-25.28-15.456-24.576-31.36-1.408-16.352 9.568-30.912 24.576-32.64h270.592c15.04 1.728 25.984 16.288 24.576 32.64 0.736 15.904-10.048 29.664-24.576 31.36z m192.32 160H280.384C266.176 572.928 256 559.552 256 544s10.176-28.928 24.352-32H743.68c14.176 3.072 24.352 16.448 24.352 32s-10.176 28.928-24.352 32z m0 160H280.384C266.176 732.928 256 719.552 256 704s10.176-28.928 24.352-32H743.68c14.176 3.072 24.352 16.448 24.352 32s-10.176 28.928-24.352 32z" fill="#999999" p-id="3191"></path></svg>
               </div>`);
        super($elem, editor);
    }

    // 菜单点击事件
    clickHandler() {
        bus.$emit('EDITOR.WORD', { editor: this.editor });
    }

    tryChangeActive() {
        try {
            const dom = this.editor.$toolbarElem.elems[0].querySelector('.w-e-menu-tooltip');
            dom.style.visibility = 'hidden';
        } catch (e) {
        }
    }
}


// 自定义链接---支持小程序
export class LinkSetApplet extends PanelMenu {
    constructor(editor) {
        // data-title属性表示当鼠标悬停在该按钮上时提示该按钮的功能简述
        const $elem = E.$(`<div class="w-e-menu" data-title="设置小程序">
                <svg t="1661141550400" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2404" width="18" height="18"><path d="M626.176 279.552c74.24 0 134.656 55.808 134.656 124.928 0 21.504-6.144 42.496-17.408 61.44-16.896 27.648-44.032 48.128-76.8 57.856-8.704 2.56-15.36 3.584-21.504 3.584-14.336 0-25.6-11.264-25.6-25.6s11.264-25.6 25.6-25.6c1.024 0 3.072 0 5.632-1.024 22.016-6.144 39.424-18.944 49.152-35.84 6.656-10.752 9.728-22.528 9.728-34.816 0-40.448-37.376-73.728-82.944-73.728-15.872 0-31.232 4.096-45.056 11.776-24.064 13.824-38.4 36.864-38.4 61.952v214.528c0 43.52-24.064 83.456-64 105.984-21.504 12.288-45.568 18.432-70.144 18.432-74.24 0-134.656-55.808-134.656-124.928 0-21.504 6.144-42.496 17.408-61.44 16.896-27.648 44.032-48.128 76.8-57.856 9.216-2.56 15.36-3.584 21.504-3.584 14.336 0 25.6 11.264 25.6 25.6s-11.264 25.6-25.6 25.6c-1.024 0-3.072 0-5.632 1.024-22.016 6.656-39.424 19.456-49.152 35.84-6.656 10.752-9.728 22.528-9.728 34.816 0 40.448 37.376 73.728 83.456 73.728 15.872 0 31.232-4.096 45.056-11.776 24.064-13.824 38.4-36.864 38.4-61.952V404.48c0-43.52 24.064-83.456 64-105.984 20.992-12.8 45.056-18.944 69.632-18.944z m-520.704 230.4c0 226.304 183.296 409.6 409.6 409.6s409.6-183.296 409.6-409.6-183.296-409.6-409.6-409.6-409.6 183.296-409.6 409.6z m-51.2 0c0-254.464 206.336-460.8 460.8-460.8s460.8 206.336 460.8 460.8-206.336 460.8-460.8 460.8-460.8-206.336-460.8-460.8z m0 0" fill="#999999" p-id="2405"></path></svg>
               </div>`);
        super($elem, editor);
    }

    // 菜单点击事件
    clickHandler() {
        if (!window.__applet_image_node__) {
            return layer.fail('请先选中一张图片');
        }
        this.createPanel();
    }

    // 创建取色板
    createPanel() {
        const conf = createPanelApplet(this.editor, '设置小程序');
        const panel = new Panel(this, conf);
        panel.create();
    }

    tryChangeActive() {
        try {
            const dom = this.editor.$toolbarElem.elems[0].querySelector('.w-e-menu-tooltip');
            dom.style.visibility = 'hidden';
        } catch (e) {
        }
    }
}


function createPanelApplet(editor, title) {
    return {
        width: 460,
        height: 0,
        // panel 中可包含多个 tab
        tabs: [
            {
                // tab 的标题
                title: title,
                // 模板
                tpl: `<div>
                        <div class="flex-left" style="padding: 20px 0;">
                            <input placeholder="请输入商品序列号" style="width: 420px" type="text" id="product-serial-number" />
                        </div>
                        <div class="w-e-button-container">
                            <button type="button" id="product-serial-set" class="right">
                                设置
                            </button>
                        </div>
                    </div>`,
                // 事件绑定
                events: [
                    // 设置
                    {
                        selector: `#product-serial-set`,
                        type: 'click',
                        fn: () => {
                            backAppletCommand(editor, $('#product-serial-number')?.elems[0]?.value || null);
                            // 返回 true，表示该事件执行完之后，panel 要关闭。否则 panel 不会关闭
                            return true;
                        },
                        bindEnter: true
                    }
                ]
            } // tab end
        ] // tabs end
    };
}

function backAppletCommand(editor, serialNumber) {
    if (!serialNumber) {
        return layer.fail('请输入商品序列号');
    }

    const node = window.__applet_image_node__.elems[0];
    const parent = node.parentNode;
    const a = document.createElement('a');
    a.className = '__applet__';
    a.href = `${process.env.ECHAT_URL}/#/views/proxy/index?type=detail&serialNumber=${serialNumber}`;
    a.innerHTML = node.outerHTML;
    parent.replaceChild(a, node);
    window.__applet_image_node__ = null;
}

/*********************字体大小限制*************************/
class FontSizeList {
    constructor(list) {
        this.itemList = []
        for (let key in list) {
            const item = list[key]
            this.itemList.push({
                $elem: E.$(`<p style="font-size:${key}">${item.name}</p>`),
                value: item.value
            })
        }
    }
    getItemList() {
        return this.itemList
    }
}

export class FontSizeMenu extends E.DropListMenu {
    constructor(editor) {
        // data-title属性表示当鼠标悬停在该按钮上时提示该按钮的功能简述
        const $elem = E.$(
            `<div class="w-e-menu" data-title="字号"><i class="w-e-icon-text-heigh"></i></div>`
        )
        let fontStyleList = new FontSizeList(editor.config.fontSize)
        const fontListConf = {
            width: 160,
            title: '设置字号',
            type: 'list',
            list: fontStyleList.getItemList(),
            clickHandler: (value) => {
                this.command(value)
            }
        }
        super($elem, editor, fontListConf)
    }

    /**
     * 执行命令
     * @param value value
     */
    command(value) {
        const editor = this.editor
        const isEmptySelection = editor.selection.isSelectionEmpty()

        let selectionElem = editor.selection.getSelectionContainerElem()?.elems[0]

        if (selectionElem == null) return

        const isFont = selectionElem?.nodeName.toLowerCase() !== 'p'
        const isSameSize = selectionElem?.getAttribute('size') === value
        if (isEmptySelection) {
            if (isFont && !isSameSize) {
                const $elems = editor.selection.getSelectionRangeTopNodes()
                const focusElem = $elems[0].elems[0]
                editor.selection.createRangeByElem($elems[0])
                editor.selection.moveCursor(focusElem)
                selectionElem = focusElem
            }
            editor.selection.setRangeToElem(selectionElem)
            // 插入空白选区
            editor.selection.createEmptyRange()
        }
        // 给定一个默认的值
        editor.cmd.do('fontSize', 5)
        // 获取包含完整选区的元素
        let current = document.getSelection().getRangeAt(0).commonAncestorContainer
        if (current.nodeType !== 1) {
            current = current.parentNode
        }
        let nodes = []
        // 获取当前文档内的选区
        let selection = document.getSelection()
        // 获取选区内的所有节点
        function find(el) {
            for (let c of el.childNodes) {
                if (selection.containsNode(c, false)) {
                    if (c.nodeType !== 1) {
                        let p = c.parentNode
                        if (!nodes.includes(p)) {
                            nodes.push(p)
                        }
                    } else {
                        if (!nodes.includes(c)) {
                            nodes.push(c)
                        }
                    }
                }
                find(c)
            }
        }
        find(current)
        // 设置选择的元素的字号 移除size属性 否则下次无法更改字号 添加自身的字号
        nodes.forEach((n) => {
            n.removeAttribute('size')
            n.style.fontSize = value
        })
        if (isEmptySelection) {
            // 需要将选区范围折叠起来
            editor.selection.collapseRange()
            editor.selection.restoreSelection()
        }
    }

    tryChangeActive() {}
}

