<template>
    <span class="expire-line flex-row align-c" :style="textStyle">
        <span class="nowrap">剩余{{ days }}天</span>
        <span class="expire-split"></span>
        <span class="nowrap">{{ endTime }}</span>
    </span>
</template>
<script setup lang="ts">
const props = defineProps({
    endTime: {
        type: String,
        default: '',
    },
    textStyle: {
        type: String,
        default: '',
    },
});

/** 按结束日期算出当前还剩多少天，演示用 */
const days = computed(() => {
    const end = new Date(String(props.endTime).replace(/-/g, '/'));
    if (Number.isNaN(end.getTime())) {
        return 0;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    const diff = Math.round((end.getTime() - today.getTime()) / 86400000);
    return diff > 0 ? diff : 0;
});
</script>
<style lang="scss" scoped>
.expire-line {
    line-height: 1.2;
}
.expire-split {
    width: 1px;
    height: 0.9em;
    margin: 0 0.6em;
    background: currentColor;
    opacity: 0.45;
    flex-shrink: 0;
}
</style>
