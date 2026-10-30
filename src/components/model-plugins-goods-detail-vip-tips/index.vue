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
                        v-if="is_show('badge') && show_badge"
                        class="badge flex-row align-c jc-c flex-shrink"
                        :class="{ 'badge-plain': badge_shape !== 'badge' || !badge_has_bg, 'badge-nobg': !badge_has_bg }"
                        :style="badge_style"
                    >
                        <image-empty
                            v-if="badge_is_img"
                            v-model="badge_img"
                            fit="contain"
                            class="badge-media flex-shrink"
                            :style="badge_img_style"
                        ></image-empty>
                        <icon
                            v-else-if="badge_type === 'icon' && badge_icon"
                            :name="badge_icon"
                            :size="String(badge_icon_size)"
                            :color="badge_color_css"
                        ></icon>
                        <template v-else>{{ badge_text }}</template>
                    </div>
                    <div v-if="is_show('text') || is_show('amount')" class="text-line-1 flex-1 oh" :style="text_style">
                        <template v-if="is_show('text')">{{ mock.prefix }}</template>
                        <span v-if="is_show('amount') && mock.amount"> {{ mock.amount }} </span>
                        <template v-if="is_show('text') && mock.unit">{{ mock.unit }}</template>
                    </div>
                </div>
                <div
                    v-if="is_show('action')"
                    class="action flex-row align-c gap-2 flex-shrink nowrap"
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
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer, border_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { ensure_paid_member_action_border, paid_member_action_pad, paid_member_action_radius, paid_member_badge_padding, paid_member_badge_radius, paid_member_field_show, paid_member_theme0_border, normalize_paid_member_content } from '@/config/const/plugins-goods-detail-vip-tips';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览演示文案，真实会员数据由手机端按当前用户读取 */
const mock = {
    prefix: '开通超级会员享受更多优惠',
    amount: '',
    unit: '',
    action_text: '立即开通',
};

const theme = ref('0');
const badge_type = ref('text');
const badge_text = ref('SVIP');
const badge_icon = ref('');
const badge_img = ref<any>(null);
const badge_is_img = computed(() => badge_type.value === 'icon' && !!badge_img.value);
const badge_has_bg = ref(true);
const badge_shape = ref('badge');
const show_badge = computed(() => {
    if (badge_is_img.value) {
        return true;
    }
    if (badge_type.value === 'icon') {
        return !!badge_icon.value;
    }
    return badge_text.value !== '';
});
const field_show = ref<string[]>([...paid_member_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const badge_style = ref('');
const badge_img_style = ref('');
const badge_color_css = ref('rgba(232, 211, 176, 1)');
const badge_icon_size = ref(14);
const text_style = ref('');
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
            normalize_paid_member_content(content);
            const t = String(content.theme ?? '0');
            theme.value = ['0', '1', '2'].includes(t) ? t : '0';
            badge_type.value = String(content.badge_type) === 'icon' ? 'icon' : 'text';
            badge_text.value = content.badge_text == null ? 'SVIP' : String(content.badge_text);
            badge_icon.value = content.badge_icon == null ? '' : String(content.badge_icon);
            badge_img.value = Array.isArray(content.badge_img) && content.badge_img.length > 0 ? content.badge_img[0] : null;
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
            fill_corner_radius(style, 'content_radius', 10);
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
            if (theme.value === '0' && style.card_border === 'rgba(230, 196, 120, 1)') {
                style.card_border = paid_member_theme0_border;
            }
            if (style.card_border_ready !== true) {
                if (style.card_border == null) {
                    style.card_border = theme.value === '0' ? paid_member_theme0_border : theme.value === '2' ? 'rgba(0, 0, 0, 0.06)' : '';
                }
                style.card_border_ready = true;
            } else if (style.card_border == null) {
                style.card_border = '';
            }
            const border = style.card_border ? `border:1px solid ${style.card_border};box-sizing:border-box;` : '';
            const extra = theme.value === '2' ? 'position:relative;' : '';
            card_style.value = `${bg}${bg_img}${radius_computer(style.content_radius)}overflow:hidden;${pad_css}${border}${extra}`;

            if (style.action_unified !== '1') {
                if (theme.value === '0') {
                    style.action_bg = '';
                    style.action_radius = paid_member_action_radius(0);
                    style.action_padding = paid_member_action_pad('0');
                } else if (!style.action_padding || typeof style.action_padding !== 'object') {
                    style.action_padding = paid_member_action_pad(theme.value);
                }
                style.action_unified = '1';
            }
            if (style.badge_shape !== 'badge' && style.badge_shape !== 'plain') {
                style.badge_shape = theme.value === '0' ? 'badge' : 'plain';
            }
            badge_shape.value = style.badge_shape === 'plain' ? 'plain' : 'badge';
            const badge_bg = typeof style.badge_bg === 'string' ? style.badge_bg : '';
            const badge_c = style.badge_color || 'rgba(232,211,176,1)';
            const badge_s = style.badge_size || 10;
            badge_color_css.value = badge_c;
            badge_icon_size.value = Number(style.badge_icon_size) || 14;
            badge_img_style.value = `width:${badge_icon_size.value}px;height:${badge_icon_size.value}px;`;
            badge_has_bg.value = badge_bg !== '';
            const badge_bg_css = badge_has_bg.value ? `background:${badge_bg};--badge-bg:${badge_bg};` : '';
            const badge_pad = style.badge_padding && typeof style.badge_padding === 'object' ? style.badge_padding : paid_member_badge_padding();
            const badge_rad = style.badge_radius && typeof style.badge_radius === 'object' ? style.badge_radius : paid_member_badge_radius();
            const badge_box = `${padding_computer(badge_pad)}${radius_computer(badge_rad)}`;
            badge_style.value = badge_type.value === 'icon' ? `${badge_bg_css}${badge_box}` : `color:${badge_c};font-size:${badge_s}px;${badge_bg_css}${badge_box}`;

            text_style.value = `color:${style.text_color || '#333'};font-size:${style.text_size || 12}px;`;
            action_color_css.value = style.action_color || 'rgba(196,122,58,1)';
            action_icon_size.value = Number(style.action_icon_size) || 11;
            const action_bg = typeof style.action_bg === 'string' ? style.action_bg : '';
            if (style.action_radius == null || typeof style.action_radius !== 'object') {
                const n = Number(style.action_radius);
                style.action_radius = paid_member_action_radius(Number.isFinite(n) ? n : 0);
            }
            const action_pad =
                style.action_padding && typeof style.action_padding === 'object' ? style.action_padding : paid_member_action_pad(theme.value);
            ensure_paid_member_action_border(style, action_color_css.value);
            const action_border = border_computer({
                border_is_show: style.action_border_is_show,
                border_color: style.action_border_color,
                border_style: style.action_border_style,
                border_size: style.action_border_size,
            });
            action_style.value = `color:${action_color_css.value};font-size:${style.action_size || 12}px;box-sizing:border-box;${radius_computer(style.action_radius)}${padding_computer(action_pad)}${action_bg ? `background:${action_bg};` : ''}${action_border}`;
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
        &::before {
            display: none;
        }
    }
    &.badge-nobg {
        margin-left: 0;
        &::before {
            display: none;
        }
    }
}
.badge-media {
    display: block;
}
.action {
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
