<template>
    <div
        :style="boxStyle"
        :class="{ fixed: baseInfo.fixed === 1, offset: !!panel.pid }"
        class="phone-template-10 flex-center"
    >
        <div class="name" :style="textStyle">{{ baseInfo.endText || '距结束' }}：</div>
        <count-down class="timer flex-left" :time="1000000000">
            <template slot-scope="data">
                <div class="days flex-center" v-if="data.date.days > 0">
                    <div :style="numStyle" class="day oswald-medium flex-center">
                        {{ data.date.days }}
                    </div>
                    <span :style="textStyle" class="sub">天</span>
                </div>
                <div :style="numStyle" class="hours oswald-medium flex-center">{{ formatPow(data.date.hours) }}</div>
                <div :style="textStyle" class="dot oswald-medium flex-center">:</div>
                <div :style="numStyle" class="minutes oswald-medium flex-center">
                    {{ formatPow(data.date.minutes) }}
                </div>
                <div :style="textStyle" class="dot oswald-medium flex-center">:</div>
                <div :style="numStyle" class="seconds oswald-medium flex-center">
                    {{ formatPow(data.date.seconds) }}
                </div>
            </template>
        </count-down>
    </div>
</template>

<script>
import countDown from './count-down';

export default {
    name: 'template-10',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        },
        panel: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    components: {
        countDown
    },
    computed: {
        baseInfo() {
            return this.list?.[0] || {};
        },
        boxStyle() {
            const { r, g, b } = this.baseInfo.backgroundColorRgb || {};
            if (this.baseInfo.backGradient) {
                return {
                    backgroundColor: 'transparent',
                    '--gradient': `rgba(${r}, ${g}, ${b}, 0), rgba(${r}, ${g}, ${b}, 0.2), rgba(${r}, ${g}, ${b}, 0)`
                };
            }
            return {
                backgroundColor: this.baseInfo.backgroundColor
            };
        },
        textStyle() {
            return {
                color: this.baseInfo.textColor
            };
        },
        numStyle() {
            return {
                color: this.baseInfo.numColor,
                backgroundColor: this.baseInfo.numBgColor
            };
        }
    },
    methods: {
        formatPow(v) {
            if (v < 10) {
                return `0${v}`;
            }
            return v;
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.phone-template-10 {
    width: 100%;
    height: 30px;
    background-color: #df2029;
    backdrop-filter: blur(10px);
    color: #ffffff;
    box-sizing: border-box;

    &:before {
        width: 100%;
        height: 30px;
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        @include gradient-horizontal(var(--gradient));
    }

    &:after {
        width: 100%;
        @include gradient-horizontal(transparent, transparent);
    }

    &.fixed {
        position: sticky;
        left: 0;
        top: 0;
        z-index: 2;

        &.offset {
            top: 42px;
        }
    }

    .name {
        font-weight: 600;
        font-size: $fs12;
        color: #ffffff;
        line-height: 15px;
        padding-right: 2px;
    }

    .timer {
        height: 18px;
        line-height: 18px;
        z-index: 1;
    }

    .day,
    .hours,
    .minutes,
    .seconds {
        font-size: 11px;
        font-weight: 500;
        width: 18px;
        height: 18px;
        border-radius: 4px;
        background-color: #ffffff;
        color: #d23a31;
    }

    .days {
        .sub {
            font-size: $fs12;
            font-weight: 400;
            padding: 0 3px;
            transform: scale(0.8);
        }
    }

    .dot {
        width: 14px;
        font-size: $fs14;
        font-weight: 500;
        transform: translateY(-2px);
    }
}
</style>
