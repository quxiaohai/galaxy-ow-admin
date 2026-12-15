<template>
    <div class="m-views-menu">
        <app-content />
    </div>
</template>

<script>
import appContent from './content';

export default {
    name: 'menu',
    components: {
        appContent
    }
};
</script>

<style scoped></style>
