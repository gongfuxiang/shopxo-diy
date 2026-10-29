<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div
                class="goods-qa flex-col"
                :class="['header-theme' + header_theme, 'list-theme' + list_theme]"
                :style="wrap_style"
            >
                <!-- 问答头部（独立风格 / 内边距 / 背景） -->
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
                                    :error-img-style="title_bar_img_error_style"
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
                        <span v-if="is_show('title')" class="fw-b flex-shrink header-text" :style="title_style">{{ title_text }}</span>
                        <span v-if="is_show('count')" class="flex-shrink header-text" :style="count_style">({{ mock.count }})</span>
                    </div>
                    <div
                        v-if="show_header_right"
                        class="flex-row align-c gap-2 flex-shrink nowrap header-right"
                        :class="{ 'more-pill': (header_theme === '0' || header_theme === '2') && is_show('more') }"
                        :style="header_right_style"
                    >
                        <span v-if="header_right_text" class="header-text">{{ header_right_text }}</span>
                        <icon name="arrow-right" :size="String(arrow_size)" :color="arrow_color_css"></icon>
                    </div>
                    </div>
                </div>

                <!-- 内容区（独立列表风格 / 内边距 / 背景） -->
                <div class="body flex-col" :style="body_style">
                    <!-- 左右滑动（对齐评价 list_theme=5：定宽白卡片 + gap，露出下一张） -->
                    <div v-if="list_theme === '2'" class="list-scroll" :style="list_style">
                        <div
                            v-for="(item, index) in display_list"
                            :key="index"
                            class="qa-item slide flex-col gap-6"
                            :style="slide_item_style"
                        >
                            <div class="text-line-2" :style="question_style">
                                <span class="qa-tag" :style="q_tag_style">问</span>{{ item.question }}
                            </div>
                            <div class="text-line-2" :style="answer_style">
                                <span class="qa-tag ans" :style="a_tag_style">答</span>{{ item.answer }}
                            </div>
                        </div>
                    </div>

                    <!-- 分割 / 卡片 / 底栏列表（卡片=纵向全宽白卡片+gap，对齐评价卡片列表） -->
                    <div v-else class="list flex-col" :style="list_style">
                        <div
                            v-for="(item, index) in display_list"
                            :key="index"
                            class="qa-item flex-col gap-6"
                            :class="{ 'item-line': use_line, 'is-card': list_theme === '1' }"
                            :style="use_line ? item_line_style : item_style"
                        >
                            <div class="text-line-2" :style="question_style">
                                <span class="qa-tag" :style="q_tag_style">问</span>{{ item.question }}
                            </div>
                            <div class="text-line-2" :style="answer_style">
                                <span class="qa-tag ans" :style="a_tag_style">答</span>{{ item.answer }}
                            </div>
                        </div>
                    </div>

                    <div v-if="show_ask" class="footer flex-row align-c jc-c gap-2" :style="action_style">
                        <span>{{ ask_text }}</span>
                        <image-empty
                            v-if="ask_img"
                            v-model="ask_img"
                            fit="contain"
                            class="ask-img flex-shrink"
                            :style="ask_img_style"
                        ></image-empty>
                        <icon v-else-if="ask_icon" :name="ask_icon" :size="String(ask_arrow_size)" :color="ask_arrow_color"></icon>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, margin_computer, radius_computer } from '@/utils';
import { old_margin, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_qa_field_show, normalize_goods_qa_content, qa_corner_radius } from '@/config/const/plugins-goods-detail-ask';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览 mock，真实数据由后台接口下发 */
const mock = {
    count: '12',
    list: [
        { question: '这款适合敏感肌吗？', answer: '亲，这款配方温和，大多数敏感肌可使用。' },
        { question: '保质期多久？', answer: '开封后建议 12 个月内用完哦。' },
        { question: '支持退换吗？', answer: '支持 7 天无理由退换货。' },
    ],
};

const header_theme = ref('0');
const list_theme = ref('0');
const header_align = ref('left');
const title_text = ref('商品问答');
const right_text = ref('去提问');
const ask_show = ref('1');
const ask_text = ref('我要提问');
const ask_icon = ref('arrow-right');
const ask_img = ref<any>(null);
const ask_img_style = ref('');
const ask_arrow_size = ref(12);
const ask_arrow_color = ref('rgba(153,153,153,1)');
const title_bar_show = ref('0');
const title_bar_type = ref('line');
const title_bar_img = ref<any>(null);
const title_bar_icon = ref('');
const title_bar_size = ref(14);
const title_bar_icon_color = ref('rgba(255, 105, 120, 1)');
const title_bar_img_style = ref('');
const title_bar_img_error_style = ref('width:60%;');
const field_show = ref<string[]>([...goods_qa_field_show]);

const style_container = ref('');
const style_img_container = ref('');
const wrap_style = ref('');
const header_box_style = ref('');
const body_style = ref('');
const title_bar_style = ref('');
const title_style = ref('');
const count_style = ref('');
const more_style = ref('');
const more_pill_style = ref('');
const divider_style = ref('');
const action_style = ref('');
const action_color_css = ref('rgba(102,102,102,1)');
const arrow_size = ref(12);
const arrow_color_css = ref('rgba(153,153,153,1)');
const list_style = ref('');
const item_style = ref('');
const item_line_style = ref('');
const slide_item_style = ref('');
const question_style = ref('');
const answer_style = ref('');
const q_tag_style = ref('');
const a_tag_style = ref('');

const is_show = (key: string) => field_show.value.includes(key);
/** 标题左侧装饰：竖线 / 图片图标 */
const show_title_bar = computed(() => title_bar_show.value === '1');
const use_line = computed(() => list_theme.value === '0');
const display_list = computed(() => {
    const list = mock.list;
    if (list_theme.value === '2') return list;
    return list.slice(0, 2);
});
/** 查看全部始终展示右侧；去提问 / 胶囊提问跟「查看全部」字段 */
const show_header_right = computed(() => {
    if (header_theme.value === '1') return true;
    return is_show('more');
});
const header_right_text = computed(() => right_text.value);
const header_right_style = computed(() =>
    (header_theme.value === '0' || header_theme.value === '2') && is_show('more') ? more_pill_style.value : more_style.value
);
const show_header_left = computed(() => show_title_bar.value || is_show('title') || is_show('count'));
const show_header_row = computed(() => show_header_left.value || show_header_right.value);
const show_ask = computed(() => ask_show.value === '1' && ask_text.value !== '');
const show_header = computed(
    () => show_title_bar.value || is_show('title') || is_show('count') || show_header_right.value
);

watch(
    () => props.value,
    () => {
        const newVal = props.value;
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            normalize_goods_qa_content(content);
            header_theme.value = ['0', '1', '2'].includes(String(content.header_theme)) ? String(content.header_theme) : '0';
            list_theme.value = ['0', '1', '2'].includes(String(content.list_theme)) ? String(content.list_theme) : '0';
            header_align.value = ['left', 'center', 'right'].includes(String(content.header_align)) ? String(content.header_align) : 'left';
            title_text.value = content.title_text == null ? '商品问答' : String(content.title_text);
            right_text.value = content.right_text == null ? (header_theme.value === '1' ? '查看全部' : '去提问') : String(content.right_text);
            ask_show.value = String(content.ask_show) === '0' ? '0' : '1';
            ask_text.value = content.ask_text == null ? '我要提问' : String(content.ask_text);
            ask_icon.value = content.ask_icon == null ? 'arrow-right' : String(content.ask_icon);
            ask_img.value = Array.isArray(content.ask_img) && content.ask_img.length > 0 ? content.ask_img[0] : null;
            title_bar_show.value = String(content.title_bar_show ?? '1') === '0' ? '0' : '1';
            title_bar_type.value = content.title_bar_type === 'img-icon' ? 'img-icon' : 'line';
            title_bar_icon.value = String(content.title_bar_icon || '');
            title_bar_img.value =
                Array.isArray(content.title_bar_img) && content.title_bar_img.length > 0 ? content.title_bar_img[0] : null;
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_qa_field_show.map(String));
                const raw = content.field_show.map(String).filter((k: string) => k !== 'empty');
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...goods_qa_field_show] : filtered;
            } else {
                field_show.value = [...goods_qa_field_show];
            }
        }
        if (style) {
            // 只读 style 计算预览样式，禁止写回 props（deep watch 会死循环）
            let common_view =
                style.common_style && typeof style.common_style === 'object'
                    ? ensure_module_outer_padding(style.common_style, 10)
                    : style.common_style;
            // 卡片/滑动：外层灰底仅用于预览，不写回
            if ((list_theme.value === '1' || list_theme.value === '2') && common_view && typeof common_view === 'object') {
                const outer = common_view.color_list;
                const outer_color = Array.isArray(outer) && outer[0] ? String(outer[0].color || '') : '';
                const outer_plain = outer_color.replace(/\s/g, '').toLowerCase();
                if (
                    !outer_color ||
                    outer_plain === 'rgba(255,255,255,1)' ||
                    outer_plain === '#fff' ||
                    outer_plain === '#ffffff'
                ) {
                    common_view = {
                        ...common_view,
                        color_list: [{ color: 'rgba(245, 245, 245, 1)', color_percentage: undefined }],
                    };
                }
            }
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view || style.common_style);
            if (style.title_spacing_unify_ready !== true) {
                if (style.header_padding && typeof style.header_padding === 'object') {
                    const ht = Number(style.header_padding.padding_top);
                    const hb = Number(style.header_padding.padding_bottom);
                    // 旧默认：头部内边距叠在 gap 上 → 清零，间距只走 header_gap
                    if (ht === 12 && (hb === 8 || hb === 4)) {
                        style.header_padding.padding = 0;
                        style.header_padding.padding_top = 0;
                        style.header_padding.padding_bottom = 0;
                        style.header_padding.padding_left = 0;
                        style.header_padding.padding_right = 0;
                    } else if (hb === 4 || hb === 8) {
                        style.header_padding.padding_bottom = 0;
                    }
                }
                if (style.content_padding && typeof style.content_padding === 'object') {
                    const ct = Number(style.content_padding.padding_top);
                    if (ct === 10) {
                        style.content_padding.padding_top = 0;
                    }
                }
                if (!Number.isFinite(Number(style.header_gap)) || Number(style.header_gap) === 0) {
                    style.header_gap = 8;
                }
                style.title_spacing_unify_ready = true;
                style.qa_header_pad8_ready = '1';
            }
            if (style.content_radius == null || typeof style.content_radius !== 'object') {
                let n = Number(style.content_radius);
                if (!Number.isFinite(n)) n = 10;
                if (style.qa_content_radius_ready !== '1' && n === 0) n = 10;
                style.content_radius = qa_corner_radius(n);
                style.qa_content_radius_ready = '1';
            }
            const header_gap = Number(style.header_gap);
            const gap_val = Number.isFinite(header_gap) ? header_gap : 8;
            wrap_style.value = `gap:${gap_val}px;`;

            const header_pad =
                style.header_padding && typeof style.header_padding === 'object'
                    ? style.header_padding
                    : {
                          ...old_padding,
                          padding: 0,
                          padding_top: 0,
                          padding_bottom: 0,
                          padding_left: 0,
                          padding_right: 0,
                      };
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
            const header_radius_css = radius_computer(style.header_radius || {});
            header_box_style.value = `${header_bg_css}${header_img}${header_radius_css}${padding_computer(header_pad)}box-sizing:border-box;overflow:hidden;`;

            const body_pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? { ...style.content_padding }
                    : {
                          ...old_padding,
                          padding: 0,
                          padding_top: 0,
                          padding_bottom: 0,
                          padding_left: 0,
                          padding_right: 0,
                      };
            // 内容背景完全跟配置走：清掉则无色，不再按列表风格强行铺白/透明
            const color_list = style.content_color_list || [];
            const has_body_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const bg = has_body_bg
                ? gradient_computer({
                      color_list,
                      direction: style.content_direction || '90deg',
                  })
                : '';
            const bg_img = background_computer({
                background_img: style.content_background_img || [],
                background_img_style: style.content_background_img_style || '2',
            });
            const body_gap = 12;
            const body_margin =
                style.content_margin && typeof style.content_margin === 'object'
                    ? style.content_margin
                    : { ...old_margin };
            const content_radius_css = `${radius_computer(style.content_radius)}overflow:hidden;`;
            body_style.value = `${bg}${bg_img}${margin_computer(body_margin)}${padding_computer(body_pad)}${content_radius_css}box-sizing:border-box;gap:${body_gap}px;`;

            const title_size = Number(style.title_size) || 15;
            const bar_size = Number(style.title_bar_size) || 14;
            title_bar_size.value = bar_size;
            title_bar_icon_color.value = style.title_bar_icon_color || style.title_bar_color || 'rgba(255,105,120,1)';
            const bar_h = Math.max(bar_size, Math.round(title_size * 0.9), 14);
            const bar_start = style.title_bar_color || 'rgba(255,105,120,1)';
            const bar_end = style.title_bar_color_end || bar_start;
            title_bar_style.value = `background:linear-gradient(180deg, ${bar_start}, ${bar_end});width:3px;height:${bar_h}px;border-radius:2px;`;
            title_bar_img_style.value = `height:${bar_size}px;width:auto;max-width:100%;`;
            title_bar_img_error_style.value = `width:${Math.max(8, Math.round(bar_size * 0.6))}px;`;

            const more_size = Number(style.more_size) || 12;
            const more_color = style.more_color || 'rgba(153, 153, 153, 1)';
            const arrow_color = style.arrow_color || more_color;
            const header_line = Math.max(title_size, more_size, 20);
            title_style.value = `color:${style.title_color || '#333'};font-size:${title_size}px;font-weight:${style.title_weight || 'bold'};line-height:${header_line}px;`;
            count_style.value = `color:${style.count_color || '#999'};font-size:${style.count_size || 12}px;line-height:${header_line}px;`;
            more_style.value = `color:${more_color};font-size:${more_size}px;line-height:${header_line}px;`;
            const pill_bg = style.more_pill_bg ? `background:${style.more_pill_bg};` : '';
            more_pill_style.value = `${pill_bg}color:${more_color};font-size:${more_size}px;line-height:${header_line}px;${radius_computer(style.more_radius || {})}${padding_computer(style.more_padding || {})}box-sizing:border-box;`;

            if (!style.ask_padding || typeof style.ask_padding !== 'object') {
                style.ask_padding = { ...old_padding };
            }
            if (!style.ask_radius || typeof style.ask_radius !== 'object') {
                style.ask_radius = qa_corner_radius(0);
            }
            action_color_css.value = style.action_color || 'rgba(153, 153, 153, 1)';
            const ask_bg = style.ask_bg ? `background:${style.ask_bg};` : '';
            const ask_width = style.ask_width === 'auto' ? 'width:fit-content;max-width:100%;align-self:center;' : 'width:100%;';
            action_style.value = `${ask_bg}${ask_width}color:${action_color_css.value};font-size:${style.action_size || 13}px;${radius_computer(style.ask_radius)}${padding_computer(style.ask_padding)}box-sizing:border-box;`;
            arrow_size.value = Number(style.arrow_size) || 12;
            arrow_color_css.value = arrow_color;
            ask_arrow_size.value = Number(style.ask_arrow_size) || 12;
            ask_arrow_color.value = style.ask_arrow_color || action_color_css.value;
            ask_img_style.value = `width:${ask_arrow_size.value}px;height:${ask_arrow_size.value}px;`;

            question_style.value = `color:${style.question_color || '#333'};font-size:${style.question_size || 13}px;line-height:1.5;`;
            answer_style.value = `color:${style.answer_color || '#999'};font-size:${style.answer_size || 12}px;line-height:1.5;`;
            q_tag_style.value = `color:${style.question_tag_color || '#ff6978'};`;
            a_tag_style.value = `color:${style.answer_tag_color || '#5b8ff9'};`;

            // 对齐评价：list 只写 gap；滑动卡片定宽，才能露出下一张
            const gap_raw = Number(style.item_gap);
            const item_gap = Number.isFinite(gap_raw) && gap_raw > 0 ? gap_raw : list_theme.value === '2' ? 12 : 10;
            let item_pad = style.item_padding;
            if (typeof item_pad === 'number') {
                const n = item_pad;
                item_pad = {
                    ...old_padding,
                    padding: n,
                    padding_top: n,
                    padding_bottom: n,
                    padding_left: n,
                    padding_right: n,
                };
            } else if (!item_pad || typeof item_pad !== 'object') {
                item_pad = {
                    ...old_padding,
                    padding: 12,
                    padding_top: 12,
                    padding_bottom: 12,
                    padding_left: 12,
                    padding_right: 12,
                };
            }
            const item_pad_css = padding_computer(item_pad);
            const is_card_like = list_theme.value === '1' || list_theme.value === '2';
            const item_bg = is_card_like ? style.item_bg || 'rgba(255, 255, 255, 1)' : '';
            const item_bg_css = item_bg ? `background:${item_bg};` : '';
            if (style.item_radius == null || typeof style.item_radius !== 'object') {
                let n = Number(style.item_radius);
                if (!Number.isFinite(n) || n <= 0) {
                    n = list_theme.value === '2' ? 12 : list_theme.value === '1' ? 10 : 0;
                }
                style.item_radius = qa_corner_radius(n);
            }
            const item_radius_css = is_card_like ? radius_computer(style.item_radius) : '';
            const sw = Number(style.slide_width) > 0 ? Number(style.slide_width) : 260;

            if (list_theme.value === '2') {
                // 与评价左右滑动一致：横向 flex + gap + 定宽卡片
                list_style.value = `gap:${item_gap}px;`;
                slide_item_style.value = `${item_bg_css}${item_radius_css}${item_pad_css}width:${sw}px;box-sizing:border-box;`;
                item_style.value = '';
                item_line_style.value = '';
            } else if (list_theme.value === '1') {
                // 与评价卡片列表一致：纵向 gap + 全宽白卡片
                list_style.value = `gap:${item_gap}px;`;
                item_style.value = `${item_bg_css}${item_radius_css}${item_pad_css}box-sizing:border-box;`;
                slide_item_style.value = '';
                item_line_style.value = '';
            } else {
                // 0 分割 / 3 底栏：对齐评价分割/时间列表——无卡片底、无圆角，仅分隔线
                list_style.value = '';
                slide_item_style.value = '';
                item_style.value = '';
                if (style.divider_color == null || style.divider_color === 'rgba(240, 240, 240, 1)' || style.divider_color === 'rgba(238, 238, 238, 1)') {
                    style.divider_color = 'rgba(247, 247, 247, 1)';
                }
                item_line_style.value = `${item_pad_css}box-sizing:border-box;border-bottom:1px solid ${style.divider_color || 'rgba(247, 247, 247, 1)'};`;
            }
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-qa {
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
.header-text {
    display: inline-block;
    vertical-align: middle;
}
.header-right {
    max-height: 100%;
}
.more-pill {
    display: inline-flex;
    align-items: center;
}
.body {
    width: 100%;
    box-sizing: border-box;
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
.list {
    width: 100%;
}
.list-scroll {
    width: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
}
/* 对齐评价：列表项默认撑满；滑动项不定宽 100%，由 inline width 控制以露出下一张 */
.qa-item {
    width: 100%;
    box-sizing: border-box;
}
.qa-item.slide {
    flex-shrink: 0;
    width: auto;
    box-sizing: border-box;
}
.qa-item.is-card {
    width: 100%;
}
.item-line:last-child {
    border-bottom: none !important;
}
.qa-tag {
    display: inline-block;
    margin-right: 6px;
    font-weight: bold;
}
.divider {
    height: 1px;
    width: 100%;
}
.footer {
    width: 100%;
    margin-top: 4px;
}
.ask-img {
    display: block;
}
.nowrap {
    white-space: nowrap;
}
.text-line-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
