<template>
    <img :src="src" :loading="`${preload ? 'eager' : 'lazy'}`" class="image" :alt="alt" />
</template>
<script>
// customElements.define('lazy-image', class LazyImage extends HTMLImageElement {
//     constructor() {
//         super();
//     }
//
//     connectedCallback() {
//         if (null !== this.media) {
//             const m = new MutationObserver((a) => {
//                 a.forEach((a) => {
//                     (a.attributeName.includes('src')) && this.handleNativeLazy();
//                     m.disconnect();
//                 });
//             });
//             m.observe(this, { attributes: !0 }), this.handleNativeLazy();
//         }
//     }
//
//     get media() {
//         return (this._media = this._media || this.closest('.media'));
//     }
//
//     handleNativeLazy() {
//         this.complete || this.classList.contains('loaded') || (this.media.classList.add('__loading__'), this.addEventListener('load', () => {
//             const a = () => {
//                 this.classList.add('loaded'), this.media.classList.remove('__loading__');
//             };
//             window.requestIdleCallback ? window.requestIdleCallback(a, { timeout: 150 }) : setTimeout(a);
//         }, !1));
//     }
// }, { extends: 'img' });
export default {
    props: {
        src: { type: String, default: '' },
        alt: String,
        preload: {
            type: Boolean,
            default: false
        }
    }
};
</script>
