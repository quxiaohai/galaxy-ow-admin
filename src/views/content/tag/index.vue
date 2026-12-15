<template>
    <div class="m-views-content-tag">
        <app-content />
    </div>
</template>

<script>
import appContent from './content';

export default {
    name: 'content-tag',
    components: {
        appContent
    }
};
</script>
