import Vue from 'vue';

function scroll(el, res) {
    setTimeout(() => {
        if (res === 'left') {
            el.scrollLeft = 0;
        } else if (res === 'right') {
            el.scrollLeft = 1000000;
        } else if (res === 'bottom') {
            el.scrollTop = 1000000;
        } else {
            el.scrollTop = 0;
        }
    }, 50);
}

Vue.directive('scroll', {
    bind(el, binding) {
        const res = binding.value;
        scroll(el, res);
    },
    update(el, binding) {
        const res = binding.value;
        scroll(el, res);
    }
});
