import E from 'wangeditor';
import formatNum from 'common/util/format-num';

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
        const editor = this.editor;
        if (editor.cmd.queryCommandState('bold')) {
            this.active();
        } else {
            this.unActive();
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
                            const itValue = formatNum(it?.elems?.[0]?.value, 0);
                            const ibValue = formatNum(ib?.elems?.[0]?.value, 0);
                            const ilValue = formatNum(il?.elems?.[0]?.value, 0);
                            const irValue = formatNum(ir?.elems?.[0]?.value, 0);
                            const padding = `${itValue}px ${irValue}px ${ibValue}px ${ilValue}px `;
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
