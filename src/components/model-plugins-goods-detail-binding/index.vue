<template>
    <div ref="root_el" :style="style_container">
        <div :style="style_img_container">
            <div class="binding flex-col" :style="wrap_style">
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
                <div class="list flex-col" :style="list_gap_style">
                    <div v-for="item in mock_list" :key="item.id" class="card flex-row" :style="card_style">
                        <div class="main flex-1 oh flex-col">
                            <div v-if="is_show('title')" class="item-title text-line-1" :style="item_title_style">{{ item.title }}</div>
                            <div class="goods-scroll">
                                <div class="goods-row flex-row" :style="goods_gap_style">
                                    <div v-for="(g, gi) in item.goods" :key="gi" class="goods-item flex-col align-c" :style="goods_item_style">
                                        <image-empty :model-value="g" fit="cover" class="goods-img" :style="goods_img_style"></image-empty>
                                        <span v-if="is_show('goods_title')" class="goods-name text-line-1" :style="goods_title_style">商品名称</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            v-if="is_show('discount') || is_show('button') || is_show('price') || is_show('origin')"
                            class="side flex-col align-c jc-c"
                        >
                            <span v-if="is_show('discount')" class="discount" :style="discount_style">省¥{{ item.discount }}</span>
                            <span v-if="is_show('button')" class="btn" :style="button_style">{{ item_button(item) }}</span>
                            <span v-if="is_show('price')" class="price" :style="price_style">¥{{ item.price }}</span>
                            <span v-if="is_show('origin')" class="origin" :style="origin_style">¥{{ item.origin }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer, border_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding, content_padding_10, migrate_content_padding_to_10 } from '@/utils/common';
import { start_goods_auto_scroll } from '@/utils/goods-auto-scroll';
import { goods_binding_field_show, binding_action_pad, binding_action_radius } from '@/config/const/plugins-goods-detail-binding';
import { goods_sample_photos } from '@/utils/goods-sample';
import { commonStore } from '@/store';

const props = defineProps({ value: { type: Object, default: () => ({}) } });
const common_store = commonStore();
const photos = computed(() => goods_sample_photos(common_store.common.config.attachment_host || ''));
const mock_list = computed(() => {
    const imgs = photos.value;
    const pack = (start: number) => {
        const out: string[] = [];
        for (let i = 0; i < 4; i++) out.push(imgs[(start + i) % Math.max(imgs.length, 1)] || '');
        return out;
    };
    return [
        { id: 1, title: '夏日清爽组合', button: '查看组合', discount: '28.00', price: '199.00', origin: '227.00', goods: pack(0) },
        { id: 2, title: '人气搭配推荐', button: '查看搭配', discount: '15.00', price: '128.00', origin: '143.00', goods: pack(1) },
    ];
});

const root_el = ref<HTMLElement | null>(null);
const field_show = ref<string[]>([...goods_binding_field_show]);
const title_text = ref('组合搭配');
const title_show = ref('1');
const header_align = ref('left');
const title_bar_show = ref('1');
const title_bar_type = ref('line');
const title_bar_img = ref<any>(null);
const title_bar_icon = ref('');
const title_bar_size = ref(14);
const title_bar_icon_color = ref('rgba(255, 77, 99, 1)');
const title_bar_img_style = ref('');
const button_text = ref('');
const is_roll = ref('0');
const interval_time = ref(3);
const scroll_duration = ref(400);
const goods_gap_num = ref(8);
const style_container = ref('');
const style_img_container = ref('');
const wrap_style = ref('');
const header_box_style = ref('');
const title_bar_style = ref('');
const title_style = ref('');
const list_gap_style = ref('');
const goods_gap_style = ref('');
const card_style = ref('');
const discount_style = ref('');
const price_style = ref('');
const origin_style = ref('');
const button_style = ref('');
const goods_img_style = ref('');
const goods_item_style = ref('');
const item_title_style = ref('');
const goods_title_style = ref('');

const is_show = (key: string) => field_show.value.includes(key);
const show_title_bar = computed(() => title_bar_show.value === '1');
const show_header = computed(() => show_title_bar.value || title_show.value === '1');
const align_justify = (align: string) => (align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start');
/** 自定义文案优先；留空则按示列类型（组合 / 搭配） */
const item_button = (item: { button?: string }) => {
    const custom = String(button_text.value || '').trim();
    if (custom) return custom;
    return item.button || '查看搭配';
};

let stop_auto: (() => void) | null = null;
const restart_auto_scroll = () => {
    stop_auto?.();
    stop_auto = null;
    nextTick(() => {
        stop_auto = start_goods_auto_scroll(root_el.value, '.goods-scroll', {
            enabled: is_roll.value === '1',
            interval_s: interval_time.value,
            duration_ms: scroll_duration.value,
            gap: goods_gap_num.value,
            fallback_step: 64,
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
            title_text.value = content.title_text == null ? '组合搭配' : String(content.title_text);
            title_show.value = String(content.title_show ?? '1') === '0' ? '0' : '1';
            header_align.value = ['left', 'center', 'right'].includes(String(content.header_align)) ? String(content.header_align) : 'left';
            title_bar_show.value = String(content.title_bar_show ?? '1') === '0' ? '0' : '1';
            title_bar_type.value = content.title_bar_type === 'img-icon' ? 'img-icon' : 'line';
            title_bar_icon.value = String(content.title_bar_icon || '');
            title_bar_img.value = Array.isArray(content.title_bar_img) && content.title_bar_img.length > 0 ? content.title_bar_img[0] : null;
            if (content.button_text_dual_ready !== '1') {
                if (String(content.button_text || '') === '查看搭配') content.button_text = '';
                content.button_text_dual_ready = '1';
            }
            button_text.value = content.button_text == null ? '' : String(content.button_text);
            is_roll.value = String(content.is_roll ?? '0') === '1' ? '1' : '0';
            const it = Number(content.interval_time);
            interval_time.value = Number.isFinite(it) && it > 0 ? it : 3;
            const sd = Number(content.scroll_duration);
            scroll_duration.value = Number.isFinite(sd) && sd > 0 ? sd : 400;
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_binding_field_show.map(String));
                const filtered = content.field_show.map(String).filter((k: string) => k !== 'goods' && allow.has(k));
                // 旧数据曾去掉套餐标题：默认补回开启（仅一次），并写回 field_show 与内容面板同步
                if (content.item_title_show_ready !== '1') {
                    if (!filtered.includes('title')) filtered.unshift('title');
                    content.item_title_show_ready = '1';
                    const cur = Array.isArray(content.field_show) ? content.field_show.map(String) : [];
                    const same = cur.length === filtered.length && cur.every((k: string, i: number) => k === filtered[i]);
                    if (!same) content.field_show = [...filtered];
                }
                field_show.value = filtered.length ? filtered : [...goods_binding_field_show];
            } else {
                field_show.value = [...goods_binding_field_show];
            }
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            // 预览不写回 style，缺省用本地兜底，避免 deep watch 递归
            fill_corner_radius(style, 'content_radius', 8);
            const button_radius =
                style.button_radius && typeof style.button_radius === 'object' ? style.button_radius : binding_action_radius(20);
            const button_padding =
                style.button_padding && typeof style.button_padding === 'object' ? style.button_padding : binding_action_pad();
            const button_border_size =
                style.button_border_size && typeof style.button_border_size === 'object'
                    ? style.button_border_size
                    : { padding: 1, padding_top: 1, padding_bottom: 1, padding_left: 1, padding_right: 1 };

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
            list_gap_style.value = `gap:${Number.isFinite(Number(style.gap)) ? Number(style.gap) : 10}px;`;
            const g_gap = Number.isFinite(Number(style.goods_gap)) ? Number(style.goods_gap) : 8;
            goods_gap_num.value = g_gap;
            goods_gap_style.value = `gap:${g_gap}px;`;
            discount_style.value = `color:${style.discount_color || 'rgba(82,196,26,1)'};font-size:${Number(style.discount_size) || 14}px;`;
            price_style.value = `color:${style.price_color || 'rgba(255,77,99,1)'};font-size:${Number(style.price_size) || 16}px;font-weight:bold;`;
            origin_style.value = `color:${style.origin_color || '#999'};font-size:${Number(style.origin_size) || 12}px;text-decoration:line-through;`;

            const img = Number(style.goods_img_size) || 64;
            const img_r = Number(style.goods_img_radius);
            goods_img_style.value = `width:${img}px;height:${img}px;border-radius:${Number.isFinite(img_r) ? img_r : 6}px;`;
            goods_item_style.value = `width:${img}px;`;
            item_title_style.value = `color:${style.item_title_color || '#333'};font-size:${Number(style.item_title_size) || 14}px;font-weight:600;`;
            goods_title_style.value = `color:${style.goods_title_color || '#666'};font-size:${Number(style.goods_title_size) || 11}px;`;

            const border =
                String(style.button_border_is_show) === '1'
                    ? border_computer({
                          border_is_show: '1',
                          border_color: style.button_border_color || 'rgba(255,77,99,1)',
                          border_style: style.button_border_style || 'solid',
                          border_size: button_border_size,
                      })
                    : 'border:0;';
            button_style.value = `background:${style.button_bg || 'rgba(255,77,99,1)'};color:${style.button_color || '#fff'};font-size:${Number(style.button_size) || 12}px;${radius_computer(button_radius)}${padding_computer(button_padding)}${border}box-sizing:border-box;line-height:1.2;`;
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
.binding { width: 100%; box-sizing: border-box; }
.header { width: 100%; box-sizing: border-box; }
.header-inner { max-width: 100%; min-width: 0; }
.title-bar { width: 3px; border-radius: 2px; align-self: center; }
.title-bar-img { display: block; width: auto !important; max-width: 100%; }
.list, .card { width: 100%; box-sizing: border-box; }
.card { align-items: center; gap: 8px; }
.main { min-width: 0; gap: 8px; }
.item-title { width: 100%; }
.goods-scroll { width: 100%; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
.goods-scroll::-webkit-scrollbar { display: none; }
.goods-row { width: max-content; min-width: 100%; }
.goods-item { flex-shrink: 0; gap: 4px; }
.goods-img { display: block; overflow: hidden; }
.goods-name { width: 100%; text-align: center; }
.side { width: 96px; flex-shrink: 0; gap: 4px; text-align: center; align-self: center; }
.discount { line-height: 1.2; white-space: nowrap; }
.btn { display: inline-flex; align-items: center; justify-content: center; }
.text-line-1 { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
</style>
