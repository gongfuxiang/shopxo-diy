<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-plugins-user-vip-content :value="value.content" :styles="value.style"></model-plugins-user-vip-content>
        </template>
        <template v-else-if="type == '2'">
            <model-plugins-user-vip-styles :value="value.style" :content="value.content"></model-plugins-user-vip-styles>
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
