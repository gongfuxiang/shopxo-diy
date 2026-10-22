<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-goods-detail-discount-info-content :value="value.content"></model-goods-detail-discount-info-content>
        </template>
        <template v-else-if="type == '2'">
            <model-goods-detail-discount-info-styles :value="value.style" :content="value.content"></model-goods-detail-discount-info-styles>
        </template>
    </div>
</template>
<script setup lang="ts">
import { normalize_goods_discount_info_content, normalize_goods_discount_info_style } from '@/config/const/goods-detail-discount-info';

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
normalize_goods_discount_info_content(props.value.content);
normalize_goods_discount_info_style(props.value.style);
</script>
<style lang="scss" scoped>
.setting-content {
    width: 100%;
}
</style>
