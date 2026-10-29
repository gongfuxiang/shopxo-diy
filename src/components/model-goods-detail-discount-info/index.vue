<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-coupon" :style="bar_style">
                <div class="row">
                    <div class="items" :class="'theme-' + theme" :style="items_style">
                        <span v-if="theme === '2'" class="comma" :style="text_style">{{ comma_text }}</span>
                        <template v-else-if="theme === '1'">
                            <span v-for="(item, index) in list" :key="index" class="text-item" :style="text_style">{{ item.name }}</span>
                        </template>
                        <template v-else>
                            <span v-for="(item, index) in list" :key="index" class="chip" :style="chip_style">{{ item.name }}</span>
                        </template>
                    </div>
                    <div v-if="show_view" class="view" :style="view_style">
                        <span v-if="view_text">{{ view_text }}</span>
                        <image-empty v-if="view_img" v-model="view_img" fit="contain" class="view-img flex-shrink" :style="view_img_style"></image-empty>
                        <icon v-else-if="view_icon" class="flex-shrink" :name="view_icon" :size="String(arrow_size)" :color="arrow_color"></icon>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer } from '@/utils';
import { old_padding, ensure_module_outer_padding, fill_corner_radius } from '@/utils/common';
import { goods_discount_info_list, normalize_goods_discount_info_content, normalize_goods_discount_info_style } from '@/config/const/goods-detail-discount-info';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

type DiscountItem = { name: string };

const list = ref<DiscountItem[]>(goods_discount_info_list.map((item) => ({ name: item.name })));
const theme = ref('0');
const show_view = ref(true);
const view_text = ref('查看');
const view_icon = ref('arrow-right');
const view_img = ref<any>(null);
const view_img_style = ref('');
const style_container = ref('');
const style_img_container = ref('');
const bar_style = ref('');
const items_style = ref('');
const text_style = ref('');
const chip_style = ref('');
const view_style = ref('');
const arrow_color = ref('rgba(153, 153, 153, 1)');
const arrow_size = ref(10);

const comma_text = computed(() => list.value.map((item) => item.name).filter(Boolean).join('，'));

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            normalize_goods_discount_info_content(content);
            theme.value = ['0', '1', '2'].includes(String(content.theme)) ? String(content.theme) : '0';
            show_view.value = content.view_show !== '0';
            view_text.value = content.view_text == null ? '查看' : String(content.view_text);
            view_icon.value = content.view_icon == null ? 'arrow-right' : String(content.view_icon);
            view_img.value = Array.isArray(content.view_img) && content.view_img.length > 0 ? content.view_img[0] : null;
            const source = Array.isArray(content.data) && content.data.length > 0 ? content.data : goods_discount_info_list;
            list.value = source
                .map((item: any) => ({ name: String(item?.name ?? '') }))
                .filter((item: DiscountItem) => item.name);
        }
        if (style) {
            normalize_goods_discount_info_style(style);
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            const pad = style.content_padding && typeof style.content_padding === 'object' ? style.content_padding : { ...old_padding };
            const color_list = style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const bg = has_bg ? gradient_computer({ color_list, direction: style.content_direction || '90deg' }) : '';
            const bg_img = background_computer({
                background_img: style.content_background_img || [],
                background_img_style: style.content_background_img_style || '2',
            });
            fill_corner_radius(style, 'content_radius', 8);
            bar_style.value = `${bg}${bg_img}${radius_computer(style.content_radius)}overflow:hidden;${padding_computer(pad)}`;

            const size = Number(style.text_size) || 12;
            const color = style.text_color || 'rgba(255, 77, 109, 1)';
            const gap = Number(style.item_gap);
            const gap_px = Number.isFinite(gap) ? gap : 8;
            items_style.value = theme.value === '2' ? '' : `gap:${gap_px}px;`;
            text_style.value = `color:${color};font-size:${size}px;`;
            const item_pad = style.item_padding && typeof style.item_padding === 'object' ? style.item_padding : { ...old_padding };
            chip_style.value = `background:${style.item_bg || '#fff'};color:${color};border:1px solid ${style.item_border || color};font-size:${size}px;${radius_computer(style.item_radius)}${padding_computer(item_pad)}`;
            const view_pad = style.view_padding && typeof style.view_padding === 'object' ? style.view_padding : { ...old_padding };
            const view_bg = style.view_bg ? `background:${style.view_bg};` : '';
            const view_color = style.view_color || 'rgba(153, 153, 153, 1)';
            view_style.value = `color:${view_color};font-size:${size}px;${view_bg}${padding_computer(view_pad)}`;
            arrow_color.value = style.arrow_color || view_color;
            arrow_size.value = Number(style.arrow_size) || 10;
            view_img_style.value = `width:${arrow_size.value}px;height:${arrow_size.value}px;`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-coupon {
    width: 100%;
    box-sizing: border-box;
}
.row {
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    min-width: 0;
}
.items {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
        display: none;
        width: 0;
        height: 0;
    }
}
.items.theme-2 {
    display: block;
    overflow: hidden;
}
.chip,
.text-item {
    flex-shrink: 0;
    white-space: nowrap;
    line-height: 1.4;
    box-sizing: border-box;
}
.comma {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.4;
}
.view {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: 8px;
    line-height: 1.4;
    box-sizing: border-box;
}
.view-img {
    display: block;
}
</style>
