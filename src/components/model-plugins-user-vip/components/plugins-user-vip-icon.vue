<template>
    <div class="plugins-user-vip-level-img" :style="box_style">
        <image-empty v-if="has_img" v-model="img[0]" class="w h" fit="contain"></image-empty>
        <img v-else class="sample-img" :src="sample_img" alt="" />
    </div>
</template>
<script setup lang="ts">
import { plugins_user_vip_level_icon } from '@/config/const/plugins-user-vip';

const props = defineProps({
    img: {
        type: Array as PropType<uploadList[]>,
        default: () => [],
    },
    size: {
        type: [Number, String],
        default: 32,
    },
});

/** 后台还没下发等级图时，预览用后端这张示例 */
const sample_img = computed(() => plugins_user_vip_level_icon());
const has_img = computed(() => Array.isArray(props.img) && props.img.length > 0);
const box_style = computed(() => {
    const n = Number(props.size);
    const size = Number.isFinite(n) && n > 0 ? n : 32;
    return `width:${size}px;height:${size}px;`;
});
</script>
<style lang="scss" scoped>
.plugins-user-vip-level-img {
    flex-shrink: 0;
    overflow: hidden;
    border-radius: 50%;
}
.sample-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
</style>
