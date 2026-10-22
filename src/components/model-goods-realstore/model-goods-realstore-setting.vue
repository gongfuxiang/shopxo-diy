<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-goods-realstore-content :value="value.content" :styles="value.style"></model-goods-realstore-content>
        </template>
        <template v-else-if="type == '2'">
            <model-goods-realstore-styles :value="value.style" :content="value.content"></model-goods-realstore-styles>
        </template>
    </div>
</template>
<script setup lang="ts">
import { normalize_goods_realstore_content } from '@/config/const/plugins-goods-detail-realstore';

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
normalize_goods_realstore_content(props.value.content);
</script>
<style lang="scss" scoped>
.setting-content {
    width: 100%;
}
</style>
