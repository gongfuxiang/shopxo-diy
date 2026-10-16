<template>
    <div v-if="show_any" class="user flex-row align-c gap-8">
        <div v-if="showAvatar" class="avatar flex-shrink" :style="avatarBoxStyle">
            <image-empty v-model="avatar_inner" fit="cover" :error-img-style="avatarErrorStyle"></image-empty>
        </div>
        <!-- stack：昵称在上、星级在下（样式一） -->
        <div v-if="layout === 'stack'" class="flex-col gap-2 oh flex-1">
            <div v-if="showNickname" class="text-line-1" :style="nicknameStyle">{{ item.nickname }}</div>
            <div v-if="showScore" class="stars flex-row align-c gap-2">
                <span
                    v-for="s in 5"
                    :key="s"
                    class="star"
                    :style="s <= item.score ? starActiveStyle : starInactiveStyle"
                >★</span>
            </div>
        </div>
        <!-- inline：昵称+星级横排（样式二/三） -->
        <div v-else-if="layout === 'inline'" class="flex-1 oh flex-row align-c gap-6" :class="{ 'jc-sb flex-wrap': scoreRight, 'flex-wrap': !scoreRight }">
            <span v-if="showNickname" class="text-line-1" :class="{ 'flex-1': scoreRight }" :style="nicknameStyle">{{ item.nickname }}</span>
            <div v-if="showScore" class="stars flex-row align-c gap-2 flex-shrink">
                <span
                    v-for="s in 5"
                    :key="s"
                    class="star"
                    :style="s <= item.score ? starActiveStyle : starInactiveStyle"
                >★</span>
            </div>
        </div>
        <!-- content：昵称+星级在上、内容在下同列（样式四） -->
        <div v-else-if="layout === 'content'" class="flex-col gap-2 oh flex-1">
            <div class="flex-row align-c gap-6">
                <span v-if="showNickname" class="text-line-1" :style="nicknameStyle">{{ item.nickname }}</span>
                <div v-if="showScore" class="stars flex-row align-c gap-2 flex-shrink">
                    <span
                        v-for="s in 5"
                        :key="s"
                        class="star"
                        :style="s <= item.score ? starActiveStyle : starInactiveStyle"
                    >★</span>
                </div>
            </div>
            <div v-if="showContent" class="text-line-2" :style="contentStyle">{{ item.content }}</div>
        </div>
        <!-- time：昵称+星级+右侧时间（样式五） -->
        <div v-else class="flex-1 oh flex-row align-c gap-6">
            <span v-if="showNickname" class="text-line-1 flex-shrink" :style="nicknameStyle">{{ item.nickname }}</span>
            <div v-if="showScore" class="stars flex-row align-c gap-2 flex-shrink">
                <span
                    v-for="s in 5"
                    :key="s"
                    class="star"
                    :style="s <= item.score ? starActiveStyle : starInactiveStyle"
                >★</span>
            </div>
            <span v-if="showTime" class="time flex-1 tr nowrap" :style="timeStyle">{{ item.time }}</span>
        </div>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    item: { type: Object, default: () => ({}) },
    /** stack | inline | content | time */
    layout: { type: String, default: 'stack' },
    /** inline 时星级靠右 */
    scoreRight: { type: Boolean, default: false },
    showAvatar: { type: Boolean, default: true },
    showNickname: { type: Boolean, default: true },
    showScore: { type: Boolean, default: true },
    showContent: { type: Boolean, default: false },
    showTime: { type: Boolean, default: false },
    avatarImg: { type: Object, default: () => ({}) },
    avatarBoxStyle: { type: String, default: '' },
    avatarErrorStyle: { type: String, default: '' },
    nicknameStyle: { type: String, default: '' },
    starActiveStyle: { type: String, default: '' },
    starInactiveStyle: { type: String, default: '' },
    contentStyle: { type: String, default: '' },
    timeStyle: { type: String, default: '' },
});

const show_any = computed(
    () =>
        props.showAvatar ||
        props.showNickname ||
        props.showScore ||
        (props.layout === 'content' && props.showContent) ||
        (props.layout === 'time' && props.showTime)
);
const avatar_inner = ref(props.avatarImg);
watch(
    () => props.avatarImg,
    (v) => {
        avatar_inner.value = v;
    }
);
</script>
<style lang="scss" scoped>
.avatar {
    background: #f5f5f5;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.star {
    line-height: 1;
}
.time {
    min-width: 0;
}
.tr {
    text-align: right;
}
.nowrap {
    white-space: nowrap;
}
.text-line-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
