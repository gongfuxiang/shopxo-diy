<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="box" :style="card_style">
                <div v-if="show_title" class="title" :style="title_row_style">{{ title }}</div>
                <div v-for="(item, index) in list" :key="index" class="item" :style="row_style(index)">
                    <span class="text" :style="text_style">{{ item }}</span>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer, border_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { bottom_tips_field_show } from '@/config/const/plugins-goods-detail-intellectstools-bottom';
import { ensure_tips_card_border, ensure_tips_line } from '@/config/const/goods-detail-tips-border';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const title = '购买须知';
const list = ['支持 7 天无理由退换', '偏远地区运费另计'];
const field_show = ref<string[]>([...bottom_tips_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const text_style = ref('');
const title_style = ref('');
const line_color = ref('rgba(200, 228, 251, 1)');
const line_style_name = ref('solid');
const line_size = ref(1);
const line_show = ref('1');
const item_space = ref(8);

const line_rule = () => {
    if (line_show.value !== '1') {
        return '';
    }
    const size = Number(line_size.value);
    const width = Number.isFinite(size) ? size : 1;
    return `${width}px ${line_style_name.value || 'solid'} ${line_color.value}`;
};

const is_show = (key: string) => field_show.value.includes(key);
const show_title = computed(() => is_show('title') && !!title);
const show_text = computed(() => is_show('text'));

const row_style = (index: number) => {
    if (!show_text.value) {
        return 'display:none;';
    }
    const pad = `padding:${item_space.value}px 0;`;
    const is_last = index >= list.length - 1;
    const rule = line_rule();
    if (is_last || !rule) {
        return pad;
    }
    return `${pad}border-bottom:${rule};`;
};

const title_row_style = computed(() => {
    const rule = show_text.value ? line_rule() : '';
    const line = rule ? `border-bottom:${rule};margin-bottom:0;` : '';
    return `${title_style.value}${line}padding-bottom:${item_space.value}px;`;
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
            if (!Array.isArray(content.field_show)) {
                content.field_show = [...bottom_tips_field_show];
            }
            const allow = new Set(bottom_tips_field_show.map(String));
            const raw = content.field_show.map(String);
            const filtered = raw.filter((k: string) => allow.has(k));
            field_show.value = raw.length > 0 && filtered.length === 0 ? [...bottom_tips_field_show] : filtered;
        }
        if (!style) {
            return;
        }
        ensure_tips_line(style, '1', 'rgba(200, 228, 251, 1)', 'solid');
        ensure_tips_card_border(style, '1', 'rgba(201, 233, 255, 1)', 'solid');
        const common_view = ensure_module_outer_padding(style.common_style, 10);
        style_container.value = common_styles_computer(common_view);
        style_img_container.value = common_img_computer(common_view);
        fill_corner_radius(style, 'content_radius', 8);
        const pad =
            style.content_padding && typeof style.content_padding === 'object'
                ? style.content_padding
                : {
                      ...old_padding,
                      padding: 12,
                      padding_top: 12,
                      padding_bottom: 8,
                      padding_left: 12,
                      padding_right: 12,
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
        text_style.value = `color:${style.text_color || 'rgba(43, 110, 143, 1)'};font-size:${style.text_size == null ? 12 : style.text_size}px;`;
        title_style.value = `color:${style.title_color || 'rgba(43, 110, 143, 1)'};font-size:${style.title_size == null ? 14 : style.title_size}px;font-weight:${style.title_bold === '0' ? '400' : '700'};`;
        line_color.value = style.line_color || 'rgba(200, 228, 251, 1)';
        line_style_name.value = style.line_style || 'solid';
        line_show.value = style.line_is_show == null ? '1' : String(style.line_is_show);
        const width = Number(style.line_size);
        line_size.value = Number.isFinite(width) ? width : 1;
        const space = Number(style.item_space);
        item_space.value = Number.isFinite(space) ? space : 8;
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.box {
    width: 100%;
    box-sizing: border-box;
}
.title {
    line-height: 1.4;
}
.item {
    line-height: 1.5;
}
.text {
    display: block;
}
</style>
