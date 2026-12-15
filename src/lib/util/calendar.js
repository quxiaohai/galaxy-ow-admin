/**
 * 日期操作工具
 * by 璩
 */
import formatDate from './formatDate';

export default {
    getDate() {
        return new Date();
    },
    /**********
     * 将字符串转成日期
     * @param date
     */
    parse(date) {
        if (date instanceof Date) return date;
        return new Date(this.format(date).replace(/\-/g, '/'));
    },
    /******************
     * 将日期转成字符串
     * @param date
     * @param format
     * @returns {*}
     */
    format(date, format) {
        return formatDate(date, format);
    },
    /******************
     * 返回时间戳
     * @type {that.now}
     */
    now(date) {
        if (!date) return this.getDate().getTime();
        return this.parse(date).getTime();
    },
    /**********
     * 返回当前星期
     * @param date
     */
    getWeek(date) {
        let week = ['日', '一', '二', '三', '四', '五', '六'];
        let day = this.parse(date).getDay();
        return week[day];
    },
    /*********
     * 返回当年第几周
     */
    getYearByWeek(date) {
        let tempDate = this.parse(date);
        // 今天周几，如果是周日，则设为7
        let weekday = tempDate.getDay() & 7;
        // 周1+5天=周六，得到本周6的日期,之所以以每周末的日期为基准，不能用每周日的日期为基准来计算
        // 当前日期的周六的日期
        tempDate.setDate(tempDate.getDate() - weekday + 1 + 5);
        // 每年的第一天，年/1/1，参数之中，0代表月份，介于0(1月) ~11(12月)之间的整数，getDay获取星期几同理
        // 第一天的日期
        let firstDay = new Date(tempDate.getFullYear(), 0, 1);
        let dayOfWeek = firstDay.getDay();
        let spendDay = 1;
        // 如果第一天不是星期日，那么就找到下一个星期日作为开始
        if (dayOfWeek !== 0) {
            spendDay = 7 - dayOfWeek + 1;
        }
        let yearOfW = tempDate.getFullYear();
        firstDay = new Date(yearOfW, 0, 1 + spendDay);
        /*
        1.Math.ceil 取大于等于所给值的最小整数
        2.86400000是换算到天的基数，js的时间差值为时间戳，即毫秒数
          1000毫秒 * 60秒 * 60分钟* 24小时 = 86400000
        3.tempDate是当前日期，firstDay是当年第一天，周数计算公式就是（当前日期-第一天天数）/7 就是本年的第几周
        4.d是差距天数，res是周数
        */
        let d = Math.ceil((tempDate.valueOf() - firstDay.valueOf()) / 86400000);
        let res = Math.ceil(d / 7) + 1;
        let weekOfNow = firstDay.getFullYear().toString() + res.toString();
        if (weekOfNow.length === 5) {
            weekOfNow = weekOfNow.slice(0, 4) + '0' + weekOfNow.slice(4);
        }
        return weekOfNow;
    },
    /**************
     *返回当月天数
     * @param year
     * @param month
     * @returns {number}
     */
    getMonthDay(year, month) {
        if (year instanceof Date) {
            month = year.getMonth();
            year = year.getFullYear();
        }
        const months = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        if (((0 === (year % 4)) && ((0 !== (year % 100)) || (0 === (year % 400)))) && month === 1) {
            return 29;
        } else {
            return months[month];
        }
    },
    /********************
     * 返回一个日期向前或向后多少天的新日期
     * @param date
     * @param value
     */
    getOffsetDate(date, value) {
        let time = value * 24 * 3600 * 1000;
        let newTime = this.now(date) + time;
        return this.parse(newTime);
    },
    /*******
     * 返回当前日期的第一天
     * @param date
     */
    getCurDateFirst(date) {
        date = that.parse(date);
        let day = date.getDate();
        return that.getOffsetDate(date, -day + 1);
    },
    /**********
     * 返回当前日期的上一月的第一天
     * @param date
     */
    getPrevDateFirst(date) {
        let prevDate = this.getPrevDateLast(date);
        let day = this.getMonthDay(prevDate);
        return this.getOffsetDate(prevDate, -day + 1);
    },
    /**********
     * 返回当前日期的上一月的最后一天
     * @param date
     */
    getPrevDateLast(date) {
        date = this.parse(date);
        let day = date.getDate();
        return this.getOffsetDate(date, -day);
    },
    /**********
     * 返回当前日期的下一月的第一天
     * @param date
     */
    getNextDateFirst(date) {
        date = this.parse(date);
        let day = this.getMonthDay(date) - date.getDate();
        return this.getOffsetDate(date, day + 1);
    },
    /**********
     * 返回当前日期的下一月的最后一天
     * @param date
     */
    getNextDateLast(date) {
        let nextDate = this.getNextDateFirst(date);
        let day = this.getMonthDay(nextDate);
        return this.getOffsetDate(nextDate, day - 1);
    },
    /*****************
     * 比较两个日期相差多少天
     * @param date1
     * @param date2
     * @returns {number}
     */
    getCompareDateDay(date1, date2) {
        var time1 = this.now(date1);
        var time2 = this.now(date2);
        return (time2 - time1) / (1000 * 3600 * 24);
    },
    /****************
     * 比较两个时间相差多少天
     * @param time1
     * @param time2
     * @returns {number}
     */
    getCompareTimeDay(time1, time2) {
        let date = this.format(this.getDate(), 'yyyy-MM-dd');
        return this.getCompareDateDay(date + ' ' + time1, date + ' ' + time2);
    },
    /***********
     * 返回一个日期向前或向后多少天的新日期字符串
     * @param date
     * @param value
     * @param format
     * @returns {*}
     */
    getOffsetDateStr(date, value, format) {
        return this.format(this.getOffsetDate(date, value), format || 'yyyy-MM-dd');
    },
    /*************
     * 判断是不是今天
     * @param date
     */
    isToday(date) {
        return this.format(date, 'yyyyMMdd') === this.format(this.getDate(), 'yyyyMMdd');
    },
    /*************
     * 判断是不是明天
     * @param date
     */
    isTomorrow(date) {
        return this.format(date, 'yyyyMMdd') === this.getOffsetDateStr(this.getDate(), 1, 'yyyyMMdd');
    },
    /*************
     * 判断是不是昨天
     * @param date
     */
    isYesterday(date) {
        return this.format(date, 'yyyyMMdd') === this.getOffsetDateStr(this.getDate(), -1, 'yyyyMMdd');
    }
};
