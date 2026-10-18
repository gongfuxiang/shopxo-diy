<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-sign-in-content :value="value.content" :styles="value.style"></model-sign-in-content>
        </template>
        <template v-else-if="type == '2'">
            <model-sign-in-styles :value="value.style" :content="value.content"></model-sign-in-styles>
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
