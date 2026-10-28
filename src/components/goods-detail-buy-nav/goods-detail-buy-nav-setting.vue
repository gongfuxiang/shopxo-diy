<template>
    <div class="container">
        <template v-if="type == '1'">
            <goods-detail-buy-nav-content :value="value.content" :styles="value.style"></goods-detail-buy-nav-content>
        </template>
        <template v-else-if="type == '2'">
            <goods-detail-buy-nav-styles :value="value.style" :theme="value.content?.theme" :nav-mode="value.content?.nav_mode"></goods-detail-buy-nav-styles>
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
.container {
    width: 100%;
}
</style>
