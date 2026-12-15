/****
 * runtime
 */

import storage from 'lib/util/storage';
import {TOKEN} from 'common/util/constant';
import {isObject} from 'lib/util/dataType';

export default {
    isLogin() {
        return !!isObject(storage.get(TOKEN));
    }
};
