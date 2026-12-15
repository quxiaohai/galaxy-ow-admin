<template>
    <div @click="visible = true">
        <slot/>
        <model-box v-model="visible">
            <div class="message-content">
                <slot name="content"/>{{ content }}
            </div>
        </model-box>
    </div>
</template>

<script>
export default {
    name: 'model-box-text',
    props: {
        content: String
    },
    data() {
        return {
            visible: false
        };
    }
};
</script>

<style lang="scss" scoped>
@import "common/style/static";

.message-content {
    min-width: 100px;
    max-width: 400px;
    padding: 15px;
    box-shadow: 3px 3px 12px rgba($c0, 0.2);
    line-height: 20px;
    background-color: $c1;
    border-radius: 8px;
    font-size: 14px;
    color: $gray-dark;
    word-break: break-word;
}
</style>
