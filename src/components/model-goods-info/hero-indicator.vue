<template>
    <div v-if="type === 'line'" class="hero-lines flex-row align-c" :class="{ 'is-vertical': is_vertical }">
        <span v-for="(_, i) in photos" :key="i" class="line" :style="i === index ? active_style : inactiveStyle"></span>
    </div>
    <div v-else-if="type === 'number'" class="hero-num flex-row align-c" :class="[align_class, { 'is-vertical': is_vertical }]">
        <span class="num" :style="numStyle">{{ index + 1 }}/{{ photos.length }}</span>
    </div>
    <div v-else class="hero-dots flex-row align-c gap-4" :class="[align_class, { 'is-vertical': is_vertical }]">
        <span
            v-for="(_, i) in photos"
            :key="i"
            class="dot"
            :class="{ active: i === index }"
            :style="i === index ? active_style : inactiveStyle"
        ></span>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    photos: {
        type: Array,
        default: () => [],
    },
    index: {
        type: Number,
        default: 0,
    },
    type: {
        type: String,
        default: 'dot',
    },
    align: {
        type: String,
        default: 'center',
    },
    activeColor: {
        type: String,
        default: '#ff4d4f',
    },
    inactiveStyle: {
        type: String,
        default: 'background:rgba(255,255,255,0.75);',
    },
    numStyle: {
        type: String,
        default: 'color:#fff;background:rgba(0,0,0,0.45);border-radius:10px;',
    },
    position: {
        type: String,
        default: 'bottom',
    },
    direction: {
        type: String,
        default: 'horizontal',
    },
});

const active_style = computed(() => `background:${props.activeColor};`);
const is_vertical = computed(() => props.direction === 'vertical');
const align_class = computed(() => {
    if (props.align === 'left') return 'is-left';
    if (props.align === 'right') return 'is-right';
    return 'is-center';
});
</script>
<style lang="scss" scoped>
.hero-lines {
    width: 100%;
}
.hero-dots,
.hero-num {
    width: auto;
}
.hero-dots,
.hero-num {
    &.is-left {
        justify-content: flex-start;
        padding-left: 12px;
    }
    &.is-center {
        justify-content: center;
    }
    &.is-right {
        justify-content: flex-end;
        padding-right: 12px;
    }
    &.is-vertical {
        flex-direction: column;
        width: auto;
        padding-left: 0;
        padding-right: 0;
    }
}
.hero-lines {
    gap: 4px;
    padding: 0 12px;
    &.is-vertical {
        flex-direction: column;
        width: auto;
        height: 100%;
        padding: 12px 0;
    }
}
.line {
    flex: 1;
    height: 3px;
    min-width: 0;
}
.hero-lines.is-vertical .line {
    width: 3px;
    height: auto;
    flex: 1 1 0;
}
.dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    box-shadow: 0 0 2px rgba(0, 0, 0, 0.15);
    &.active {
        width: 14px;
        border-radius: 4px;
    }
}
.is-vertical .dot.active {
    width: 6px;
    height: 14px;
}
.num {
    min-width: 36px;
    padding: 2px 8px;
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.45);
    color: #fff;
    font-size: 12px;
    line-height: 1.4;
    text-align: center;
}
</style>
