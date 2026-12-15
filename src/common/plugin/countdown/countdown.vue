<template>
    <span v-if="time > 0">{{ dates }}</span>
</template>
<script>
const MILLISECONDS_SECOND = 1000;
const MILLISECONDS_MINUTE = 60 * MILLISECONDS_SECOND;
const MILLISECONDS_HOUR = 60 * MILLISECONDS_MINUTE;
const MILLISECONDS_DAY = 24 * MILLISECONDS_HOUR;

export default {
    props: {
        autoStart: {
            type: Boolean,
            default: true
        },
        formats: {
            type: String,
            default: 'dd天hh时mm分ss秒'
        },
        interval: {
            type: Number,
            default: 1000
        },
        time: {
            type: [String, Number],
            default: 0
        }
    },
    watch: {
        formats() {
            this.start();
        },
        time() {
            this.start();
        }
    },
    mounted() {
        if (this.time > 0) {
            this.count = parseInt(this.time);
            this.formatTime();
        }
        if (this.autoStart) {
            this.startTimer();
        }
    },
    data() {
        return {
            dates: 0,
            count: 0,
            counting: false,
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        };
    },
    beforeDestroy() {
        this.destroy();
    },
    methods: {
        getFormats() {
            let o = {
                'd+': this.days,
                'h+': this.hours,
                'm+': this.minutes,
                's+': this.seconds
            };
            let format = this.formats;
            for (let k in o) {
                if (new RegExp('(' + k + ')').test(format)) {
                    format = format.replace(RegExp.$1, RegExp.$1.length === 1 ? o[k] : ('00' + o[k]).substr(o[k].toString().length));
                }
            }
            return format;
        },

        getSeconds() {
            const interval = this.interval;
            const seconds = (this.count % MILLISECONDS_MINUTE) / MILLISECONDS_SECOND;

            if (interval < 10) {
                return seconds.toFixed(3);
            } else if (interval >= 10 && interval < 100) {
                return seconds.toFixed(2);
            } else if (interval >= 100 && interval < 1000) {
                return seconds.toFixed(1);
            }

            return Math.floor(seconds);
        },

        formatTime() {
            const vm = this;
            vm.days = Math.max(0, Math.floor(vm.count / MILLISECONDS_DAY));
            vm.hours = Math.max(0, Math.floor((vm.count % MILLISECONDS_DAY) / MILLISECONDS_HOUR));
            vm.minutes = Math.max(0, Math.floor((vm.count % MILLISECONDS_HOUR) / MILLISECONDS_MINUTE));
            vm.seconds = Math.max(0, vm.getSeconds());
            vm.dates = vm.getFormats();
        },
        startTimer() {
            const vm = this;
            if (vm.counting || vm.count === 0) {
                return;
            }

            this.$emit('start');
            vm.counting = true;

            const interval = this.interval;
            vm.timeout = setInterval(() => {
                vm.count -= interval;
                this.formatTime();
                this.step();
            }, interval);

            this.step();
        },
        step() {
            if (!this.counting) {
                return;
            }

            this.$emit('progress', {
                days: this.days,
                hours: this.hours,
                minutes: this.minutes,
                seconds: this.seconds
            });

            if (this.count <= 0) {
                this.stop();
            }
        },

        stop() {
            this.destroy();
            this.$emit('end');
        },
        start() {
            if (/^\d+$/.test(this.time)) {
                this.count = parseInt(this.time);
                this.formatTime();
            }
            this.startTimer();
        },
        destroy() {
            this.counting = false;
            clearInterval(this.timeout);
        },
        reset() {
            this.count = parseInt(this.time);
        }
    }
};
</script>
