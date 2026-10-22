<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-plugins-goods-detail-goodsservice-content :value="value.content" :styles="value.style"></model-plugins-goods-detail-goodsservice-content>
        </template>
        <template v-else-if="type == '2'">
            <model-plugins-goods-detail-goodsservice-styles :value="value.style" :content="value.content"></model-plugins-goods-detail-goodsservice-styles>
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
