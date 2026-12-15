export default function(node, fn, { root, margin, amount = 'any' } = {}) {
    if ('undefined' === typeof IntersectionObserver) {
        return setTimeout(fn, 2000);
    }
    const weakMap = new WeakMap(),
        obj = { any: 0, all: 1 },
        observer = new IntersectionObserver((entries => {
            entries.forEach((entry => {
                const elem = entry.target;
                const cb = weakMap.get(elem);
                if (entry.isIntersecting !== Boolean(cb)) {
                    if (entry.isIntersecting) {
                        const cb = fn(entry);
                        if ('function' === typeof cb) {
                            weakMap.set(elem, cb);
                        } else {
                            observer.unobserve(elem);
                            observer.disconnect();
                        }
                    } else if (cb) {
                        cb(entry);
                        weakMap.delete(elem);
                    }
                }
            }));
        }), { root: root, rootMargin: margin, threshold: 'number' == typeof amount ? amount : obj[amount] });
    observer.observe(node);
    return () => observer.disconnect();
}
