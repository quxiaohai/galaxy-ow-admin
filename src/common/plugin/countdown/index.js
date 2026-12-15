import countdown from './countdown';

countdown.install = Vue => {
    return Vue.component('count-down', countdown);
};

export default countdown;