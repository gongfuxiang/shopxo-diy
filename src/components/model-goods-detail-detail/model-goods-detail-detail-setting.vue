<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-goods-detail-detail-content :value="form.content" :styles="form.style"></model-goods-detail-detail-content>
        </template>
        <template v-else-if="type == '2'">
            <model-goods-detail-detail-styles :value="form.style" :content="form.content"></model-goods-detail-detail-styles>
        </template>
    </div>
</template>
<script setup lang="ts">
import { normalize_goods_intro_content } from '@/config/const/goods-detail-detail';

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

const form = reactive(props.value);
if (!form.content || typeof form.content !== 'object') {
    form.content = {};
}
if (!form.style || typeof form.style !== 'object') {
    form.style = {};
}
normalize_goods_intro_content(form.content);
</script>
<style lang="scss" scoped>
.setting-content {
    width: 100%;
}
</style>
