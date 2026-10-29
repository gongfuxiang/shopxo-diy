<template>
    <i class="iconfont" :class="className" :style="'font-size:' + size_px + 'px;' + (props.color && (props.color.indexOf('#') != -1 || props.color.indexOf('rgba') != -1) ? 'color:' + props.color + ';' : '') + styles" @click="onClick">
        <slot></slot>
    </i>
</template>

<script lang="ts" setup>
const props = defineProps({
    // 通过传递类名，来自定义样式
    name: {
        type: String,
        default: '',
    },
    color: {
        type: String,
        default: '',
    },
    // 样式滑块常为 number，模板字面量常为 string
    size: {
        type: [String, Number],
        default: '',
    },
    styles: {
        type: String,
        default: '',
    },
});
const size_px = computed(() => {
    const n = Number(props.size);
    return Number.isFinite(n) && n > 0 ? String(n) : String(props.size ?? '');
});
const className = computed(() => {
    return `icon-${props.name} ${props.color ? (props.color.indexOf('#') == -1 ? `cr-${props.color}` : '') : ''}`;
});
const emit = defineEmits(['click']);
function onClick() {
    // 回调方法
    emit('click');
}
</script>

<style lang="scss">
@import '@/assets/icons/iconfont.css';
i.iconfont {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    font-size: inherit;
    gap: 0.5rem;
    &:hover {
        opacity: 0.8;
    }
}
</style>
