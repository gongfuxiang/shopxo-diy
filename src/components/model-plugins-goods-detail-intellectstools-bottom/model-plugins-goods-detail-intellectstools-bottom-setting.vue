<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-plugins-goods-detail-intellectstools-bottom-content :value="value.content"></model-plugins-goods-detail-intellectstools-bottom-content>
        </template>
        <template v-else-if="type == '2'">
            <model-plugins-goods-detail-intellectstools-bottom-styles :value="value.style"></model-plugins-goods-detail-intellectstools-bottom-styles>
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
