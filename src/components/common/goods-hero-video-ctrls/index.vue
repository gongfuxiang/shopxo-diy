<template>
    <div class="video-ctrls" :style="wrap_style">
        <div class="ctrl-btn" :style="btnStyle">
            <img v-if="pauseImg" class="ctrl-img" :src="pauseImg" :style="img_style" alt="" />
            <icon v-else :name="pause_icon_name" :size="size_text" :color="iconColor"></icon>
        </div>
        <div class="ctrl-btn" :style="btnStyle + gap_style">
            <img v-if="soundImg" class="ctrl-img" :src="soundImg" :style="img_style" alt="" />
            <icon v-else :name="sound_icon_name" :size="size_text" :color="iconColor"></icon>
        </div>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    pauseImg: { type: String, default: '' },
    pauseIcon: { type: String, default: 'player-pause' },
    soundImg: { type: String, default: '' },
    soundIcon: { type: String, default: 'speaker' },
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

function icon_name(name: string, fallback: string) {
    const n = name == null || name === '' ? fallback : String(name);
    return n.indexOf('icon-') === 0 ? n.slice(5) : n;
}

const pause_icon_name = computed(() => icon_name(props.pauseIcon, 'player-pause'));
const sound_icon_name = computed(() => icon_name(props.soundIcon, 'speaker'));
const size_text = computed(() => {
    const n = Number(props.iconSize);
    return String(Number.isFinite(n) && n > 0 ? n : 14);
});
const img_style = computed(() => {
    const n = Number(props.iconSize);
    const size = Number.isFinite(n) && n > 0 ? n : 14;
    return `width:${size}px;height:${size}px;display:block;`;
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
}
.ctrl-img {
    width: 14px;
    height: 14px;
    display: block;
    object-fit: contain;
}
</style>
