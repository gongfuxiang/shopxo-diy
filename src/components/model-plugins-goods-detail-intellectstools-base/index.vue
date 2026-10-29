<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="notice" :class="{ 'is-inline': !show_title }" :style="card_style">
                <image-empty v-if="is_show('icon') && icon_img" :model-value="icon_img" fit="contain" class="mark flex-shrink" :style="img_style"></image-empty>
                <icon v-else-if="is_show('icon') && icon_name" class="mark flex-shrink" :name="icon_name" :size="String(icon_size)" :color="icon_color"></icon>
                <div class="body">
                    <div v-if="show_title" class="title" :style="title_row_style">{{ title }}</div>
                    <div v-if="is_show('text')" class="msg" :style="text_style">{{ msg }}</div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer, border_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { base_tips_field_show } from '@/config/const/plugins-goods-detail-intellectstools-base';
import { ensure_tips_card_border, ensure_tips_line } from '@/config/const/goods-detail-tips-border';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const title = '温馨提示';
const msg = '请仔细阅读商品说明，下单后预计 48 小时内发货。';
const field_show = ref<string[]>([...base_tips_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const text_style = ref('');
const title_style = ref('');
const icon_color = ref('rgba(221, 81, 76, 1)');
const icon_size = ref(16);
const icon_name = ref('notice');
const icon_img = ref('');
const img_style = ref('');
const line_color = ref('rgba(255, 226, 224, 1)');
const line_style = ref('solid');
const line_size = ref(1);
const line_show = ref('0');

const is_show = (key: string) => field_show.value.includes(key);
const show_title = computed(() => is_show('title') && !!title);
const title_row_style = computed(() => {
    if (line_show.value !== '1' || !show_title.value || !is_show('text')) {
        return title_style.value;
    }
    const size = Number(line_size.value);
    const width = Number.isFinite(size) ? size : 1;
    return `${title_style.value}border-bottom:${width}px ${line_style.value || 'solid'} ${line_color.value};padding-bottom:${width}px;margin-bottom:${width}px;`;
});

const card_border = (style: Record<string, any>) =>
    border_computer({
        border_is_show: style.card_border_is_show,
        border_color: style.card_border_color,
        border_style: style.card_border_style,
        border_size: style.card_border_size,
    });

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            if (content.icon == null) {
                content.icon = 'notice';
            }
            if (!Array.isArray(content.icon_img)) {
                content.icon_img = [];
            }
            if (!Array.isArray(content.field_show)) {
                content.field_show = [...base_tips_field_show];
            }
            const allow = new Set(base_tips_field_show.map(String));
            const raw = content.field_show.map(String);
            const filtered = raw.filter((k: string) => allow.has(k));
            field_show.value = raw.length > 0 && filtered.length === 0 ? [...base_tips_field_show] : filtered;
        }
        if (!style) {
            return;
        }
        ensure_tips_line(style, '0', 'rgba(255, 226, 224, 1)', 'solid');
        ensure_tips_card_border(style, '0', 'rgba(255, 226, 224, 1)', 'solid');
        const common_view = ensure_module_outer_padding(style.common_style, 10);
        style_container.value = common_styles_computer(common_view);
        style_img_container.value = common_img_computer(common_view);
        fill_corner_radius(style, 'content_radius', 8);
        const pad =
            style.content_padding && typeof style.content_padding === 'object'
                ? style.content_padding
                : {
                      ...old_padding,
                      padding: 8,
                      padding_top: 8,
                      padding_bottom: 8,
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
        card_style.value = `${bg}${bg_img}${radius_computer(style.content_radius)}overflow:hidden;${card_border(style)}${padding_computer(pad)}`;
        text_style.value = `color:${style.text_color || 'rgba(221, 81, 76, 1)'};font-size:${style.text_size == null ? 12 : style.text_size}px;`;
        title_style.value = `color:${style.title_color || 'rgba(221, 81, 76, 1)'};font-size:${style.title_size == null ? 13 : style.title_size}px;font-weight:${style.title_bold === '0' ? '400' : '700'};`;
        icon_color.value = style.icon_color || 'rgba(221, 81, 76, 1)';
        icon_size.value = style.icon_size == null ? 16 : Number(style.icon_size);
        icon_name.value = content?.icon == null ? 'notice' : String(content.icon || '');
        icon_img.value = Array.isArray(content?.icon_img) && content.icon_img[0]?.url ? content.icon_img[0].url : '';
        img_style.value = `width:${icon_size.value}px;height:${icon_size.value}px;`;
        line_color.value = style.line_color || 'rgba(255, 226, 224, 1)';
        line_style.value = style.line_style || 'solid';
        line_show.value = style.line_is_show == null ? '0' : String(style.line_is_show);
        const width = Number(style.line_size);
        line_size.value = Number.isFinite(width) ? width : 1;
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.notice {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 6px;
    min-height: 36px;
}
.notice.is-inline {
    align-items: center;
}
.body {
    flex: 1;
    min-width: 0;
}
.title {
    line-height: 1.4;
    margin-bottom: 2px;
}
.msg {
    line-height: 1.5;
    white-space: pre-wrap;
}
.mark {
    margin-top: 1px;
}
</style>
