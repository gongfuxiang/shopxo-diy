<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <!-- 样式一：七日进度 + 签到按钮（数据由后台下发，此处预览用 mock） -->
            <div v-if="theme === '0'" class="plugins-signin theme0 flex-row align-c" :style="card_style">
                <div class="day-list flex-1 flex-row jc-sa align-c">
                    <div v-for="(item, index) in mock.day_list" :key="index" class="day-item flex-col align-c gap-4">
                        <div class="reward-box flex-row align-c jc-c" :class="'type-' + item.reward_type" :style="item.reward_type === 'done' ? done_box_style : ''">
                            <template v-if="item.reward_type === 'done'">
                                <span class="check-mark" :style="done_icon_style">✓</span>
                            </template>
                            <template v-else-if="item.reward_type === 'coin'">
                                <span class="deco-coin">★</span>
                            </template>
                            <template v-else-if="item.reward_type === 'flash'">
                                <span class="deco-flash">⚡</span>
                            </template>
                            <template v-else-if="item.reward_type === 'packet'">
                                <span class="deco-packet">🧧</span>
                            </template>
                            <template v-else>
                                <span class="deco-gift">🎁</span>
                            </template>
                        </div>
                        <div class="day-label text-line-1" :style="day_label_style">{{ item.label }}</div>
                    </div>
                </div>
                <div class="btn-pill flex-shrink nowrap" :style="button_style">{{ mock.button_text }}</div>
            </div>

            <!-- 样式二：礼盒 + 文案 + 立即签到 -->
            <div v-else class="plugins-signin theme1 flex-row align-c gap-10" :style="card_style">
                <div class="gift-wrap flex-shrink flex-row align-c jc-c" :style="gift_wrap_style">
                    <image-empty
                        v-if="has_gift_img"
                        v-model="gift_icon_img[0]"
                        fit="contain"
                        :error-img-style="gift_icon_error_style"
                        class="gift-icon-img"
                    ></image-empty>
                    <icon
                        v-else-if="gift_icon"
                        :name="gift_icon"
                        :size="String(gift_icon_size)"
                        :color="gift_icon_color"
                    ></icon>
                </div>
                <div class="flex-col gap-4 oh flex-1">
                    <div class="flex-row align-c gap-4 text-line-1">
                        <span class="fw-b" :style="title_style">{{ mock.title }}</span>
                        <span class="coin-mini flex-shrink flex-row align-c jc-c" :style="reward_icon_box_style">
                            <image-empty
                                v-if="has_reward_img"
                                v-model="reward_icon_img[0]"
                                fit="contain"
                                :error-img-style="reward_icon_error_style"
                                class="reward-icon-img"
                            ></image-empty>
                            <icon
                                v-else-if="reward_icon"
                                :name="reward_icon"
                                :size="String(reward_icon_size)"
                                :color="reward_icon_color"
                            ></icon>
                        </span>
                        <span class="fw-b" :style="reward_style">{{ mock.reward_text }}</span>
                    </div>
                    <div class="text-line-1" :style="desc_style">{{ mock.desc }}</div>
                </div>
                <div class="btn-pill flex-shrink nowrap" :style="button_style">{{ mock.button_text_banner }}</div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer } from '@/utils';
import { old_padding, ensure_module_outer_padding } from '@/utils/common';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览 mock，真实数据由后台接口下发 */
const mock = {
    day_list: [
        { label: '今天', reward_type: 'done' },
        { label: '2天', reward_type: 'coin' },
        { label: '3天', reward_type: 'coin' },
        { label: '4天', reward_type: 'flash' },
        { label: '5天', reward_type: 'packet' },
        { label: '6天', reward_type: 'coin' },
        { label: '7天', reward_type: 'gift' },
    ],
    button_text: '签到',
    title: '签到立即获取',
    reward_text: '+20',
    desc: '连续签到3天，额外活动15积分',
    button_text_banner: '立即签到',
};

const theme = ref('0');
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const day_label_style = ref('');
const done_box_style = ref('');
const done_icon_style = ref('');
const button_style = ref('');
const title_style = ref('');
const reward_style = ref('');
const desc_style = ref('');
const gift_wrap_style = ref('');
const gift_icon_img = ref<uploadList[]>([]);
const gift_icon = ref('gift');
const gift_icon_color = ref('rgba(234, 126, 63, 1)');
const gift_icon_size = ref(28);
const reward_icon_img = ref<uploadList[]>([]);
const reward_icon = ref('points-terse');
const reward_icon_color = ref('rgba(232, 163, 23, 1)');
const reward_icon_size = ref(14);
const reward_icon_box_style = ref('');

const has_gift_img = computed(() => Array.isArray(gift_icon_img.value) && gift_icon_img.value.length > 0);
const has_reward_img = computed(() => Array.isArray(reward_icon_img.value) && reward_icon_img.value.length > 0);
const gift_icon_error_style = computed(() => {
    const s = Number(gift_icon_size.value) || 28;
    return `width:${s}px;height:${s}px;`;
});
const reward_icon_error_style = computed(() => {
    const s = Number(reward_icon_size.value) || 14;
    return `width:${s}px;height:${s}px;`;
});

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            theme.value = content.theme === '1' ? '1' : '0';
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            const radius = style.content_radius ?? 12;
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : { ...old_padding, padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 12, padding_right: 12 };
            const color_list = style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const bg = has_bg
                ? gradient_computer({
                      color_list,
                      direction: style.content_direction || '90deg',
                  })
                : '';
            const bg_img = background_computer({
                background_img: style.content_background_img || [],
                background_img_style: style.content_background_img_style || '2',
            });
            card_style.value = `${bg}${bg_img}border-radius:${radius}px;overflow:hidden;${padding_computer(pad)}`;

            day_label_style.value = `color:${style.day_label_color || '#999'};font-size:${style.day_label_size || 10}px;`;
            done_box_style.value = `background:${style.done_bg_color || '#ff4d4f'};`;
            done_icon_style.value = `color:${style.done_icon_color || '#fff'};`;
            const btn_r = style.button_radius ?? 20;
            button_style.value = `background:${style.button_bg_color || '#ff4d4f'};color:${style.button_text_color || '#fff'};font-size:${style.button_size || 13}px;border-radius:${btn_r}px;`;
            title_style.value = `color:${style.title_color || '#333'};font-size:${style.title_size || 14}px;font-weight:${style.title_weight || 'bold'};`;
            reward_style.value = `color:${style.reward_color || '#ff5a46'};font-size:${style.reward_size || 14}px;`;
            desc_style.value = `color:${style.desc_color || '#999'};font-size:${style.desc_size || 11}px;`;
            gift_icon_img.value = Array.isArray(style.gift_icon_img) ? style.gift_icon_img : [];
            if ((!Array.isArray(style.gift_icon_img) || style.gift_icon_img.length === 0) && !style.gift_icon) {
                style.gift_icon = 'gift';
            }
            gift_icon.value = style.gift_icon || '';
            gift_icon_color.value = style.gift_icon_color || 'rgba(234, 126, 63, 1)';
            gift_icon_size.value = Number(style.gift_icon_size) || 28;
            const gi = gift_icon_size.value;
            const wrap = Math.max(48, gi + 20);
            gift_wrap_style.value = `background:${style.gift_bg_color || 'rgba(255,236,220,1)'};width:${wrap}px;height:${wrap}px;`;
            reward_icon_img.value = Array.isArray(style.reward_icon_img) ? style.reward_icon_img : [];
            if ((!Array.isArray(style.reward_icon_img) || style.reward_icon_img.length === 0) && !style.reward_icon) {
                style.reward_icon = 'points-terse';
            }
            reward_icon.value = style.reward_icon || '';
            reward_icon_color.value = style.reward_icon_color || 'rgba(232, 163, 23, 1)';
            reward_icon_size.value = Number(style.reward_icon_size) || 14;
            const ri = reward_icon_size.value;
            reward_icon_box_style.value = `width:${Math.max(16, ri)}px;height:${Math.max(16, ri)}px;`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.plugins-signin {
    width: 100%;
    box-sizing: border-box;
}
.theme0 {
    gap: 8px;
    min-height: 64px;
}
.theme1 {
    min-height: 64px;
}
.day-list {
    min-width: 0;
    gap: 2px;
}
.day-item {
    min-width: 0;
    flex: 1;
}
.reward-box {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    &.type-done {
        background: #ff4d4f;
    }
    &.type-coin {
        background: linear-gradient(145deg, #ffe08a, #f5b942);
        box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.08);
    }
    &.type-flash {
        background: linear-gradient(145deg, #fff3c4, #ffc94a);
    }
    &.type-packet {
        background: transparent;
        border-radius: 0;
    }
    &.type-gift {
        background: transparent;
        border-radius: 0;
        width: 30px;
        height: 30px;
    }
}
.check-mark {
    font-size: 14px;
    font-weight: 700;
    line-height: 1;
}
.gift-icon-img,
.reward-icon-img {
    width: 100%;
    height: 100%;
    :deep(.el-image) {
        width: 100%;
        height: 100%;
    }
}
.deco-coin {
    font-size: 12px;
    color: #fff8e0;
    text-shadow: 0 1px 0 rgba(180, 100, 0, 0.35);
}
.deco-flash {
    font-size: 16px;
    line-height: 1;
}
.deco-packet,
.deco-gift {
    font-size: 22px;
    line-height: 1;
}
.btn-pill {
    padding: 6px 14px;
    line-height: 1.2;
    text-align: center;
}
.gift-wrap {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    overflow: hidden;
}
.coin-mini {
    width: 16px;
    height: 16px;
    overflow: hidden;
}
.nowrap {
    white-space: nowrap;
}
</style>
