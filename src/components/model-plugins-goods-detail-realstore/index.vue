<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-realstore flex-col" :style="wrap_style">
            <div v-if="show_header" class="header flex-col" :style="header_box_style">
                <div v-if="show_header_row" class="header-row flex-row align-c gap-8" :class="'align-' + header_align">
                    <div class="header-left flex-row align-c gap-6 oh">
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
                        <span v-if="is_show('title') && title_text !== ''" class="title text-line-1" :style="title_style">{{ title_text }}</span>
                    </div>
                    <div
                        v-if="show_header_right"
                        class="flex-row align-c gap-2 flex-shrink nowrap header-right"
                        :class="{ 'more-pill': (header_theme === '0' || header_theme === '2') && is_show('more') }"
                        :style="header_right_style"
                    >
                        <span v-if="right_text">{{ right_text }}</span>
                        <icon name="arrow-right" :size="String(arrow_size)" :color="arrow_color"></icon>
                    </div>
                </div>
            </div>
            <div v-if="show_list" class="list" :style="list_style">
                <div v-for="item in stores" :key="item.name" class="card" :style="card_style">
                    <div v-if="show_top" class="top">
                        <image-empty
                            v-if="is_show('logo')"
                            model-value=""
                            fit="cover"
                            class="logo flex-shrink"
                            :style="logo_style"
                        ></image-empty>
                        <div class="info flex-1 oh">
                            <div v-if="is_show('name') || show_actions" class="name-row">
                                <span v-if="is_show('name')" class="name text-line-1" :style="name_style">{{ item.name }}</span>
                                <div v-if="show_actions" class="actions">
                                    <span v-if="is_show('phone') && item.phone" class="action" :style="action_style">
                                        <icon name="tel" :size="14" :color="action_color"></icon>
                                    </span>
                                    <span v-if="is_show('nav')" class="action" :style="action_style">
                                        <icon name="send-linear" :size="14" :color="action_color"></icon>
                                    </span>
                                </div>
                            </div>
                            <div v-if="is_show('state') || is_show('hours')" class="status">
                                <icon name="time" :size="12" :color="icon_color"></icon>
                                <span v-if="is_show('state')" class="state" :style="state_style">{{ item.state }}</span>
                                <span v-if="is_show('hours')" class="hours text-line-1" :style="hours_style">{{ item.hours }}</span>
                            </div>
                        </div>
                    </div>
                    <div v-if="show_address_line" class="line"></div>
                    <div v-if="is_show('address')" class="addr">
                        <icon name="location" :size="12" :color="icon_color"></icon>
                        <span class="addr-text text-line-1" :style="address_style">{{ item.address }}</span>
                    </div>
                </div>
            </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_realstore_field_show, normalize_goods_realstore_content } from '@/config/const/plugins-goods-detail-realstore';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览，真实门店由后台按当前商品下发 */
const stores = [
    { name: '多门店店铺名称1', state: '营业中', hours: '全天', address: '多门店店铺地址1', phone: false },
    { name: '多门店店铺名称2', state: '营业中', hours: '09:00-21:00', address: '多门店店铺地址2', phone: true },
    { name: '多门店店铺名称3', state: '营业中', hours: '全天', address: '多门店店铺地址3', phone: false },
];

const field_show = ref<string[]>([...goods_realstore_field_show]);
const header_theme = ref('0');
const header_align = ref('left');
const title_text = ref('相关门店');
const right_text = ref('更多');
const title_bar_show = ref('1');
const title_bar_type = ref('line');
const title_bar_icon = ref('');
const title_bar_img = ref<any>(null);
const title_bar_size = ref(14);
const title_bar_icon_color = ref('rgba(255, 105, 120, 1)');
const style_container = ref('');
const style_img_container = ref('');
const wrap_style = ref('');
const header_box_style = ref('');
const title_bar_style = ref('');
const title_bar_img_style = ref('');
const title_style = ref('');
const more_style = ref('');
const more_pill_style = ref('');
const arrow_color = ref('rgba(153, 153, 153, 1)');
const arrow_size = ref(12);
const list_style = ref('');
const card_style = ref('');
const logo_style = ref('');
const name_style = ref('');
const state_style = ref('');
const hours_style = ref('');
const address_style = ref('');
const icon_color = ref('rgba(192, 196, 204, 1)');
const action_color = ref('rgba(232, 93, 76, 1)');
const action_style = ref('');

const is_show = (key: string) => field_show.value.includes(key);
const show_title_bar = computed(() => title_bar_show.value === '1');
const show_header_right = computed(() => (header_theme.value === '1' ? true : is_show('more')));
const header_right_style = computed(() =>
    (header_theme.value === '0' || header_theme.value === '2') && is_show('more') ? more_pill_style.value : more_style.value
);
const show_header_left = computed(() => show_title_bar.value || (is_show('title') && title_text.value !== ''));
const show_header_row = computed(() => show_header_left.value || show_header_right.value);
const show_header = computed(() => show_header_row.value);
const show_actions = computed(() => is_show('phone') || is_show('nav'));
const show_top = computed(() => is_show('logo') || is_show('name') || show_actions.value || is_show('state') || is_show('hours'));
const show_address_line = computed(() => is_show('address') && show_top.value);
const show_list = computed(() => show_top.value || is_show('address'));

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            normalize_goods_realstore_content(content);
            header_theme.value = ['0', '1', '2'].includes(String(content.header_theme)) ? String(content.header_theme) : '0';
            header_align.value = ['left', 'center', 'right'].includes(String(content.header_align)) ? String(content.header_align) : 'left';
            title_text.value = content.title_text == null ? '相关门店' : String(content.title_text);
            right_text.value = content.right_text == null ? (header_theme.value === '1' ? '查看全部' : '更多') : String(content.right_text);
            title_bar_show.value = String(content.title_bar_show ?? '1') === '0' ? '0' : '1';
            title_bar_type.value = content.title_bar_type === 'img-icon' ? 'img-icon' : 'line';
            title_bar_icon.value = String(content.title_bar_icon || '');
            title_bar_img.value = Array.isArray(content.title_bar_img) && content.title_bar_img.length > 0 ? content.title_bar_img[0] : null;
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_realstore_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...goods_realstore_field_show] : filtered;
            } else {
                field_show.value = [...goods_realstore_field_show];
            }
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            const header_gap = Number(style.header_gap);
            wrap_style.value = `gap:${Number.isFinite(header_gap) ? header_gap : 10}px;`;
            const header_pad =
                style.header_padding && typeof style.header_padding === 'object' ? style.header_padding : { ...old_padding };
            const header_colors = style.header_color_list || [];
            const has_header_bg = Array.isArray(header_colors) && header_colors.some((c: color_list) => !!c?.color);
            const header_bg_css = has_header_bg
                ? gradient_computer({ color_list: header_colors, direction: style.header_direction || '90deg' })
                : style.header_bg
                  ? `background:${style.header_bg};`
                  : '';
            const header_img = background_computer({
                background_img: style.header_background_img || [],
                background_img_style: style.header_background_img_style || '2',
            });
            header_box_style.value = `${header_bg_css}${header_img}${radius_computer(style.header_radius || {})}${padding_computer(header_pad)}box-sizing:border-box;overflow:hidden;`;

            const title_size = Number(style.title_size) || 15;
            const bar_size = Number(style.title_bar_size) || 14;
            title_bar_size.value = bar_size;
            title_bar_icon_color.value = style.title_bar_icon_color || style.title_bar_color || 'rgba(255,105,120,1)';
            const bar_h = Math.max(bar_size, Math.round(title_size * 0.9), 14);
            const bar_start = style.title_bar_color || 'rgba(255,105,120,1)';
            const bar_end = style.title_bar_color_end || bar_start;
            title_bar_style.value = `background:linear-gradient(180deg, ${bar_start}, ${bar_end});width:3px;height:${bar_h}px;border-radius:2px;`;
            title_bar_img_style.value = `height:${bar_size}px;width:auto;max-width:100%;`;
            const more_size = Number(style.more_size) || 12;
            const more_color = style.more_color || 'rgba(153, 153, 153, 1)';
            const header_line = Math.max(title_size, more_size, 20);
            title_style.value = `color:${style.title_color || '#333'};font-size:${title_size}px;font-weight:${style.title_weight || 'bold'};line-height:${header_line}px;`;
            more_style.value = `color:${more_color};font-size:${more_size}px;line-height:${header_line}px;`;
            const pill_bg = style.more_pill_bg ? `background:${style.more_pill_bg};` : '';
            more_pill_style.value = `${pill_bg}color:${more_color};font-size:${more_size}px;line-height:${header_line}px;${radius_computer(style.more_radius || {})}${padding_computer(style.more_padding || {})}box-sizing:border-box;`;
            arrow_size.value = Number(style.arrow_size) || 12;
            arrow_color.value = style.arrow_color || more_color;

            const gap = Number(style.card_gap);
            list_style.value = `gap:${Number.isFinite(gap) ? gap : 10}px;`;
            fill_corner_radius(style, 'card_radius', 10);
            const pad =
                style.card_padding && typeof style.card_padding === 'object'
                    ? style.card_padding
                    : {
                          ...old_padding,
                          padding: 12,
                          padding_top: 12,
                          padding_bottom: 12,
                          padding_left: 12,
                          padding_right: 12,
                      };
            const color_list = style.card_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const bg = has_bg
                ? gradient_computer({
                      color_list,
                      direction: style.card_direction || '90deg',
                  })
                : '';
            const bg_img = background_computer({
                background_img: style.card_background_img || [],
                background_img_style: style.card_background_img_style || '2',
            });
            card_style.value = `${bg}${bg_img}${radius_computer(style.card_radius)}overflow:hidden;${padding_computer(pad)}`;

            const logo = Number(style.logo_size) || 40;
            const logo_radius = Number(style.logo_radius);
            logo_style.value = `width:${logo}px;height:${logo}px;border-radius:${Number.isFinite(logo_radius) ? logo_radius : 20}px;`;
            name_style.value = `color:${style.name_color || 'rgba(51, 51, 51, 1)'};font-size:${Number(style.name_size) || 14}px;font-weight:${style.name_typeface || 'bold'};`;
            const info_size = Number(style.info_size) || 12;
            state_style.value = `color:${style.state_color || 'rgba(82, 196, 26, 1)'};font-size:${info_size}px;`;
            hours_style.value = `color:${style.hours_color || 'rgba(153, 153, 153, 1)'};font-size:${info_size}px;`;
            address_style.value = `color:${style.address_color || 'rgba(153, 153, 153, 1)'};font-size:${info_size}px;`;
            icon_color.value = style.icon_color || 'rgba(192, 196, 204, 1)';
            action_color.value = style.action_color || 'rgba(232, 93, 76, 1)';
            action_style.value = `color:${action_color.value};`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-realstore {
    width: 100%;
    box-sizing: border-box;
}
.header {
    width: 100%;
    box-sizing: border-box;
}
.header-row {
    width: 100%;
    min-height: 20px;
    justify-content: flex-start;
}
.header-row.align-left {
    justify-content: space-between;
}
.header-row.align-right .header-left {
    flex: 1;
    justify-content: flex-end;
}
.header-row.align-center {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
}
.header-row.align-center .header-left {
    grid-column: 2;
    justify-content: center;
}
.header-row.align-center .header-right {
    grid-column: 3;
    justify-self: end;
}
.header-left {
    min-width: 0;
    max-width: 100%;
}
.header-right {
    max-height: 100%;
}
.more-pill {
    display: inline-flex;
    align-items: center;
}
.title-bar {
    width: 3px;
    min-width: 3px;
    border-radius: 2px;
    align-self: center;
    flex-shrink: 0;
    display: inline-block;
}
.title-bar-img {
    display: block;
    width: auto !important;
    max-width: 100%;
    flex-shrink: 1;
    min-width: 0;
    align-self: center;
    :deep(.el-image__inner),
    :deep(img) {
        width: auto !important;
        height: 100% !important;
        max-width: 100%;
        object-fit: contain;
    }
}
.title {
    min-width: 0;
}
.list {
    display: flex;
    flex-direction: column;
}
.card {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.top {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
}
.logo {
    display: block;
    overflow: hidden;
}
.info {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
}
.name-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    min-width: 0;
}
.name {
    flex: 1;
    min-width: 0;
    line-height: 1.3;
}
.actions {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
}
.action {
    width: 26px;
    height: 26px;
    border-radius: 6px;
    background: rgba(255, 241, 240, 1);
    display: flex;
    align-items: center;
    justify-content: center;
}
.status,
.addr {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 4px;
    min-width: 0;
}
.hours,
.addr-text {
    min-width: 0;
}
.line {
    height: 0;
    border-top: 1px dashed rgba(230, 230, 230, 1);
}
.text-line-1 {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
</style>
