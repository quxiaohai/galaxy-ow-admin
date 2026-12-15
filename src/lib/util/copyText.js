/************
 * 复制文字
 * @param content
 */
export default function (content) {
    const node = document.createElement('INPUT');
    node.style.cssText = 'position: fixed; top: -100000px;';
    document.body.appendChild(node);
    node.value = content;
    node.focus();
    node.select();
    let range = document.createRange();
    range.selectNodeContents(node);
    let sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    node.setSelectionRange(0, 9999);
    document.execCommand('copy');
    node.blur();
    document.body.removeChild(node);
}