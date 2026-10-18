<template>
    <div class="setting-content">
        <template v-if="type == '1'">
            <model-my-service-content :value="value.content"></model-my-service-content>
        </template>
        <template v-else-if="type == '2'">
            <model-my-service-styles
                :value="value.style"
                :theme="value.content?.theme"
                :title-show="value.content?.title_show"
                :arrow-show="value.content?.arrow_show"
                :display-style="value.content?.display_style"
                :row="value.content?.row"
            ></model-my-service-styles>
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
