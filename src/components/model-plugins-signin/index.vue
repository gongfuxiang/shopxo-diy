<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <!-- 样式一：七日进度 + 签到按钮（数据由后台下发，此处预览用 mock） -->
            <div v-if="theme === '0'" class="plugins-signin theme0 flex-row align-c" :style="card_style">
                <div class="day-list flex-1 flex-row jc-sa align-c">
                    <div v-for="(item, index) in show_days" :key="index" class="day-item flex-col align-c gap-4">
                        <div class="reward-box flex-row align-c jc-c" :style="item.reward_type === 'done' ? done_box_style : pending_box_style">
                            <template v-if="item.reward_type === 'done'">
                                <image-empty
                                    v-if="has_done_img"
                                    v-model="done_icon_img[0]"
                                    fit="contain"
                                    :error-img-style="done_img_style"
                                    class="pending-icon-img"
                                ></image-empty>
                                <icon v-else-if="done_icon" :name="done_icon" :size="String(done_icon_size)" :color="done_icon_color"></icon>
                            </template>
                            <template v-else>
                                <image-empty
                                    v-if="has_pending_img"
                                    v-model="pending_icon_img[0]"
                                    fit="contain"
                                    :error-img-style="pending_img_style"
                                    class="pending-icon-img"
                                ></image-empty>
                                <icon v-else-if="pending_icon" :name="pending_icon" :size="String(pending_icon_size)" :color="pending_icon_color"></icon>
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
                    <div class="reward-line flex-row align-c">
                        <span class="fw-b reward-title text-line-1" :style="title_style">{{ mock.title }}</span>
                        <span v-if="show_reward_icon || mock.reward_text" class="reward-pair flex-row align-c flex-shrink" :style="reward_gap_style">
                            <span v-if="show_reward_icon" class="coin-mini flex-shrink flex-row align-c jc-c" :style="reward_icon_box_style">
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
                            <span v-if="mock.reward_text" class="fw-b flex-shrink" :style="reward_style">{{ mock.reward_text }}</span>
                        </span>
                    </div>
                    <div class="text-line-1" :style="desc_style">{{ mock.desc }}</div>
                </div>
                <div class="btn-pill flex-shrink nowrap" :style="button_style">{{ mock.button_text_banner }}</div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer, border_computer } from '@/utils';
import { old_padding, ensure_module_outer_padding } from '@/utils/common';
import { ensure_signin_day_chip, signin_day_chip_padding } from '@/config/const/plugins-signin';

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
    title: '签到后获得',
    reward_text: '+20',
    desc: '明天签到奖励 30 积分',
    button_text_banner: '立即签到',
};

const show_days = ref(mock.day_list);
const theme = ref('0');
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const day_label_style = ref('');
const done_box_style = ref('');
const done_icon_img = ref<uploadList[]>([]);
const done_icon = ref('check');
const done_icon_color = ref('rgba(255, 255, 255, 1)');
const done_icon_size = ref(14);
const pending_box_style = ref('');
const pending_icon_img = ref<uploadList[]>([]);
const pending_icon = ref('star');
const pending_icon_color = ref('rgba(255, 248, 224, 1)');
const pending_icon_size = ref(14);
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
const reward_gap_style = ref('');

const has_gift_img = computed(() => Array.isArray(gift_icon_img.value) && gift_icon_img.value.length > 0);
const has_reward_img = computed(() => Array.isArray(reward_icon_img.value) && reward_icon_img.value.length > 0);
const has_pending_img = computed(() => Array.isArray(pending_icon_img.value) && pending_icon_img.value.length > 0);
const has_done_img = computed(() => Array.isArray(done_icon_img.value) && done_icon_img.value.length > 0);
const show_reward_icon = computed(() => has_reward_img.value || !!reward_icon.value);
const done_img_style = computed(() => {
    const s = Number(done_icon_size.value) || 14;
    return `width:${s}px;height:${s}px;`;
});
const pending_img_style = computed(() => {
    const s = Number(pending_icon_size.value) || 14;
    return `width:${s}px;height:${s}px;`;
});

/** 只有没设过才用默认色。背景清空后无底色，文字清空后用黑色 */
const kept = (value: any, fallback: string, empty = 'rgba(0,0,0,0)') => {
    if (value == null) {
        return fallback;
    }
    return value === '' ? empty : value;
};
const ink = (value: any, fallback: string) => kept(value, fallback, '#000');
const corner = (value: any, fallback: number) => {
    if (value && typeof value === 'object' && value.radius_top_left != null) {
        return value;
    }
    const n = Number(value);
    const v = Number.isFinite(n) ? n : fallback;
    return { radius_top_left: v, radius_top_right: v, radius_bottom_right: v, radius_bottom_left: v };
};
const pad_of = (value: any, fallback: Record<string, number>) => (value && typeof value === 'object' ? value : fallback);
const chip_size = (size: number, pad: any) => {
    const top = Number(pad?.padding_top) || 0;
    const right = Number(pad?.padding_right) || 0;
    const bottom = Number(pad?.padding_bottom) || 0;
    const left = Number(pad?.padding_left) || 0;
    return { width: size + left + right, height: size + top + bottom };
};
const pick_img = (primary: any, legacy: any) => {
    if (Array.isArray(primary)) {
        return primary;
    }
    return Array.isArray(legacy) ? legacy : [];
};
const pick_icon = (primary: any, legacy: any, fallback: string) => {
    if (primary != null) {
        return primary;
    }
    return legacy != null ? legacy : fallback;
};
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
            const count = Number(content.day_count);
            const days = Number.isFinite(count) && count >= 1 ? Math.min(7, Math.round(count)) : 7;
            show_days.value = mock.day_list.slice(0, days);
        }
        if (style) {
            ensure_signin_day_chip(style);
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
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
            card_style.value = `${bg}${bg_img}overflow:hidden;${padding_computer(pad)}${radius_computer(corner(style.content_radius, 12))}`;

            const chip_pad = { ...signin_day_chip_padding };
            const done_size = Number(style.done_icon_size) || 14;
            const done_pad = pad_of(style.done_padding, chip_pad);
            const done_box = chip_size(done_size, done_pad);
            day_label_style.value = `color:${ink(style.day_label_color, '#999')};font-size:${style.day_label_size || 10}px;`;
            done_box_style.value = `width:${done_box.width}px;height:${done_box.height}px;background:${kept(style.done_bg_color, '#ff4d4f')};box-sizing:border-box;overflow:hidden;${padding_computer(done_pad)}${radius_computer(corner(style.done_radius, 100))}`;
            done_icon_color.value = ink(style.done_icon_color, 'rgba(255, 255, 255, 1)');
            done_icon_size.value = done_size;
            const pending_size = Number(style.pending_icon_size) || 14;
            const pending_pad = pad_of(style.pending_padding, chip_pad);
            const pending_box = chip_size(pending_size, pending_pad);
            pending_box_style.value = `width:${pending_box.width}px;height:${pending_box.height}px;background:${kept(style.pending_bg_color, 'rgba(245, 185, 66, 1)')};box-sizing:border-box;overflow:hidden;${padding_computer(pending_pad)}${radius_computer(corner(style.pending_radius, 100))}`;
            pending_icon_color.value = ink(style.pending_icon_color, 'rgba(255, 248, 224, 1)');
            pending_icon_size.value = pending_size;
            const source = content || {};
            pending_icon_img.value = pick_img(source.pending_icon_img, null);
            pending_icon.value = pick_icon(source.pending_icon, null, 'star');
            done_icon_img.value = pick_img(source.done_icon_img, null);
            done_icon.value = pick_icon(source.done_icon, null, 'check');
            const button_pad = pad_of(style.button_padding, { ...old_padding, padding_top: 6, padding_right: 14, padding_bottom: 6, padding_left: 14 });
            const button_border = border_computer({
                border_is_show: style.button_border_is_show || '0',
                border_color: kept(style.button_border_color, 'rgba(51, 51, 51, 1)'),
                border_style: style.button_border_style || 'solid',
                border_size: style.button_border_size || { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
            });
            button_style.value = `background:${kept(style.button_bg_color, '#ff4d4f')};color:${ink(style.button_text_color, '#fff')};font-size:${style.button_size || 13}px;box-sizing:border-box;${padding_computer(button_pad)}${radius_computer(corner(style.button_radius, 20))}${button_border}`;
            title_style.value = `color:${ink(style.title_color, '#333')};font-size:${style.title_size || 14}px;font-weight:${style.title_weight || 'bold'};`;
            reward_style.value = `color:${ink(style.reward_color, '#ff5a46')};font-size:${style.reward_size || 14}px;`;
            desc_style.value = `color:${ink(style.desc_color, '#999')};font-size:${style.desc_size || 11}px;`;
            gift_icon_img.value = pick_img(source.gift_icon_img, style.gift_icon_img);
            gift_icon.value = pick_icon(source.gift_icon, style.gift_icon, 'gift');
            gift_icon_color.value = ink(style.gift_icon_color, 'rgba(234, 126, 63, 1)');
            gift_icon_size.value = Number(style.gift_icon_size) || 28;
            const gift_pad = pad_of(style.gift_padding, { ...old_padding, padding: 10, padding_top: 10, padding_right: 10, padding_bottom: 10, padding_left: 10 });
            const gift_box = chip_size(gift_icon_size.value, gift_pad);
            gift_wrap_style.value = `background:${kept(style.gift_bg_color, 'rgba(255,236,220,1)')};width:${gift_box.width}px;height:${gift_box.height}px;box-sizing:border-box;overflow:hidden;${padding_computer(gift_pad)}${radius_computer(corner(style.gift_radius, 100))}`;
            reward_icon_img.value = pick_img(source.reward_icon_img, style.reward_icon_img);
            reward_icon.value = pick_icon(source.reward_icon, style.reward_icon, 'points-terse');
            reward_icon_color.value = ink(style.reward_icon_color, 'rgba(232, 163, 23, 1)');
            reward_icon_size.value = Number(style.reward_icon_size) || 14;
            const ri = reward_icon_size.value;
            reward_icon_box_style.value = `width:${Math.max(16, ri)}px;height:${Math.max(16, ri)}px;`;
            const reward_gap = style.reward_gap == null ? 4 : style.reward_gap === '' ? 0 : Number(style.reward_gap);
            reward_gap_style.value = `margin-left:${Number.isFinite(reward_gap) ? reward_gap : 4}px;`;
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
    flex-shrink: 0;
    overflow: hidden;
}
.reward-line {
    min-width: 0;
    width: 100%;
}
.reward-pair {
    gap: 4px;
}
.reward-title {
    min-width: 0;
    flex: 0 1 auto;
}
.gift-icon-img,
.reward-icon-img,
.pending-icon-img {
    width: 100%;
    height: 100%;
    :deep(.el-image) {
        width: 100%;
        height: 100%;
    }
}
.btn-pill {
    line-height: 1.2;
    text-align: center;
    box-sizing: border-box;
}
.gift-wrap {
    flex-shrink: 0;
    overflow: hidden;
}
.coin-mini {
    flex-shrink: 0;
    line-height: 1;
}
.nowrap {
    white-space: nowrap;
}
</style>
