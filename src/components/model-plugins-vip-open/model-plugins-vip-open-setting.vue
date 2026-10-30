<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-plugins-vip-open-content :value="value.content" :styles="value.style"></model-plugins-vip-open-content>
        </template>
        <template v-else-if="type == '2'">
            <model-plugins-vip-open-styles :value="value.style" :content="value.content"></model-plugins-vip-open-styles>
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
