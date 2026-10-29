<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="panel" :style="card_style">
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
import { ensure_tips_card_border, ensure_tips_line } from '@/config/const/goods-detail-tips-border';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const list = ['下单即送积分，确认收货后到账', '会员再享额外折扣，以结算页为准'];
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const text_style = ref('');
const line_color = ref('rgba(240, 240, 240, 1)');
const line_style = ref('dashed');
const line_size = ref(1);
const line_show = ref('1');
const item_space = ref(8);

const row_style = (index: number) => {
    const pad = `padding:${item_space.value}px 0;`;
    if (index <= 0 || line_show.value !== '1') {
        return pad;
    }
    const size = Number(line_size.value);
    const width = Number.isFinite(size) ? size : 1;
    return `${pad}border-top:${width}px ${line_style.value || 'dashed'} ${line_color.value};`;
};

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
        const style = newVal?.style;
        if (!style) {
            return;
        }
        ensure_tips_line(style, '1', 'rgba(240, 240, 240, 1)', 'dashed');
        ensure_tips_card_border(style, '0', 'rgba(240, 240, 240, 1)', 'solid');
        const common_view = ensure_module_outer_padding(style.common_style, 10);
        style_container.value = common_styles_computer(common_view);
        style_img_container.value = common_img_computer(common_view);
        fill_corner_radius(style, 'content_radius', 8);
        const pad =
            style.content_padding && typeof style.content_padding === 'object'
                ? style.content_padding
                : {
                      ...old_padding,
                      padding: 4,
                      padding_top: 4,
                      padding_bottom: 4,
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
        text_style.value = `color:${style.text_color || 'rgba(153, 153, 153, 1)'};font-size:${style.text_size == null ? 12 : style.text_size}px;`;
        line_color.value = style.line_color || 'rgba(240, 240, 240, 1)';
        line_style.value = style.line_style || 'dashed';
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
.panel {
    width: 100%;
    box-sizing: border-box;
}
.item {
    line-height: 1.5;
}
.text {
    display: block;
}
</style>
