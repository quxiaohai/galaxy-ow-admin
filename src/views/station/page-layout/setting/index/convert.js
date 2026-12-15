import moment from 'moment';
import clone from "lib/json/clone";
import {isString, isObject} from "lib/util/dataType";
import {getJSON} from "common/util/utils";

export default function (key, initData) {
    if (isObject(initData)) {
        const form = clone(initData);
        form.dateValue = [moment(form.showStartTime), moment(form.showEndTime)];
        if (form.repeatDay?.length > 0) {
            form.repeatDay = form.repeatDay.split(',').filter(r => !isNaN(r)).map(r => parseInt(r));
        } else {
            form.repeatDay = [];
        }

        if (isString(form.jsonData)) {
            form.jsonData = getJSON(form.jsonData);
        }

        return form;
    }

    return initData;
}
