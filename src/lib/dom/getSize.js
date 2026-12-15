/********
 * 获取元素的宽高
 * @param element
 * @returns {{width: number, height: number}}
 * 穆辰：20200701
 */

export default function (element) {
    const node = element.cloneNode(true);

    node.childNodes.forEach(dom => {
        if (dom.nodeType === 1) {
            dom.style.display = 'inline-block';
            dom.style.position = 'relative';
        }
    });

    node.style.cssText = `position: fixed; top: -100000px; visibility: hidden;`;
    document.body.appendChild(node);

    const width = node.offsetWidth;
    const height = node.offsetHeight;

    document.body.removeChild(node);

    return {width: width, height: height, screenWidth: window.innerWidth, screenHeight: window.innerHeight};
};
