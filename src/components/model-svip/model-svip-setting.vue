<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-svip-content :value="value.content" :styles="value.style"></model-svip-content>
        </template>
        <template v-else-if="type == '2'">
            <model-svip-styles :value="value.style" :content="value.content"></model-svip-styles>
        </template>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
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
