<template>
    <div v-if="show_any" class="price-row flex-row align-e flex-wrap" :style="row_gap_style">
        <div v-if="showPrice || showLabel" class="flex-row align-e gap-4">
            <span v-if="showLabel" :style="priceLabelStyle">{{ priceLabel }}</span>
            <span v-if="showPrice" class="flex-row align-e">
                <span :style="symbolStyle || priceStyle">¥</span>
                <span :style="priceStyle">{{ price_amount }}</span>
            </span>
        </div>
        <span v-if="showMarket" class="market" :style="marketStyle">{{ marketPrice }}</span>
        <div v-if="showSvip" class="svip-badge flex-row align-c flex-shrink" :style="svipSizeStyle">
            <span class="svip-l flex-row align-c jc-c" :style="svipTagStyle">
                <image-empty
                    v-if="has_svip_img"
                    v-model="svipIconImg[0]"
                    class="svip-icon-img"
                    :error-img-style="svip_icon_error_style"
                ></image-empty>
                <icon
                    v-else-if="svipIcon"
                    :name="svipIcon"
                    :size="String(svipIconSize)"
                    :color="svipIconColor"
                ></icon>
                <template v-else>SVIP</template>
            </span>
            <span class="svip-r" :style="svipPriceStyle">{{ svipPrice }}</span>
        </div>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    priceLabel: { type: String, default: '到手价' },
    price: { type: String, default: '¥199.00' },
    marketPrice: { type: String, default: '售价¥299.00' },
    svipPrice: { type: String, default: '¥26.00' },
    priceLabelStyle: { type: String, default: '' },
    priceStyle: { type: String, default: '' },
    symbolStyle: { type: String, default: '' },
    marketStyle: { type: String, default: '' },
    svipTagStyle: { type: String, default: '' },
    svipPriceStyle: { type: String, default: '' },
    svipSizeStyle: { type: String, default: '' },
    svipIconImg: { type: Array as PropType<uploadList[]>, default: () => [] },
    svipIcon: { type: String, default: '' },
    svipIconColor: { type: String, default: '#e8d3b0' },
    svipIconSize: { type: [Number, String], default: 12 },
    showLabel: { type: Boolean, default: true },
    showPrice: { type: Boolean, default: true },
    showMarket: { type: Boolean, default: true },
    showSvip: { type: Boolean, default: true },
    /** 售价与原价之间的间距（px） */
    marketGap: { type: Number, default: 8 },
});

const show_any = computed(() => props.showLabel || props.showPrice || props.showMarket || props.showSvip);
const row_gap_style = computed(() => {
    const n = Number(props.marketGap);
    return `gap:${Number.isFinite(n) ? n : 8}px;`;
});
const price_amount = computed(() => String(props.price || '').replace(/^¥\s*/, ''));
const has_svip_img = computed(() => Array.isArray(props.svipIconImg) && props.svipIconImg.length > 0);
const svip_icon_error_style = computed(() => {
    const s = Number(props.svipIconSize) || 12;
    return `width:${s}px;height:${s}px;`;
});
</script>
<style lang="scss" scoped>
.price-row {
    width: 100%;
}
.market {
    text-decoration: line-through;
    padding-bottom: 2px;
}
.svip-badge {
    border-radius: 4px;
    overflow: hidden;
    line-height: 1.4;
    margin-bottom: 2px;
}
.svip-l {
    padding: 2px 5px;
    min-height: 1.4em;
}
.svip-r {
    padding: 2px 5px;
}
.svip-icon-img {
    width: 1.2em;
    height: 1.2em;
    display: block;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
</style>
