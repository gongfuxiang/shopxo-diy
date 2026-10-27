<template>
    <div v-if="nav_list.length > 0" :style="style_container">
        <div :style="style_img_container">
            <div class="line-nav re" :style="card_style">
                <div v-if="card_bg_img_style" class="line-nav-bg-img" :style="card_bg_img_style"></div>
                <div class="line-nav-inner flex-col" :style="rows_gap_style">
                    <template v-for="(row, r_index) in row_list" :key="r_index">
                        <div v-if="r_index > 0 && show_divider_h" class="divider-h-wrap" :style="divider_h_wrap_style">
                            <div class="divider-h" :style="divider_h_style"></div>
                        </div>
                        <div class="line-nav-row flex-row">
                            <template v-for="(item, index) in row" :key="item.id || `${r_index}-${index}`">
                                <div v-if="index > 0 && show_divider_v" class="divider-v-wrap flex-shrink" :style="divider_v_wrap_style">
                                    <div class="divider-v" :style="divider_v_style"></div>
                                </div>
                                <div class="nav-item flex-1 flex-row align-c jc-c" :class="{ 'is-top': layout === 'top' }" :style="item_box_style">
                                    <div
                                        v-if="item.img?.length > 0 || item.icon"
                                        class="nav-icon flex-shrink flex-row align-c jc-c"
                                        :style="icon_box_style"
                                    >
                                        <image-empty
                                            v-if="item.img?.length > 0"
                                            v-model="item.img[0]"
                                            :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                                        ></image-empty>
                                        <icon v-else :name="item.icon" :size="String(icon_size)" :color="icon_color"></icon>
                                    </div>
                                    <div v-if="item.title" class="text-line-1" :style="item_style">{{ item.title }}</div>
                                </div>
                            </template>
                        </div>
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer } from '@/utils';
import { fill_corner_radius, old_margin, old_padding } from '@/utils/common';
import { ensure_line_nav_background, ensure_line_nav_links } from '@/config/const/line-nav';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const nav_list = ref<any[]>([]);
const layout = ref('left');
const column = ref(2);
const divider_v_show = ref(true);
const divider_h_show = ref(true);
const icon_size = ref(18);
const icon_color = ref('rgba(51, 51, 51, 1)');
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const card_bg_img_style = ref('');
const item_style = ref('');
const item_box_style = ref('');
const icon_box_style = ref('');
const divider_v_style = ref('');
const divider_v_wrap_style = ref('');
const divider_v_width = ref(1);
const divider_h_style = ref('');
const divider_h_wrap_style = ref('');
const divider_h_height = ref(1);
const rows_gap_style = ref('');

const show_divider_v = computed(() => divider_v_show.value && divider_v_width.value > 0);
const show_divider_h = computed(() => divider_h_show.value && divider_h_height.value > 0);

/** 按每行数量拆成多行，超出自动换行 */
const row_list = computed(() => {
    const list = nav_list.value || [];
    const col = Math.max(Number(column.value) || 2, 1);
    const rows: any[][] = [];
    for (let i = 0; i < list.length; i += col) {
        rows.push(list.slice(i, i + col));
    }
    return rows;
});

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            const list = Array.isArray(content.nav_list) ? content.nav_list : [];
            list.forEach((item: any) => {
                if (!Array.isArray(item.img)) {
                    item.img = [];
                }
                if (item.icon == null && item.img.length === 0) {
                    item.icon = 'setup';
                }
            });
            ensure_line_nav_links(list);
            nav_list.value = list;
            layout.value = content.layout === 'top' ? 'top' : 'left';
            column.value = Number(content.column) || 2;
            // 兼容旧字段 divider_show
            const v_show = content.divider_v_show ?? content.divider_show ?? '1';
            const h_show = content.divider_h_show ?? '1';
            divider_v_show.value = String(v_show) === '1';
            divider_h_show.value = String(h_show) === '1';
        }
        if (style) {
            style_container.value = common_styles_computer(style.common_style);
            style_img_container.value = common_img_computer(style.common_style);
            fill_corner_radius(style, 'content_radius', 12);
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : { padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 12, padding_right: 12 };
            const color_list = style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const bg = has_bg
                ? gradient_computer({
                      color_list,
                      direction: style.content_direction || '90deg',
                  })
                : '';
            ensure_line_nav_background(style);
            const bg_img = background_computer({
                background_img: style.content_background_img || [],
                background_img_style: style.content_background_img_style || '4',
            });
            card_style.value = `${bg}${radius_computer(style.content_radius)}overflow:hidden;${padding_computer(pad)}`;
            card_bg_img_style.value = bg_img ? `${bg_img}border-radius:inherit;` : '';
            item_style.value = `color:${style.item_color || '#333'};font-size:${style.item_size || 13}px;font-weight:${style.item_weight || '400'};`;
            icon_size.value = style.icon_size ?? 18;
            icon_color.value = style.icon_color || 'rgba(51, 51, 51, 1)';
            icon_box_style.value = `width:${icon_size.value}px;height:${icon_size.value}px;`;
            const gap = style.icon_text_gap ?? style.item_gap ?? 8;
            const item_pad =
                style.item_padding && typeof style.item_padding === 'object'
                    ? style.item_padding
                    : { ...old_padding, padding_left: 8, padding_right: 8 };
            item_box_style.value = `gap:${gap}px;${padding_computer(item_pad)}`;

            // 竖线：兼容旧 divider_color / divider_width / divider_margin
            const v_color = style.divider_v_color || style.divider_color || 'rgba(238, 238, 238, 1)';
            const v_w_raw = style.divider_v_width ?? style.divider_width;
            const v_w = v_w_raw == null || v_w_raw === '' ? 1 : Number(v_w_raw);
            divider_v_width.value = Number.isFinite(v_w) ? v_w : 1;
            const v_margin =
                style.divider_v_margin && typeof style.divider_v_margin === 'object'
                    ? style.divider_v_margin
                    : style.divider_margin && typeof style.divider_margin === 'object'
                      ? style.divider_margin
                      : { ...old_margin, margin_top: 4, margin_bottom: 4 };
            divider_v_wrap_style.value = `padding-top:${Number(v_margin.margin_top) || 0}px;padding-bottom:${Number(v_margin.margin_bottom) || 0}px;`;
            divider_v_style.value = `width:${divider_v_width.value}px;flex:1;min-height:1px;background:${v_color};`;

            // 横线
            const h_color = style.divider_h_color || style.divider_color || 'rgba(238, 238, 238, 1)';
            const h_h_raw = style.divider_h_height;
            const h_h = h_h_raw == null || h_h_raw === '' ? 1 : Number(h_h_raw);
            divider_h_height.value = Number.isFinite(h_h) ? h_h : 1;
            const h_margin =
                style.divider_h_margin && typeof style.divider_h_margin === 'object'
                    ? style.divider_h_margin
                    : { ...old_margin, margin_left: 12, margin_right: 12 };
            divider_h_wrap_style.value = `padding-left:${Number(h_margin.margin_left) || 0}px;padding-right:${Number(h_margin.margin_right) || 0}px;padding-top:${Number(h_margin.margin_top) || 0}px;padding-bottom:${Number(h_margin.margin_bottom) || 0}px;`;
            divider_h_style.value = `height:${divider_h_height.value}px;flex:1;min-width:1px;background:${h_color};`;

            // 有行间横线时不再用 gap，避免和横线边距叠双重间距
            if (divider_h_show.value && divider_h_height.value > 0) {
                rows_gap_style.value = 'gap:0;';
            } else {
                const row_gap = ((Number(item_pad.padding_top) || 0) + (Number(item_pad.padding_bottom) || 0)) / 2;
                rows_gap_style.value = `gap:${row_gap}px;`;
            }
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.line-nav {
    width: 100%;
    position: relative;
}
.line-nav-bg-img {
    pointer-events: none;
    position: absolute;
    inset: 0;
    z-index: 0;
}
.line-nav-inner {
    width: 100%;
    min-height: 36px;
    position: relative;
    z-index: 1;
}
.line-nav-row {
    width: 100%;
    min-width: 0;
    min-height: 36px;
    align-items: stretch;
}
.nav-item {
    min-width: 0;
    box-sizing: border-box;
}
.nav-item.is-top {
    flex-direction: column;
}
.nav-icon {
    flex-shrink: 0;
}
.divider-v-wrap {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
}
.divider-h-wrap {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    box-sizing: border-box;
}
.divider-v,
.divider-h {
    box-sizing: border-box;
    border-radius: 999px;
}
</style>
