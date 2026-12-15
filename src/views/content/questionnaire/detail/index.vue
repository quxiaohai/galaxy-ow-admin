<template>
    <div class="m-views-problem-detail">
        <text-box>
            <ul v-for="(item, i) in questionnaireInfo" :key="i">
                <li class="label">
                    <span>{{ i + 1 }}</span
                    >、
                    <span>{{ item.label }}</span>
                </li>
                <template
                    v-if="
                        item.type === 'text' ||
                            item.type === 'textarea' ||
                            item.type === 'radio' ||
                            item.type === 'radioAndOther' ||
                            item.type === 'delivery'
                    "
                >
                    <li>{{ item.value }}</li>
                </template>
                <template v-if="item.type === 'img'">
                    <div class="flex picture">
                        <li v-for="url in item.value" :key="url">
                            <media-show :url="url" class="image" />
                        </li>
                    </div>
                </template>
                <template v-if="item.type === 'checkbox' || item.type === 'checkboxAndOther'">
                    <li v-for="(answer, i) in item.value" :key="i">
                        {{ answer }}
                    </li>
                </template>
                <template v-if="item.type === 'checkboxAndInput'">
                    <li v-for="(answer, i) in item.value" :key="i">{{ answer.value }}：{{ answer.input }}</li>
                </template>
                <template v-if="item.type === 'radioTextGroup'">
                    <li v-if="item.value">
                        {{ item.value.value }} <span v-if="!!item.value.input">： {{ item.value.text }}</span>
                    </li>
                </template>
                <template v-if="item.type === 'checkboxTextGroup'">
                    <li v-for="(answer, i) in item.value" :key="i">
                        {{ answer.value }}<span v-if="!!answer.input">： {{ answer.text }}</span>
                    </li>
                </template>
            </ul>
        </text-box>
    </div>
</template>

<script>
import MediaShow from 'common/components/media-show';
import { getJSON } from 'common/util/utils';

const isJSON = str => {
    if (typeof str == 'string') {
        try {
            JSON.parse(str);
            return true;
        } catch (e) {
            return false;
        }
    }
    return false;
};

export default {
    name: 'questionnaire-detail',
    components: { MediaShow },
    data() {
        return {
            questionnaireInfo: []
        };
    },

    mounted() {
        this.loadQuestionnaireInfo();
    },

    methods: {
        handleClose() {
            const obj = this.$route;
            this.$router.push('/content/questionnaire');
            setTimeout(() => {
                this.$store.commit('delTab', obj);
            }, 200);
        },
        async loadQuestionnaireInfo() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.questionnaireInfo, {
                    params: { activityId: this.$route.params.id, userId: this.$route.query.userId }
                })
            );

            if (err) {
                return this.handleClose();
            }

            const data = res.data?.details || [];

            this.questionnaireInfo = data.map(item => {
                const { label, value, type, parentId, fieldId } = getJSON(item?.questionnaire) || {};
                return {
                    label,
                    value: isJSON(value) ? getJSON(value) : value,
                    type,
                    parentId,
                    fieldId
                };
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import 'common/style/static';

.pictures {
    flex-wrap: wrap;
}

.image {
    width: 104px;
    height: 104px;
    margin-right: 16px;
    margin-bottom: 16px;
    border: 1px solid $white-light;
    cursor: pointer;
}

ul {
    .label {
        font-weight: 600;
    }

    li {
        margin: 20px 0;
    }
}
</style>
