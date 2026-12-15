/******
 * 模块路由配置
 */
import auths from 'common/router/auths';
export default [
    {
        path: '/',
        name: '首页',
        meta: { bread: [] },
        component: () => import('views/index/index.vue'),
        children: auths
    },
    {
        path: '/*',
        name: 'redirect',
        redirect: '/'
    }
];
