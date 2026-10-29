<template>
    <div class="media-switch" :style="boxStyle" @click.stop>
        <span v-if="showVideo" class="item" :style="index === 0 ? activeStyle : idleStyle" @click="$emit('jump', 0)">{{ videoLabel }}</span>
        <span class="item" :style="album_on ? activeStyle : idleStyle" @click="$emit('jump', showVideo ? 1 : 0)">{{ album_text }}</span>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    index: {
        type: Number,
        default: 0,
    },
    showVideo: {
        type: Boolean,
        default: true,
    },
    videoLabel: {
        type: String,
        default: '视频',
    },
    albumLabel: {
        type: String,
        default: '图集',
    },
    albumCount: {
        type: String,
        default: '',
    },
    boxStyle: {
        type: String,
        default: '',
    },
    activeStyle: {
        type: String,
        default: '',
    },
    idleStyle: {
        type: String,
        default: '',
    },
});
defineEmits(['jump']);
const album_on = computed(() => !props.showVideo || props.index > 0);
const album_text = computed(() => {
    const label = props.albumLabel || '';
    const count = props.albumCount || '';
    if (label && count) return `${label} ${count}`;
    return label || count;
});
</script>
<style lang="scss" scoped>
.media-switch {
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    max-width: 100%;
}
.item {
    box-sizing: border-box;
    font-size: 11px;
    line-height: 1.45;
    text-align: center;
    cursor: pointer;
    white-space: nowrap;
}
</style>
