<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-line-nav-content :value="value.content"></model-line-nav-content>
        </template>
        <template v-else-if="type == '2'">
            <model-line-nav-styles :value="value.style"></model-line-nav-styles>
        </template>
    </div>
</template>
<script setup lang="ts">
defineProps({
    type: {
        type: String,
        default: '1',
    },
    value: {
        type: Object,
        default: () => ({}),
    },
});
</script>
<style lang="scss" scoped>
.setting-content {
    width: 100%;
}
</style>
