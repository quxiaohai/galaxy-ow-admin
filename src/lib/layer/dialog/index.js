/**********
 * 弹框
 * 穆辰 20200701
 */
import popup from 'lib/layer/popup';
import appDialog from './dialog.vue';
import {fire} from 'lib/comp/bus';

export default function (appContent, option = {}) {
    const store = option.store;
    const router = option.router;
    delete option.store;
    delete option.router;

    let m_dialog = popup({
        showCenter: true,
        autoHide: false,
        initIndex: option.initIndex,
        stop: option.stop,
        overlay: Object.assign({type: 'change'}, option.overlay || {}),
        animate: Object.assign({name: 'fade'}, option.animate || {})
    }, {
        store,
        router
    });

    m_dialog.loader(`
                    <app-dialog @click="butClick" @hide="hideDialog" :option="option">
                        <app-content @hide="hideDialog" :option="option"></app-content>
                    </app-dialog>`,
        {
            data() {
                return {option};
            },
            components: {
                appDialog,
                appContent
            },
            methods: {
                butClick(opt) {
                    fire(m_dialog.get(opt.key), opt);
                },
                hideDialog() {
                    m_dialog.hide(m_dialog.destroy);
                }
            }
        });

    return m_dialog;
};