<template>
    <div class="m-views-submenu">
        <app-content />
    </div>
</template>

<script>
import appContent from './content';

export default {
    name: 'submenu',
    components: {
        appContent
    }
};
</script>

<style scoped></style>
