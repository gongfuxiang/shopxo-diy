<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div
                v-if="show_bar"
                class="paid-member flex-row align-c jc-sb gap-8"
                :class="'theme' + theme"
                :style="card_style"
            >
                <div v-if="theme === '2'" class="accent-bar" :style="accent_bar_style"></div>
                <div class="left flex-row align-c gap-6 oh flex-1">
                    <div
                        v-if="is_show('badge')"
                        class="badge flex-row align-c jc-c flex-shrink"
                        :class="{ 'badge-plain': theme !== '0' }"
                        :style="badge_style"
                    >
                        {{ mock.badge_text }}
                    </div>
                    <div v-if="is_show('text') || is_show('amount')" class="text-line-1 flex-1 oh" :style="text_style">
                        <template v-if="is_show('text')">{{ mock.prefix }}</template>
                        <span v-if="is_show('amount')" class="amount" :style="amount_style"> {{ mock.amount }} </span>
                        <template v-if="is_show('text')">{{ mock.unit }}</template>
                    </div>
                </div>
                <div
                    v-if="is_show('action')"
                    class="action flex-row align-c gap-2 flex-shrink nowrap"
                    :class="{ 'action-pill': theme !== '0' }"
                    :style="action_style"
                >
                    <span>{{ mock.action_text }}</span>
                    <icon v-if="theme === '0'" name="arrow-right" :size="String(action_icon_size)" :color="action_color_css"></icon>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer } from '@/utils';
import { old_padding, ensure_module_outer_padding } from '@/utils/common';
import { paid_member_field_show } from '@/config/const/paid-member';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览 mock，真实数据由后台接口下发 */
const mock = {
    badge_text: 'SVIP',
    prefix: '开通SVIP会员预计省',
    amount: '2.90',
    unit: '元',
    action_text: '立即开通',
};

const theme = ref('0');
const field_show = ref<string[]>([...paid_member_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const badge_style = ref('');
const text_style = ref('');
const amount_style = ref('');
const action_style = ref('');
const action_color_css = ref('rgba(196, 122, 58, 1)');
const action_icon_size = ref(11);
const accent_bar_style = ref('');

const is_show = (key: string) => field_show.value.includes(key);
const show_bar = computed(
    () => is_show('badge') || is_show('text') || is_show('amount') || is_show('action')
);

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            const t = String(content.theme ?? '0');
            theme.value = ['0', '1', '2'].includes(t) ? t : '0';
            if (Array.isArray(content.field_show)) {
                const allow = new Set(paid_member_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...paid_member_field_show] : filtered;
            } else {
                field_show.value = [...paid_member_field_show];
            }
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            const radius = style.content_radius ?? 10;
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : {
                          ...old_padding,
                          padding: 10,
                          padding_top: 10,
                          padding_bottom: 10,
                          padding_left: 10,
                          padding_right: 10,
                      };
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
            const pad_css = padding_computer(pad);
            const extra = theme.value === '2' ? 'border:1px solid rgba(0,0,0,0.06);position:relative;' : '';
            card_style.value = `${bg}${bg_img}border-radius:${radius}px;overflow:hidden;${pad_css}${extra}`;

            const badge_bg = style.badge_bg || 'rgba(43,43,43,1)';
            const badge_c = style.badge_color || 'rgba(232,211,176,1)';
            const badge_s = style.badge_size || 10;
            badge_style.value = `background:${badge_bg};color:${badge_c};font-size:${badge_s}px;--badge-bg:${badge_bg};`;

            text_style.value = `color:${style.text_color || '#333'};font-size:${style.text_size || 12}px;`;
            amount_style.value = `color:${style.amount_color || '#ff5a46'};font-size:${style.amount_size || 13}px;font-weight:${style.amount_weight || 'bold'};`;
            action_color_css.value = style.action_color || 'rgba(196,122,58,1)';
            action_icon_size.value = Number(style.action_icon_size) || 11;
            if (theme.value === '0') {
                action_style.value = `color:${action_color_css.value};font-size:${style.action_size || 12}px;`;
            } else {
                const ar = style.action_radius ?? 14;
                action_style.value = `color:${action_color_css.value};font-size:${style.action_size || 12}px;background:${style.action_bg || '#c47a3a'};border-radius:${ar}px;padding:5px 12px;`;
            }
            accent_bar_style.value = `background:${style.accent_bar_color || 'rgba(196,122,58,1)'};`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.paid-member {
    width: 100%;
    box-sizing: border-box;
    min-height: 36px;
}
.left {
    min-width: 0;
}
.badge {
    position: relative;
    padding: 2px 6px 2px 7px;
    border-radius: 2px 4px 4px 2px;
    line-height: 1.3;
    margin-left: 5px;
    &::before {
        content: '';
        position: absolute;
        left: -5px;
        top: 50%;
        transform: translateY(-50%);
        width: 0;
        height: 0;
        border-top: 5px solid transparent;
        border-bottom: 5px solid transparent;
        border-right: 5px solid var(--badge-bg, #2b2b2b);
    }
    &.badge-plain {
        margin-left: 0;
        border-radius: 4px;
        &::before {
            display: none;
        }
    }
}
.amount {
    margin: 0 2px;
}
.action {
    line-height: 1.2;
}
.action-pill {
    line-height: 1.2;
}
.theme2 {
    padding-left: 16px !important;
}
.accent-bar {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
}
.nowrap {
    white-space: nowrap;
}
</style>
