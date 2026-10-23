<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-plugins-signin-content :value="value.content" :styles="value.style"></model-plugins-signin-content>
        </template>
        <template v-else-if="type == '2'">
            <model-plugins-signin-styles :value="value.style" :content="value.content"></model-plugins-signin-styles>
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
