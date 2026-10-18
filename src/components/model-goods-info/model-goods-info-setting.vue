<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-goods-info-content :value="value.content" :styles="value.style"></model-goods-info-content>
        </template>
        <template v-else-if="type == '2'">
            <model-goods-info-styles :value="value.style" :content="value.content"></model-goods-info-styles>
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
