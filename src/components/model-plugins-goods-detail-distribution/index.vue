<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="distribution flex-row align-c jc-sb gap-8" :class="'theme-' + theme" :style="card_style">
                <div v-if="theme === '2'" class="accent-bar" :style="accent_bar_style"></div>
                <div class="left flex-row align-c gap-8 flex-1 oh">
                    <img v-if="is_show('icon')" class="level flex-shrink" :src="level_sample" alt="" :style="icon_style" />
                    <div class="copy flex-1 oh">
                        <span :style="text_style">{{ mock.text }}</span>
                        <span class="amount" :style="amount_style">{{ mock.amount }}</span>
                    </div>
                </div>
                <div v-if="is_show('action')" class="action flex-shrink nowrap" :style="action_style">{{ mock.action_text }}</div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer, border_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { distribution_action_pad, distribution_action_radius, distribution_field_show, distribution_theme0_border, ensure_distribution_action_border, normalize_distribution_content } from '@/config/const/plugins-goods-detail-distribution';
import { commonStore } from '@/store';

const common_store = commonStore();

/** 等级示例图，文件在后端 public/static/diy/images */
const level_sample = computed(() => {
    const host = String(common_store.common?.config?.attachment_host || '').replace(/\/$/, '');
    const base = host || (import.meta.env.VITE_APP_BASE_API == '/dev-admin' ? 'http://shopxo.com' : '');
    return `${base}/static/diy/images/components/model-plugins-goods-detail-distribution/distribution-level.png`;
});

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览。等级图、文案、金额、按钮文案由后台按当前用户下发 */
const mock = {
    text: '预计可获得佣金',
    amount: '¥ 4819.29',
    action_text: '立即推广',
};

const theme = ref('0');
const field_show = ref<string[]>([...distribution_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const icon_style = ref('');
const text_style = ref('');
const amount_style = ref('');
const action_style = ref('');
const accent_bar_style = ref('');

const is_show = (key: string) => field_show.value.includes(key);

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            normalize_distribution_content(content);
            theme.value = String(content.theme ?? '0');
            if (Array.isArray(content.field_show)) {
                const allow = new Set(distribution_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((key: string) => allow.has(key));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...distribution_field_show] : filtered;
            } else {
                field_show.value = [...distribution_field_show];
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
                          padding_left: 12,
                          padding_right: 12,
                      };
            const color_list = style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((item: color_list) => !!item?.color);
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
            if (theme.value === '0' && style.card_border === 'rgba(255, 196, 196, 1)') {
                style.card_border = distribution_theme0_border;
            }
            if (style.card_border_ready !== true) {
                if (style.card_border == null || (theme.value !== '0' && style.card_border === 'rgba(0, 0, 0, 0.06)')) {
                    style.card_border = theme.value === '0' ? distribution_theme0_border : '';
                }
                style.card_border_ready = true;
            } else if (style.card_border == null) {
                style.card_border = '';
            }
            const border = style.card_border ? `border:1px solid ${style.card_border};box-sizing:border-box;` : '';
            const extra = theme.value === '2' ? 'position:relative;' : '';
            card_style.value = `${bg}${bg_img}${radius_computer(style.content_radius)}overflow:hidden;${padding_computer(pad)}${border}${extra}`;

            const icon_size = Number(style.icon_size) || 28;
            icon_style.value = `width:${icon_size}px;height:${icon_size}px;`;
            text_style.value = `color:${style.text_color || 'rgba(166, 58, 58, 1)'};font-size:${style.text_size || 13}px;`;
            amount_style.value = `color:${style.amount_color || 'rgba(230, 48, 48, 1)'};font-size:${style.amount_size || 15}px;font-weight:bold;`;
            if (style.action_radius == null || typeof style.action_radius !== 'object') {
                const radius = Number(style.action_radius);
                style.action_radius = distribution_action_radius(Number.isFinite(radius) ? radius : 20);
            }
            const action_pad = style.action_padding && typeof style.action_padding === 'object' ? style.action_padding : distribution_action_pad();
            const action_bg = style.action_bg ? `background:${style.action_bg};` : '';
            const action_color = style.action_color || '#fff';
            ensure_distribution_action_border(style, action_color);
            const action_border = border_computer({
                border_is_show: style.action_border_is_show,
                border_color: style.action_border_color,
                border_style: style.action_border_style,
                border_size: style.action_border_size,
            });
            action_style.value = `color:${action_color};font-size:${style.action_size || 13}px;box-sizing:border-box;${radius_computer(style.action_radius)}${padding_computer(action_pad)}${action_bg}${action_border}`;
            accent_bar_style.value = `background:${style.accent_bar_color || 'rgba(242, 72, 84, 1)'};`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.distribution {
    width: 100%;
    box-sizing: border-box;
    min-height: 44px;
}
.left,
.copy {
    min-width: 0;
}
.copy {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.4;
}
.amount {
    margin-left: 4px;
}
.level {
    display: block;
    object-fit: contain;
}
.action {
    line-height: 1.2;
}
.theme-2 {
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
