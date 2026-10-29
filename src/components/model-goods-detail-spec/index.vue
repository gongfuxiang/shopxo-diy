<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-sku" :class="'theme' + theme" :style="card_style">
                <!-- 平铺：按层级在页面直接选择 -->
                <div v-if="theme === '4'" class="sku-flat" :style="flat_level_gap_style">
                    <div v-for="(level, level_index) in mock.flat_levels" :key="'lv-' + level_index" class="flat-level" :style="flat_title_gap_style">
                        <div class="flat-label" :style="flat_label_style">{{ level.name }}</div>
                        <div class="flat-options" :style="flat_value_gap_style">
                            <div
                                v-for="(opt, index) in level.options"
                                :key="'opt-' + level_index + '-' + index"
                                class="flat-opt"
                                :class="{ 'has-img': !!opt.img, active: index === 0 && !opt.disabled && !opt.dont }"
                                :style="flat_opt_view(opt, index)"
                            >
                                <div v-if="opt.img" class="flat-opt-img flex-shrink" :class="{ 'is-dont': opt.dont, 'is-disabled': opt.disabled }" :style="flat_img_box_style">
                                    <image-empty v-model="sku_img" fit="cover" :error-img-style="flat_img_error_style"></image-empty>
                                </div>
                                <span class="nowrap">{{ opt.name }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flat-level flat-buy" :style="flat_level_gap_style">
                        <div class="flat-row">
                            <div class="flat-label" :style="flat_label_style">数量</div>
                            <div class="flat-qty" :style="flat_qty_gap_style">
                                <div class="stepper">
                                    <span class="step">-</span>
                                    <span class="step-val">1</span>
                                    <span class="step">+</span>
                                </div>
                                <div class="flat-stock nowrap" :style="flat_stock_style">库存 {{ mock.flat_stock }}</div>
                            </div>
                        </div>
                        <div class="flat-row">
                            <div class="flat-label" :style="flat_label_style">售价</div>
                            <div class="flat-prices" :style="flat_price_gap_style">
                                <span class="flat-sale">
                                    <span class="flat-symbol" :style="flat_symbol_style">¥</span>
                                    <span :style="flat_price_style">{{ mock.flat_price }}</span>
                                </span>
                                <span class="flat-market" :style="flat_market_style">¥{{ mock.flat_market_price }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 0 缩略图 -->
                <div v-else-if="theme === '0'" class="sku-thumbs flex-row align-c" :style="row_style">
                    <template v-if="is_show('img')">
                        <div
                            v-for="(item, index) in mock.sku_list"
                            :key="'t-' + index"
                            class="thumb-item flex-shrink"
                            :class="{ active: index === 0 }"
                            :style="index === 0 ? `${thumb_active_style};${sku_img_box_style}` : sku_img_box_style"
                        >
                            <image-empty v-model="sku_img" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                        </div>
                    </template>
                    <div v-if="is_show('more')" class="sku-more flex-shrink nowrap flex-row align-c" :style="sku_count_style">
                        {{ mock.sku_count_text }}
                        <icon name="arrow-right" :size="String(sku_arrow_size)" :color="sku_arrow_color_css"></icon>
                    </div>
                </div>

                <!-- 1 横条：每个规格一块灰底，首个选中，数量靠右 -->
                <div v-else-if="theme === '1'" class="sku-bar flex-row align-c">
                    <div class="sku-bar-scroll flex-row align-c" :style="bar_scroll_style">
                        <div
                            v-for="(item, index) in mock.sku_bar"
                            :key="'b-' + index"
                            class="sku-bar-item flex-row align-c flex-shrink"
                            :class="{ active: index === 0 }"
                            :style="index === 0 ? `${sku_bar_style};${sku_bar_active_style}` : sku_bar_style"
                        >
                            <div v-if="is_show('img')" class="bar-thumb flex-shrink" :style="sku_bar_img_box_style">
                                <image-empty v-model="sku_img" fit="cover" :error-img-style="sku_bar_img_error_style"></image-empty>
                            </div>
                            <div v-if="is_show('name')" class="nowrap" :style="index === 0 ? sku_active_text_style : sku_text_style">{{ item.name }}</div>
                        </div>
                    </div>
                    <div v-if="is_show('more')" class="sku-bar-count flex-shrink nowrap flex-row align-c" :style="sku_count_style">
                        {{ mock.sku_count_short }}
                        <icon name="arrow-right" :size="String(sku_arrow_size)" :color="sku_arrow_color_css"></icon>
                    </div>
                </div>

                <!-- 2 图文网格 -->
                <div v-else-if="theme === '2'" class="sku-grid flex-row align-start" :style="row_style">
                    <div
                        v-for="(item, index) in mock.sku_grid"
                        :key="'g-' + index"
                        class="sku-grid-item flex-col align-c flex-shrink"
                        :style="sku_grid_item_style"
                    >
                        <div
                            v-if="is_show('img')"
                            class="grid-thumb"
                            :class="{ active: index === 0 }"
                            :style="index === 0 ? `${grid_active_style};${sku_img_box_style}` : sku_img_box_style"
                        >
                            <image-empty v-model="sku_img" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                        </div>
                        <div
                            v-if="is_show('name')"
                            class="grid-name"
                            :style="index === 0 ? sku_active_text_style : sku_text_style"
                        >
                            {{ item.name }}
                        </div>
                    </div>
                    <div
                        v-if="is_show('more')"
                        class="sku-more sku-more-grid flex-row align-c flex-shrink nowrap"
                        :style="`${sku_count_style};${sku_more_grid_style}`"
                    >
                        {{ mock.sku_count_text }}
                        <icon name="arrow-right" :size="String(sku_arrow_size)" :color="sku_arrow_color_css"></icon>
                    </div>
                </div>

                <!-- 3 浮层胶囊：无副文案，更多与左侧同高 -->
                <div v-else class="float-sku flex-row" :style="row_style">
                    <div
                        v-for="(item, index) in mock.sku_float"
                        :key="'f-' + index"
                        class="float-item flex-row align-c gap-6 flex-shrink"
                        :class="{ active: index === 0 }"
                        :style="index === 0 ? float_active_style : float_item_style"
                    >
                        <div v-if="is_show('img')" class="float-thumb flex-shrink" :style="sku_img_box_style">
                            <image-empty v-model="sku_img" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                        </div>
                        <div v-if="is_show('name')" class="text-line-1" :style="index === 0 ? float_name_active_style : float_name_style">
                            {{ item.name }}
                        </div>
                    </div>
                    <div v-if="is_show('more')" class="sku-more flex-shrink nowrap" :style="`${float_item_style};${sku_count_style}`">
                        {{ mock.sku_count_text }}
                        <icon name="arrow-right" :size="String(sku_arrow_size)" :color="sku_arrow_color_css"></icon>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { commonStore } from '@/store';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览 mock，真实规格由后台下发 */
const mock = {
    sku_count_text: '6款可选',
    sku_count_short: '共6款',
    sku_bar: [{ name: '蓝色云朵' }, { name: '黄色小鸭' }],
    sku_list: [{}, {}, {}, {}],
    sku_grid: [
        { name: '蓝色云朵' },
        { name: '黄色小鸭' },
        { name: '粉色兔子' },
        { name: '绿色青蛙' },
    ],
    sku_float: [{ name: '蓝色云朵' }, { name: '黄色小鸭' }],
    flat_levels: [
        {
            name: '颜色',
            options: [
                { name: '红色', img: true },
                { name: '蓝色', img: true },
                { name: '黄色', img: true, disabled: true },
            ],
        },
        {
            name: '尺码',
            options: [{ name: 'S' }, { name: 'M' }, { name: 'L' }, { name: 'XL', dont: true }],
        },
    ],
    flat_price: '128.00',
    flat_market_price: '168.00',
    flat_stock: 86,
};

const common_store = commonStore();
/** DIY 预览规格图，与 empty.png 一样走附件域名；真实规格由后台下发 */
const sku_img = ref((common_store.common.config.attachment_host || '') + `/static/diy/images/goods/goods-photo1.jpg`);
const theme = ref('0');

const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const row_style = ref('');
const bar_scroll_style = ref('gap:8px;');
const sku_bar_style = ref('');
const sku_bar_active_style = ref('');
const sku_bar_img_box_style = ref('width:28px;height:28px;');
const sku_bar_img_error_style = ref('width:16px;');
const sku_text_style = ref('');
const sku_active_text_style = ref('');
const sku_count_style = ref('');
const sku_count_color_css = ref('#ff4d4f');
const sku_arrow_color_css = ref('#ff4d4f');
const sku_arrow_size = ref(12);
const sku_img_box_style = ref('width:44px;height:44px;');
const sku_img_error_style = ref('width:60%;max-width:28px;');
const sku_grid_item_style = ref('width:44px;');
const sku_more_grid_style = ref('height:44px;');
const thumb_active_style = ref('border-color:#ff4d4f;');
const grid_active_style = ref('border:1px solid #ff4d4f;');
const float_item_style = ref('');
const float_active_style = ref('');
const float_name_style = ref('');
const float_name_active_style = ref('');
const flat_label_style = ref('');
const flat_opt_style = ref('');
const flat_opt_active_style = ref('');
const flat_opt_dont_style = ref('');
const flat_opt_disabled_style = ref('');
const flat_opt_view = (opt: { disabled?: boolean; dont?: boolean }, index: number) => {
    if (opt && opt.disabled) return flat_opt_disabled_style.value;
    if (opt && opt.dont) return flat_opt_dont_style.value;
    if (index === 0) return flat_opt_active_style.value;
    return flat_opt_style.value;
};
const flat_price_style = ref('');
const flat_symbol_style = ref('');
const flat_market_style = ref('');
const flat_stock_style = ref('');
const flat_price_gap_style = ref('gap:8px;');
const flat_qty_gap_style = ref('gap:8px;');
const flat_level_gap_style = ref('gap:14px;');
const flat_value_gap_style = ref('gap:8px;');
const flat_title_gap_style = ref('gap:8px;');
const flat_img_box_style = ref('width:28px;height:28px;');
const flat_img_error_style = ref('width:16px;');

const is_show = (key: string) => {
    if (theme.value === '0') return key === 'img' || key === 'more';
    return key === 'img' || key === 'name' || key === 'more';
};

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            let t = String(content.theme ?? '0');
            if (content.flat_mode === true) {
                t = '4';
                content.theme = '4';
                content.flat_mode = false;
            }
            theme.value = ['0', '1', '2', '3', '4'].includes(t) ? t : '0';
        }
        if (style) {
            const common_view =
                style.common_style && typeof style.common_style === 'object'
                    ? ensure_module_outer_padding(style.common_style, 10)
                    : style.common_style;
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);

            fill_corner_radius(style, 'content_radius', 12);
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : {
                          ...old_padding,
                          padding: 12,
                          padding_top: 12,
                          padding_bottom: 12,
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
            card_style.value = `${bg}${bg_img}${padding_computer(pad)}${radius_computer(style.content_radius)}box-sizing:border-box;overflow:hidden;`;

            const accent = style.sku_active_color || '#ff4d4f';
            const gap = Number(style.sku_item_gap);
            const item_gap = Number.isFinite(gap) && gap >= 0 ? gap : 8;
            const img_s = Number(style.sku_img_size) || 44;
            row_style.value = `gap:${item_gap}px;--sku-img:${img_s}px;`;

            const sku_ts = Number(style.sku_text_size) || 12;
            const sku_as = Number(style.sku_active_size) || 12;
            sku_text_style.value = `color:${style.sku_text_color || '#333'};font-size:${sku_ts}px;`;
            sku_active_text_style.value = `color:${accent};font-size:${sku_as}px;`;
            const count_c = style.sku_count_color || '#ff4d4f';
            const count_s = Number(style.sku_count_size) || 11;
            sku_count_color_css.value = count_c;
            sku_count_style.value = `color:${count_c};font-size:${count_s}px;`;
            sku_arrow_color_css.value = style.sku_arrow_color || count_c;
            const arrow_s = Number(style.sku_arrow_size);
            sku_arrow_size.value = Number.isFinite(arrow_s) && arrow_s > 0 ? arrow_s : 12;

            sku_img_box_style.value = `width:${img_s}px;height:${img_s}px;`;
            sku_img_error_style.value = `width:${Math.max(14, Math.round(img_s * 0.55))}px;`;
            sku_grid_item_style.value = `width:${Math.max(img_s, Math.max(sku_ts, sku_as) * 4)}px;`;
            sku_more_grid_style.value = `height:${img_s}px;`;

            thumb_active_style.value = `border-color:${accent};`;
            grid_active_style.value = `box-shadow:inset 0 0 0 1.5px ${accent};`;
            bar_scroll_style.value = `gap:${item_gap}px;`;
            sku_bar_style.value = `background:${style.sku_bg_color || '#f5f5f5'};`;
            sku_bar_active_style.value = `border-color:${accent};`;
            const bar_img = Math.max(22, Math.round(img_s * 0.64));
            sku_bar_img_box_style.value = `width:${bar_img}px;height:${bar_img}px;`;
            sku_bar_img_error_style.value = `width:${Math.max(12, Math.round(bar_img * 0.55))}px;`;

            if (theme.value === '3') {
                if (
                    !style.sku_float_bg ||
                    style.sku_float_bg === 'rgba(0, 0, 0, 0.45)' ||
                    style.sku_float_bg === 'rgba(0,0,0,0.45)' ||
                    style.sku_float_bg === 'rgba(0, 0, 0, 0.22)' ||
                    style.sku_float_bg === 'rgba(0,0,0,0.22)' ||
                    style.sku_float_bg === 'rgba(0, 0, 0, 0.12)' ||
                    style.sku_float_bg === 'rgba(0,0,0,0.12)' ||
                    style.sku_float_bg === 'rgba(255, 255, 255, 0.72)' ||
                    style.sku_float_bg === 'rgba(255,255,255,0.72)'
                ) {
                    style.sku_float_bg = 'rgba(245, 245, 245, 1)';
                }
                if (
                    !style.sku_float_text_color ||
                    style.sku_float_text_color === 'rgba(255, 255, 255, 1)' ||
                    style.sku_float_text_color === 'rgba(255,255,255,1)'
                ) {
                    style.sku_float_text_color = 'rgba(0, 0, 0, 1)';
                }
            }
            float_item_style.value = `background:${style.sku_float_bg || '#f5f5f5'};`;
            float_active_style.value = `background:${style.sku_float_active_bg || '#fff'};border:1px solid ${accent};`;
            float_name_style.value = `color:${style.sku_float_text_color || '#000'};font-size:${sku_ts}px;`;
            float_name_active_style.value = `color:${accent};font-size:${sku_as}px;`;
            const name_size = Number(style.flat_name_size) || 12;
            const name_weight = style.flat_name_weight === 'bold' ? 'bold' : '400';
            flat_label_style.value = `color:${style.flat_name_color || '#333'};font-size:${name_size}px;font-weight:${name_weight};`;
            if (style.sku_border_color == null) style.sku_border_color = 'rgba(0, 0, 0, 0)';
            if (style.sku_dont_color == null) style.sku_dont_color = 'rgba(180, 179, 179, 1)';
            if (style.sku_dont_bg == null) style.sku_dont_bg = 'rgba(255, 255, 255, 1)';
            if (style.sku_dont_border == null) style.sku_dont_border = 'rgba(235, 234, 234, 1)';
            if (style.sku_disabled_color == null) style.sku_disabled_color = 'rgba(210, 207, 207, 1)';
            if (style.sku_disabled_bg == null) style.sku_disabled_bg = 'rgba(255, 255, 255, 1)';
            if (style.sku_disabled_border == null) style.sku_disabled_border = 'rgba(213, 213, 213, 1)';
            flat_opt_style.value = `color:${style.sku_text_color || '#333'};font-size:${sku_ts}px;background:${style.sku_bg_color || '#f5f5f5'};border:1px solid ${style.sku_border_color || 'transparent'};box-sizing:border-box;`;
            flat_opt_active_style.value = `color:${accent};font-size:${sku_as}px;background:#fff;border:1px solid ${accent};box-sizing:border-box;`;
            flat_opt_dont_style.value = `color:${style.sku_dont_color || '#b4b3b3'};font-size:${sku_ts}px;background:${style.sku_dont_bg || '#fff'};border:1px solid ${style.sku_dont_border || '#ebeaea'};box-sizing:border-box;`;
            flat_opt_disabled_style.value = `color:${style.sku_disabled_color || '#d2cfcf'};font-size:${sku_ts}px;background:${style.sku_disabled_bg || '#fff'};border:1px dashed ${style.sku_disabled_border || '#d5d5d5'};box-sizing:border-box;`;
            const price_size = Number(style.flat_price_size) || 16;
            flat_price_style.value = `color:${style.flat_price_color || '#ff4d4f'};font-size:${price_size}px;font-weight:bold;`;
            const symbol_size = Number(style.flat_symbol_size) || 14;
            flat_symbol_style.value = `color:${style.flat_symbol_color || '#ff4d4f'};font-size:${symbol_size}px;`;
            const market_size = Number(style.flat_market_size) || 12;
            flat_market_style.value = `color:${style.flat_market_color || '#999'};font-size:${market_size}px;`;
            const stock_size = Number(style.flat_stock_size) || 12;
            flat_stock_style.value = `color:${style.flat_stock_color || '#999'};font-size:${stock_size}px;`;
            const price_gap = Number(style.flat_price_gap);
            flat_price_gap_style.value = `gap:${Number.isFinite(price_gap) && price_gap >= 0 ? price_gap : 8}px;`;
            const stock_gap = Number(style.flat_stock_gap);
            flat_qty_gap_style.value = `gap:${Number.isFinite(stock_gap) && stock_gap >= 0 ? stock_gap : 8}px;`;
            const level_gap = Number(style.flat_level_gap);
            flat_level_gap_style.value = `gap:${Number.isFinite(level_gap) && level_gap >= 0 ? level_gap : 14}px;`;
            const value_gap = Number(style.flat_value_gap);
            flat_value_gap_style.value = `gap:${Number.isFinite(value_gap) && value_gap >= 0 ? value_gap : 8}px;`;
            const title_gap = Number(style.flat_title_gap);
            flat_title_gap_style.value = `gap:${Number.isFinite(title_gap) && title_gap >= 0 ? title_gap : 8}px;`;
            const flat_img = Number(style.sku_img_size) || 28;
            flat_img_box_style.value = `width:${flat_img}px;height:${flat_img}px;`;
            flat_img_error_style.value = `width:${Math.max(12, Math.round(flat_img * 0.55))}px;`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-sku {
    width: 100%;
    box-sizing: border-box;
}
.thumb-item {
    border-radius: 6px;
    border: 1px solid transparent;
    overflow: hidden;
    background: #f4fcff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
    box-sizing: border-box;
    &.active {
        border-width: 1px;
        border-style: solid;
    }
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.bar-thumb,
.float-thumb {
    border-radius: 4px;
    flex-shrink: 0;
    overflow: hidden;
    background: #f4fcff;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.grid-thumb {
    border-radius: 6px;
    box-sizing: border-box;
    overflow: hidden;
    background: #f4fcff;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.sku-bar-scroll {
    flex: 1;
    min-width: 0;
    gap: 8px;
    overflow: hidden;
}
.sku-bar-item {
    gap: 6px;
    padding: 3px 8px 3px 3px;
    border-radius: 6px;
    border: 1px solid transparent;
    box-sizing: border-box;
}
.sku-bar-count {
    margin-left: 10px;
}
.sku-more {
    font-size: 11px;
    line-height: 1.2;
}
.theme0 .sku-more {
    display: flex;
    align-items: center;
    height: var(--sku-img, 44px);
    padding: 0 8px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.92);
}
.float-sku {
    align-items: stretch;
}
.float-sku .sku-more {
    display: flex;
    align-items: center;
    align-self: stretch;
    height: auto;
    padding: 4px 8px;
    border-radius: 8px;
    border: 1px solid transparent;
    box-sizing: border-box;
}
.sku-grid-item {
    gap: 6px;
}
.grid-name {
    width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: clip;
    text-align: center;
    line-height: 1.3;
}
.float-item {
    padding: 4px 8px;
    border-radius: 8px;
    max-width: 140px;
    border: 1px solid transparent;
    box-sizing: border-box;
}
.nowrap {
    white-space: nowrap;
}
.sku-flat {
    display: flex;
    flex-direction: column;
    gap: 14px;
}
.flat-level {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.flat-label {
    line-height: 1.4;
}
.flat-options {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}
.flat-opt {
    display: flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid transparent;
    box-sizing: border-box;
    line-height: 1.2;
}
.flat-opt.has-img {
    padding: 3px 10px 3px 3px;
}
.flat-opt-img {
    border-radius: 4px;
    overflow: hidden;
    background: #fff;
    &.is-dont {
        opacity: 0.5;
    }
    &.is-disabled {
        opacity: 0.3;
    }
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.flat-buy {
    gap: 10px;
}
.flat-row {
    display: flex;
    align-items: center;
    gap: 12px;
}
.flat-row .flat-label {
    width: 2.5em;
    flex-shrink: 0;
}
.flat-stock {
    flex-shrink: 0;
}
.flat-qty {
    display: flex;
    align-items: center;
}
.flat-prices {
    display: flex;
    align-items: baseline;
}
.flat-sale {
    display: inline-flex;
    align-items: baseline;
    gap: 1px;
}
.flat-market {
    line-height: 1.2;
    text-decoration: line-through;
}
.stepper {
    display: flex;
    align-items: center;
    border: 1px solid #e5e5e5;
    border-radius: 4px;
    overflow: hidden;
    color: #333;
}
.step,
.step-val {
    min-width: 28px;
    height: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
}
.step-val {
    min-width: 56px;
    padding: 0 8px;
    border-left: 1px solid #e5e5e5;
    border-right: 1px solid #e5e5e5;
}
.text-line-1 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
