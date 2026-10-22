<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-plugins-goods-detail-ask-content :value="value.content" :styles="value.style"></model-plugins-goods-detail-ask-content>
        </template>
        <template v-else-if="type == '2'">
            <model-plugins-goods-detail-ask-styles :value="value.style" :content="value.content"></model-plugins-goods-detail-ask-styles>
        </template>
    </div>
</template>
<script setup lang="ts">
import { normalize_goods_qa_content } from '@/config/const/plugins-goods-detail-ask';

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
normalize_goods_qa_content(props.value.content);
</script>
<style lang="scss" scoped>
.setting-content {
    width: 100%;
}
</style>
