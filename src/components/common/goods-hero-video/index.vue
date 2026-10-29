<template>
    <div class="video-cover">
        <image-empty :model-value="poster" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
        <div class="play"><span class="tri"></span></div>
    </div>
</template>
<script setup lang="ts">
defineProps({
    poster: {
        type: String,
        default: '',
    },
});
</script>
<style lang="scss" scoped>
.video-cover {
    position: relative;
    width: 100%;
    height: 100%;
    background: #111;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.play {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.45);
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;
}
.tri {
    width: 0;
    height: 0;
    margin-left: 3px;
    border-style: solid;
    border-width: 8px 0 8px 14px;
    border-color: transparent transparent transparent #fff;
}
</style>
