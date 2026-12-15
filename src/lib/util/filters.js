import clone from 'lib/json/clone';
import reflectMap from 'common/util/reflect-map';

/*********
 * 活动计划数据过滤
 * @param originForm
 * @param data
 * @param treeMap
 * @returns {*}
 */
export function filterActivityPlanData(originForm, data, treeMap) {
    const form = reflectMap(clone(originForm), data);
    const componentValues = {};
    let fileList = [], blackList = [];

    const splitChannel = data.triggerChannel.split(',');
    const triggerChannel = splitChannel.map((key) => ({
        value: treeMap[key]?.type,
        label: treeMap[key]?.name
    }));
    form.id = data.id;
    form.triggerTime = data.triggerTime;
    form.triggerChannel = triggerChannel;
    form.audienceDevice = data.audienceDevice?.split(',');

    if (data.audienceFileName) {
        form.audienceFileUrl = data.audienceFileUrl;
        form.audienceFileName = data.audienceFileName;
        fileList = [
            {
                uid: Math.random() * 10000,
                name: data.audienceFileName,
                status: 'done',
                url: data.audienceFileUrl
            }
        ];
    }

    if (data.blacklistFileName) {
        form.blacklistFileUrl = data.blacklistFileUrl;
        form.blacklistFileName = data.blacklistFileName;
        blackList = [
            {
                uid: Math.random() * 10000,
                name: data.blacklistFileName,
                status: 'done',
                url: data.blacklistFileUrl
            }
        ];
    }
    form.dimensionType = data.audienceDevice ? 1 : 2;

    splitChannel.forEach((type) => {
        if (type === '1') {
            componentValues[type] = data.activityMsg;
        } else if (type === '2') {
            componentValues[type] = data.appPush;
        } else if (type === '3') {
            componentValues[type] = data.smsMsg;
        } else {
            const resourceObj = data?.appResourcePositionFileList?.find((r) => r.type === Number(type));
            componentValues[type] = {
                type: resourceObj?.type,
                cancelType: resourceObj?.cancelType,
                fileList: resourceObj?.appResourcePositionFileList,
                styleType: resourceObj?.styleType
            };
        }
    });

    return {
        form,
        componentValues,
        fileList,
        blackList
    };
}

/*********
 * 活动计划数据过滤（copy-删除掉ID等字段）
 * @param originForm
 * @param data
 * @param treeMap
 * @returns {*}
 */
export function filterActivityPlanCopyData(originForm, data, treeMap) {
    const form = reflectMap(clone(originForm), data);
    delete form.id;
    delete form.triggerTime;

    const componentValues = {};
    let fileList = [], blackList = [];

    const splitChannel = data.triggerChannel.split(',');
    const triggerChannel = splitChannel.map((key) => ({
        value: treeMap[key]?.type,
        label: treeMap[key]?.name
    }));
    form.triggerChannel = triggerChannel;
    form.audienceDevice = data.audienceDevice?.split(',');

    if (data.audienceFileName) {
        form.audienceFileUrl = data.audienceFileUrl;
        form.audienceFileName = data.audienceFileName;
        fileList = [
            {
                uid: Math.random() * 10000,
                name: data.audienceFileName,
                status: 'done',
                url: data.audienceFileUrl
            }
        ];
    }
    if (data.blacklistFileName) {
        form.blacklistFileUrl = data.blacklistFileUrl;
        form.blacklistFileName = data.blacklistFileName;
        blackList = [
            {
                uid: Math.random() * 10000,
                name: data.blacklistFileName,
                status: 'done',
                url: data.blacklistFileName
            }
        ];
    }
    form.dimensionType = data.audienceDevice ? 1 : 2;

    splitChannel.forEach((type) => {
        if (type === '1') {
            componentValues[type] = data.activityMsg;
        } else if (type === '2') {
            componentValues[type] = data.appPush;
        } else if (type === '3') {
            componentValues[type] = data.smsMsg;
        } else {
            const resourceObj = data?.appResourcePositionFileList?.find((r) => r.type === Number(type));
            resourceObj?.appResourcePositionFileList?.forEach((item) => {
                delete item.id;
                delete item.positionId;
                delete item.pushConfigId;
                delete item.startShowTime;
                delete item.endShowTime;
                item.startShowPeriod = '00:00:00';
                item.endShowPeriod = '23:59:59';
            });
            componentValues[type] = {
                type: resourceObj?.type,
                cancelType: resourceObj?.cancelType,
                fileList: resourceObj?.appResourcePositionFileList,
                styleType: resourceObj?.styleType
            };
        }
    });

    return {
        form,
        componentValues,
        fileList,
        blackList
    };
}
