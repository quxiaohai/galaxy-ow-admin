tinymce.PluginManager.add('padding', function(editor, url) {
    var openDialog = function() {
        return editor.windowManager.open({
            title: '设置内边距大小（像素）',
            body: {
                type: 'panel',
                items: [
                    {
                        type: 'input',
                        name: 'top',
                        label: '选中元素顶部距离（像素）'
                    },
                    {
                        type: 'input',
                        name: 'bottom',
                        label: '选中元素底部距离（像素）'
                    },
                    {
                        type: 'input',
                        name: 'left',
                        label: '选中元素左侧距离（像素）'
                    },
                    {
                        type: 'input',
                        name: 'right',
                        label: '选中元素右侧距离（像素）'
                    }
                ]
            },
            buttons: [
                {
                    type: 'cancel',
                    text: 'Close'
                },
                {
                    type: 'submit',
                    text: 'Save',
                    primary: true
                }
            ],
            onSubmit: function(api) {
                var data = api.getData();
                const top = parseInt(data.top) || 0;
                const bottom = parseInt(data.bottom) || 0;
                const left = parseInt(data.left) || 0;
                const right = parseInt(data.right) || 0;
                const padding = `${top}px ${right}px ${bottom}px ${left}px`;

                editor.undoManager.transact(function() {
                    const nodes = editor.selection.getSelectedBlocks();
                    const text = editor.selection.getContent();
                    const childList = [...editor.getBody().childNodes];
                    if (nodes.length > 1) {
                        const real = [...nodes[0].parentNode.childNodes].length;
                        if (real === nodes.length) {
                            if (childList.length === 1) {
                                childList[0].style.padding = padding;
                            } else {
                                editor.setContent(`<div style="padding: ${padding}">${editor.getContent()}</div>`);
                            }
                        } else {
                            const node = document.createElement('DIV');
                            node.style.padding = padding;
                            node.innerHTML = text;
                            const parent = nodes[0].parentNode;
                            parent.insertBefore(node, nodes[0]);
                            for (let i = 0; i < nodes.length; i++) {
                                parent.removeChild(nodes[0]);
                            }
                        }
                    } else if (nodes.length === 1) {
                        nodes[0].style.padding = padding;
                    } else {
                        if (childList.length === 1) {
                            childList[0].style.padding = padding;
                        } else {
                            editor.setContent(`<div style="padding: ${padding}">${editor.getContent()}</div>`);
                        }
                    }
                    editor.focus();
                });
                api.close();
            }
        });
    };

    // 注册一个工具栏按钮名称
    editor.ui.registry.addButton('padding', {
        icon: 'padding',
        tooltip: 'Padding',
        onAction: function() {
            openDialog();
        }
    });

    return {
        getMetadata: function() {
            return {
                //插件名和链接会显示在“帮助”→“插件”→“已安装的插件”中
                name: '内边距设置',//插件名称
                url: 'https://cn.narwal.com' //作者网址
            };
        }
    };
});
