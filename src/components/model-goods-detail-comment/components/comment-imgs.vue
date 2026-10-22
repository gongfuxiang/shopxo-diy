<template>
    <div v-if="item.img_count > 0" class="imgs flex-row" :style="imgsWrapStyle">
        <div
            v-for="n in Math.min(item.img_count, 4)"
            :key="n"
            class="img-box re"
            :style="imgBoxStyle"
        >
            <image-empty v-model="goods_inner" fit="cover" :error-img-style="imgErrorStyle"></image-empty>
            <div
                v-if="n === 4 && item.more > 0"
                class="more-mask flex-row align-c jc-c"
                :style="moreMaskStyle"
            >
                +{{ item.more }}
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    item: { type: Object, default: () => ({}) },
    goodsImg: { type: Object, default: () => ({}) },
    imgsWrapStyle: { type: String, default: '' },
    imgBoxStyle: { type: String, default: '' },
    imgErrorStyle: { type: String, default: '' },
    moreMaskStyle: { type: String, default: '' },
});

const goods_inner = ref(props.goodsImg);
watch(
    () => props.goodsImg,
    (v) => {
        goods_inner.value = v;
    }
);
</script>
<style lang="scss" scoped>
.imgs {
    width: 100%;
    min-width: 0;
    flex-wrap: wrap;
}
.img-box {
    max-width: 100%;
    background: #f5f5f5;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.more-mask {
    position: absolute;
    inset: 0;
    font-size: 13px;
    font-weight: 600;
}
</style>
