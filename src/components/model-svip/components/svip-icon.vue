<template>
    <div class="svip-icon-inner flex-row align-c jc-c">
        <image-empty
            v-if="img?.length > 0"
            v-model="img[0]"
            class="icon-img"
            :error-img-style="`width:${size}px;height:${size}px;`"
        ></image-empty>
        <icon v-else :name="name || 'admin-store-vip'" :size="String(size)" :color="color"></icon>
    </div>
</template>
<script setup lang="ts">
defineProps({
    img: {
        type: Array as PropType<uploadList[]>,
        default: () => [],
    },
    name: {
        type: String,
        default: 'admin-store-vip',
    },
    color: {
        type: String,
        default: '#333',
    },
    size: {
        type: [Number, String],
        default: 18,
    },
});
</script>
<style lang="scss" scoped>
.icon-img {
    width: 1.8rem;
    height: 1.8rem;
    object-fit: contain;
}
</style>
