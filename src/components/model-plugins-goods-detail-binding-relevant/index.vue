<template>
    <div ref="root_el" :style="style_container">
        <div :style="style_img_container">
            <div class="relevant flex-col" :style="wrap_style">
                <div v-if="show_header" class="header" :style="header_box_style">
                    <div class="header-inner flex-row align-c gap-6">
                        <template v-if="show_title_bar">
                            <span v-if="title_bar_type === 'line'" class="title-bar flex-shrink" :style="title_bar_style"></span>
                            <template v-else>
                                <image-empty
                                    v-if="title_bar_img"
                                    v-model="title_bar_img"
                                    fit="contain"
                                    class="title-bar-img flex-shrink"
                                    :style="title_bar_img_style"
                                ></image-empty>
                                <icon
                                    v-else-if="title_bar_icon"
                                    :name="title_bar_icon"
                                    :size="String(title_bar_size)"
                                    :color="title_bar_icon_color"
                                    class="flex-shrink"
                                ></icon>
                            </template>
                        </template>
                        <span v-if="title_show === '1' && title_text" class="fw-b flex-shrink" :style="title_style">{{ title_text }}</span>
                    </div>
                </div>
                <div class="card" :style="card_style">
                    <div class="goods-scroll">
                        <div class="goods-row flex-row" :style="list_gap_style">
                            <div v-for="(url, index) in sample_goods" :key="index" class="goods-item flex-col" :style="goods_item_style">
                                <image-empty :model-value="url" fit="cover" class="goods-img" :style="goods_img_style"></image-empty>
                                <span v-if="is_show('goods_title')" class="goods-name text-line-1" :style="goods_title_style">关联商品名称</span>
                                <span class="goods-price" :style="goods_price_style">¥99.00</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding, content_padding_10, migrate_content_padding_to_10 } from '@/utils/common';
import { start_goods_auto_scroll } from '@/utils/goods-auto-scroll';
import { goods_binding_relevant_field_show } from '@/config/const/plugins-goods-detail-binding-relevant';
import { goods_sample_photos } from '@/utils/goods-sample';
import { commonStore } from '@/store';

const props = defineProps({ value: { type: Object, default: () => ({}) } });
const common_store = commonStore();
const sample_goods = computed(() => {
    const list = goods_sample_photos(common_store.common.config.attachment_host || '');
    // 示列多几张，方便预览自动滚动
    return list.length ? [...list, ...list].slice(0, 6) : [];
});

const root_el = ref<HTMLElement | null>(null);
const field_show = ref<string[]>([...goods_binding_relevant_field_show]);
const title_text = ref('组合关联');
const title_show = ref('1');
const header_align = ref('left');
const title_bar_show = ref('1');
const title_bar_type = ref('line');
const title_bar_img = ref<any>(null);
const title_bar_icon = ref('');
const title_bar_size = ref(14);
const title_bar_icon_color = ref('rgba(255, 77, 99, 1)');
const title_bar_img_style = ref('');
const is_roll = ref('0');
const interval_time = ref(3);
const scroll_duration = ref(400);
const goods_gap = ref(10);
const style_container = ref('');
const style_img_container = ref('');
const wrap_style = ref('');
const header_box_style = ref('');
const title_bar_style = ref('');
const title_style = ref('');
const card_style = ref('');
const list_gap_style = ref('');
const goods_img_style = ref('');
const goods_item_style = ref('');
const goods_title_style = ref('');
const goods_price_style = ref('');

const is_show = (key: string) => field_show.value.includes(key);
const show_title_bar = computed(() => title_bar_show.value === '1');
const show_header = computed(() => show_title_bar.value || title_show.value === '1');
const align_justify = (align: string) => (align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start');

let stop_auto: (() => void) | null = null;
const restart_auto_scroll = () => {
    stop_auto?.();
    stop_auto = null;
    nextTick(() => {
        stop_auto = start_goods_auto_scroll(root_el.value, '.goods-scroll', {
            enabled: is_roll.value === '1',
            interval_s: interval_time.value,
            duration_ms: scroll_duration.value,
            gap: goods_gap.value,
            fallback_step: 90,
        });
    });
};

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            // 预览只读，不 normalize 写回，避免 deep watch 递归
            title_text.value = content.title_text == null || content.title_text === '' ? '组合关联' : String(content.title_text);
            title_show.value = String(content.title_show ?? '1') === '0' ? '0' : '1';
            header_align.value = ['left', 'center', 'right'].includes(String(content.header_align)) ? String(content.header_align) : 'left';
            title_bar_show.value = String(content.title_bar_show ?? '1') === '0' ? '0' : '1';
            title_bar_type.value = content.title_bar_type === 'img-icon' ? 'img-icon' : 'line';
            title_bar_icon.value = String(content.title_bar_icon || '');
            title_bar_img.value = Array.isArray(content.title_bar_img) && content.title_bar_img.length > 0 ? content.title_bar_img[0] : null;
            is_roll.value = String(content.is_roll ?? '0') === '1' ? '1' : '0';
            const it = Number(content.interval_time);
            interval_time.value = Number.isFinite(it) && it > 0 ? it : 3;
            const sd = Number(content.scroll_duration);
            scroll_duration.value = Number.isFinite(sd) && sd > 0 ? sd : 400;
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_binding_relevant_field_show.map(String));
                const raw = content.field_show.map(String).filter((k: string) => k !== 'goods' && k !== 'title');
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = filtered.length ? filtered : [...goods_binding_relevant_field_show];
            } else {
                field_show.value = [...goods_binding_relevant_field_show];
            }
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            fill_corner_radius(style, 'content_radius', 8);
            const gap_val = Number.isFinite(Number(style.header_gap)) ? Number(style.header_gap) : 8;
            wrap_style.value = `gap:${show_header.value ? gap_val : 0}px;`;
            if (
                style.header_padding_ready !== true &&
                style.header_padding &&
                typeof style.header_padding === 'object' &&
                Number(style.header_padding.padding_top) === 14 &&
                Number(style.header_padding.padding_bottom) === 10
            ) {
                style.header_padding.padding = 0;
                style.header_padding.padding_top = 0;
                style.header_padding.padding_bottom = 0;
                style.header_padding.padding_left = 0;
                style.header_padding.padding_right = 0;
                style.header_padding_ready = true;
            } else if (style.header_padding_ready !== true) {
                style.header_padding_ready = true;
            }
            const header_pad =
                style.header_padding && typeof style.header_padding === 'object'
                    ? style.header_padding
                    : { ...old_padding, padding: 0, padding_top: 0, padding_bottom: 0, padding_left: 0, padding_right: 0 };
            const header_bg_css = style.header_bg ? `background:${style.header_bg};` : '';
            header_box_style.value = `${header_bg_css}${padding_computer(header_pad)}box-sizing:border-box;display:flex;justify-content:${align_justify(header_align.value)};`;
            const title_size = Number(style.title_size) || 15;
            const bar_size = Number(style.title_bar_size) || 14;
            title_bar_size.value = bar_size;
            title_bar_icon_color.value = style.title_bar_icon_color || style.title_bar_color || 'rgba(255,77,99,1)';
            const bar_c1 = style.title_bar_color || 'rgba(255,77,99,1)';
            const bar_c2 = style.title_bar_color_end || '';
            const bar_bg = bar_c2 ? `linear-gradient(180deg, ${bar_c1}, ${bar_c2})` : bar_c1;
            title_bar_style.value = `background:${bar_bg};height:${Math.max(bar_size, Math.round(title_size * 0.95))}px;`;
            title_bar_img_style.value = `height:${bar_size}px;width:auto;max-width:100%;`;
            title_style.value = `color:${style.title_color || '#333'};font-size:${title_size}px;font-weight:${style.title_weight || 'bold'};`;
            migrate_content_padding_to_10(style);
            const pad = style.content_padding && typeof style.content_padding === 'object' ? style.content_padding : content_padding_10();
            const color_list = style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const bg = has_bg ? gradient_computer({ color_list, direction: style.content_direction || '90deg' }) : '';
            const bg_img = background_computer({
                background_img: style.content_background_img || [],
                background_img_style: style.content_background_img_style || '2',
            });
            card_style.value = `${bg}${bg_img}${radius_computer(style.content_radius)}overflow:hidden;${padding_computer(pad)}box-sizing:border-box;`;
            const g_gap = Number.isFinite(Number(style.gap)) ? Number(style.gap) : 10;
            goods_gap.value = g_gap;
            list_gap_style.value = `gap:${g_gap}px;`;
            const img = Number(style.goods_img_size) || 90;
            const img_r = Number(style.goods_img_radius);
            goods_img_style.value = `width:${img}px;height:${img}px;border-radius:${Number.isFinite(img_r) ? img_r : 6}px;`;
            goods_item_style.value = `width:${img}px;`;
            goods_title_style.value = `color:${style.goods_title_color || '#333'};font-size:${Number(style.goods_title_size) || 12}px;`;
            goods_price_style.value = `color:${style.goods_price_color || 'rgba(255,77,99,1)'};font-size:${Number(style.goods_price_size) || 13}px;font-weight:600;`;
        }
        restart_auto_scroll();
    },
    { immediate: true, deep: true }
);

onBeforeUnmount(() => {
    stop_auto?.();
    stop_auto = null;
});
</script>
<style lang="scss" scoped>
.relevant { width: 100%; box-sizing: border-box; }
.header { width: 100%; box-sizing: border-box; }
.header-inner { max-width: 100%; min-width: 0; }
.title-bar { width: 3px; border-radius: 2px; align-self: center; }
.title-bar-img { display: block; width: auto !important; max-width: 100%; }
.card { width: 100%; box-sizing: border-box; }
.goods-scroll { width: 100%; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
.goods-scroll::-webkit-scrollbar { display: none; }
.goods-row { width: max-content; min-width: 100%; }
.goods-item { flex-shrink: 0; gap: 4px; }
.goods-img { display: block; overflow: hidden; }
.text-line-1 { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
</style>
