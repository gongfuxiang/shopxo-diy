<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-user-info-content :value="value.content" :styles="value.style"></model-user-info-content>
        </template>
        <template v-else-if="type == '2'">
            <model-user-info-styles
                :value="value.style"
                :theme="value.content?.theme"
                :config="value.content?.config"
                :has-side="!!(value.content?.side_list?.length)"
            ></model-user-info-styles>
        </template>
    </div>
</template>
<script setup lang="ts">
/**
 * @description: 用户信息（设置）
 * @param type{String} 类型（1：内容，2：样式）
 * @param value{Object} 传过来的数据，用于数据渲染
 */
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
