<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-goods-detail-photo-content :value="value.content" :styles="value.style"></model-goods-detail-photo-content>
        </template>
        <template v-else-if="type == '2'">
            <model-goods-detail-photo-styles :value="value.style" :content="value.content"></model-goods-detail-photo-styles>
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

if (!props.value.content || typeof props.value.content !== 'object') {
    props.value.content = {};
}
if (!props.value.style || typeof props.value.style !== 'object') {
    props.value.style = {};
}
</script>
<style lang="scss" scoped>
.setting-content {
    width: 100%;
}
</style>
