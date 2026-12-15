import button from './button';

button.install = Vue => {
    return Vue.component(button.name, button);
};

export default button;