/*************
 * 去除表单空格
 */

import { isArray, isObject, isString } from 'lib/util/dataType';
import debounce from 'lib/util/debounce';
import reflectMap from 'common/util/reflect-map';
import clone from 'lib/json/clone';

export default {
    watch: {
        form: {
            deep: true,
            handler() {
                !this.isChangeTrim && this.formDebounce();
            }
        }
    },
    data() {
        return {
            isChangeTrim: false
        };
    },
    created() {
        this.formDebounce = debounce(this.formatFormData, 1000);
        this.$broadcast_.on('change.form', this.changeForm);
    },
    methods: {
        /**************
         * 更新数据
         **/
        changeForm(obj) {
            this.form = reflectMap(this.form, obj);
            // router滚动到顶
            this.$nextTick(() => {
                this.$root.Bus.$emit('SCROLL.TOP');
            });
        },
        /************
         * 去除为空的数据, 并返回新数据
         */
        getNoEmptyData(data) {
            const newData = clone(data);
            const removeEmpty = obj => {
                if (isArray(obj)) {
                    obj.forEach(item => {
                        if (isObject(item) || isArray(item)) {
                            removeEmpty(item);
                        }
                    });
                } else if (isObject(obj)) {
                    Object.keys(obj).forEach(key => {
                        if (isObject(obj[key]) || isArray(obj[key])) {
                            removeEmpty(obj[key]);
                        } else if ((isString(obj[key]) && obj[key]?.trim() === '') || obj[key] === null) {
                            delete obj[key];
                        }
                    });
                }
            };

            removeEmpty(newData);

            return newData;
        },
        /*************
         * 格式化前后空格
         */
        formatFormData() {
            const formTrim = obj => {
                if (isObject(obj)) {
                    Object.keys(obj).forEach(key => {
                        if (isString(obj[key])) {
                            obj[key] = obj[key].trim();
                            this.isChangeTrim = true;
                        } else if (isObject(obj[key]) || isArray(obj[key])) {
                            formTrim(obj[key]);
                        }
                    });
                } else if (isArray(obj)) {
                    obj.forEach(item => {
                        formTrim(item);
                    });
                }
            };

            formTrim(this.form);

            this.$nextTick(() => {
                this.isChangeTrim = false;
            });
        }
    }
};
