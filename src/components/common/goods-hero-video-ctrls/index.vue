<template>
    <div class="video-ctrls" :style="wrap_style">
        <div class="ctrl-btn" :style="btnStyle + btn_box_style">
            <img v-if="pauseImg" class="ctrl-img" :src="pauseImg" :style="img_style" alt="" />
            <span v-else class="ctrl-glyph" :style="glyph_style">❚❚</span>
        </div>
        <div class="ctrl-btn" :style="btnStyle + gap_style + btn_box_style">
            <img v-if="soundImg" class="ctrl-img" :src="soundImg" :style="img_style" alt="" />
            <span v-else class="ctrl-glyph" :style="glyph_style">🔊</span>
        </div>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    pauseImg: { type: String, default: '' },
    /** @deprecated 小程序 cover-view 不支持字体图标，仅保留兼容旧数据，预览不再使用 */
    pauseIcon: { type: String, default: '' },
    soundImg: { type: String, default: '' },
    /** @deprecated 同上 */
    soundIcon: { type: String, default: '' },
    btnStyle: {
        type: String,
        default: 'background:rgba(0,0,0,0.45);border-radius:14px;padding:6px;box-sizing:border-box;',
    },
    iconColor: { type: String, default: 'rgba(255,255,255,1)' },
    iconSize: { type: [Number, String], default: 14 },
    gap: { type: [Number, String], default: 8 },
    /** 额外定位，默认右下 */
    wrapStyle: { type: String, default: '' },
});

const size_num = computed(() => {
    const n = Number(props.iconSize);
    return Number.isFinite(n) && n > 0 ? n : 14;
});
const img_style = computed(() => `width:${size_num.value}px;height:${size_num.value}px;display:block;`);
const glyph_style = computed(
    () =>
        `color:${props.iconColor};font-size:${Math.round(size_num.value * 0.72)}px;line-height:${size_num.value}px;width:${size_num.value}px;height:${size_num.value}px;display:block;text-align:center;overflow:hidden;`
);
const btn_box_style = computed(() => {
    // 与内联 btnStyle 叠加：固定外框，避免 ▶/❚❚/🔊/🔇 切换时背景尺寸跳动
    const s = size_num.value + 12;
    return `width:${s}px;height:${s}px;padding:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;`;
});
const gap_style = computed(() => {
    const n = Number(props.gap);
    const gap = Number.isFinite(n) ? n : 8;
    return `margin-top:${gap}px;`;
});
const wrap_style = computed(() => props.wrapStyle || '');
</script>
<style lang="scss" scoped>
.video-ctrls {
    position: absolute;
    right: 8px;
    bottom: 50px;
    z-index: 5;
    display: flex;
    flex-direction: column;
    align-items: center;
    pointer-events: auto;
}
.ctrl-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    color: #fff;
    box-sizing: border-box;
}
.ctrl-img {
    width: 14px;
    height: 14px;
    display: block;
    object-fit: contain;
}
.ctrl-glyph {
    display: block;
    text-align: center;
    overflow: hidden;
}
</style>
