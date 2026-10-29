<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="bar flex-col" :style="card_style">
                <div class="row flex-row align-c jc-sb">
                    <span v-if="title_show === '1'" class="title flex-shrink" :style="title_style">{{ title_text }}</span>
                    <div v-if="countdown_show === '1'" class="timer flex-row align-c gap-4 flex-shrink" :style="timer_wrap_style">
                        <span class="label" :style="timer_label_style">距结束</span>
                        <span class="num" :style="timer_num_style">12</span>
                        <span v-if="timer_sep !== ''" class="sep" :style="timer_sep_style">{{ timer_sep }}</span>
                        <span class="num" :style="timer_num_style">08</span>
                        <span v-if="timer_sep !== ''" class="sep" :style="timer_sep_style">{{ timer_sep }}</span>
                        <span class="num" :style="timer_num_style">45</span>
                    </div>
                </div>
                <div v-if="deposit_show === '1'" class="deposit" :style="deposit_style">定金 ¥20.00　可抵扣 ¥50.00</div>
                <div v-if="tips_show === '1'" class="tips" :style="tips_style">
                    <div>尾款支付：活动结束后 3 天内</div>
                    <div>预计发货：支付尾款后 7 天内</div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import {
    common_styles_computer,
    common_img_computer,
    gradient_computer,
    gradient_handle,
    background_computer,
    padding_computer,
    radius_computer,
    border_computer,
    online_url,
} from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import {
    normalize_goods_detail_presale_content,
    normalize_goods_detail_presale_style,
} from '@/config/const/plugins-goods-detail-presale';

const props = defineProps({ value: { type: Object, default: () => ({}) } });

const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const title_style = ref('');
const timer_wrap_style = ref('');
const timer_label_style = ref('');
const timer_num_style = ref('');
const timer_sep_style = ref('');
const deposit_style = ref('');
const tips_style = ref('');
const title_text = ref('商品预售');
const title_show = ref('1');
const countdown_show = ref('1');
const deposit_show = ref('1');
const tips_show = ref('1');
const timer_sep = ref(':');
const plugin_header_url = ref('');

const FALLBACK_BG = 'rgba(106,60,251,1)';

const build_card_bg = (style: Record<string, any>) => {
    const color_list = style.content_color_list || [];
    const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
    const use_plugin = String(style.use_plugin_bg) === '1';
    if (use_plugin && plugin_header_url.value) {
        if (has_bg) {
            const grad = gradient_handle(color_list, style.content_direction || '90deg', false);
            return `background-image:url(${plugin_header_url.value}),${grad};background-size:cover,100% 100%;background-repeat:no-repeat,no-repeat;background-position:center,center;`;
        }
        return `background-color:${FALLBACK_BG};background-image:url(${plugin_header_url.value});background-size:cover;background-repeat:no-repeat;background-position:center;`;
    }
    const bg = has_bg ? gradient_computer({ color_list, direction: style.content_direction || '90deg' }) : `background:${FALLBACK_BG};`;
    if (use_plugin) return bg;
    return (
        bg +
        background_computer({
            background_img: style.content_background_img || [],
            background_img_style: style.content_background_img_style || '2',
        })
    );
};

const apply_preview = () => {
    const content = props.value?.content;
    const style = props.value?.style;
    if (content) {
        normalize_goods_detail_presale_content(content);
        title_text.value = '商品预售';
        title_show.value = String(content.title_show) === '0' ? '0' : '1';
        countdown_show.value = String(content.countdown_show) === '0' ? '0' : '1';
        deposit_show.value = String(content.deposit_show) === '0' ? '0' : '1';
        tips_show.value = String(content.tips_show) === '0' ? '0' : '1';
        timer_sep.value = content.timer_sep == null ? ':' : String(content.timer_sep);
    }
    if (!style) return;
    normalize_goods_detail_presale_style(style, content);
    const common_view = ensure_module_outer_padding(style.common_style, 10);
    style_container.value = common_styles_computer(common_view);
    style_img_container.value = common_img_computer(common_view);
    fill_corner_radius(style, 'content_radius', 8);
    const pad =
        style.content_padding && typeof style.content_padding === 'object'
            ? style.content_padding
            : { ...old_padding, padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 12, padding_right: 12 };
    const card_border = border_computer({
        border_is_show: style.card_border_is_show,
        border_color: style.card_border_color,
        border_style: style.card_border_style,
        border_size: style.card_border_size,
    });
    card_style.value = `${build_card_bg(style)}${radius_computer(style.content_radius)}overflow:hidden;${padding_computer(pad)}box-sizing:border-box;gap:8px;${card_border}`;
    title_style.value = `color:${style.title_color || '#fff'};font-size:${style.title_size == null ? 15 : style.title_size}px;font-weight:${style.title_weight || 'bold'};`;
    const wrap_border = border_computer({
        border_is_show: style.timer_wrap_border_is_show,
        border_color: style.timer_wrap_border_color,
        border_style: style.timer_wrap_border_style,
        border_size: style.timer_wrap_border_size,
    });
    const wrap_bg = style.timer_wrap_bg ? `background:${style.timer_wrap_bg};` : '';
    timer_wrap_style.value = `${wrap_bg}${padding_computer(style.timer_wrap_padding)}${radius_computer(style.timer_wrap_radius)}box-sizing:border-box;${wrap_border}`;
    timer_label_style.value = `color:${style.timer_label_color || 'rgba(255,255,255,0.9)'};font-size:${style.timer_label_size == null ? 12 : style.timer_label_size}px;`;
    timer_sep_style.value = `color:${style.timer_sep_color || 'rgba(255,255,255,0.9)'};font-size:${style.timer_sep_size == null ? 12 : style.timer_sep_size}px;`;
    const timer_border = border_computer({
        border_is_show: style.timer_border_is_show,
        border_color: style.timer_border_color,
        border_style: style.timer_border_style,
        border_size: style.timer_border_size,
    });
    timer_num_style.value = `color:${style.timer_color || 'rgba(106,60,251,1)'};font-size:${style.timer_size == null ? 13 : style.timer_size}px;background:${style.timer_bg || '#fff'};font-weight:600;box-sizing:border-box;${padding_computer(style.timer_padding)}${radius_computer(style.timer_radius)}${timer_border}`;
    deposit_style.value = `color:${style.deposit_color || '#fff'};font-size:${style.deposit_size == null ? 13 : style.deposit_size}px;`;
    tips_style.value = `color:${style.tips_color || 'rgba(255,255,255,0.92)'};font-size:${style.tips_size == null ? 11 : style.tips_size}px;line-height:1.45;`;
};

onMounted(async () => {
    try {
        const base = await online_url('/static/plugins/presale/images/');
        plugin_header_url.value = `${base}goods-detail-header-app.png`;
    } catch (_) {
        plugin_header_url.value = '';
    }
    apply_preview();
});

watch(
    () => [props.value, plugin_header_url.value],
    () => apply_preview(),
    { deep: true }
);
</script>
<style lang="scss" scoped>
.bar { width: 100%; min-width: 0; }
.row { width: 100%; min-width: 0; gap: 8px; }
.title { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.timer { flex-shrink: 0; }
.num { display: inline-block; line-height: 1.2; }
.sep { flex-shrink: 0; line-height: 1; }
</style>
