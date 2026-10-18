<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div
                class="goods-qa flex-col"
                :class="['header-theme' + header_theme, 'list-theme' + list_theme]"
                :style="wrap_style"
            >
                <!-- 问答头部（独立风格 / 内边距 / 背景） -->
                <div v-if="show_header" class="header flex-row align-c jc-sb gap-8" :style="header_box_style">
                    <div class="flex-row align-c gap-6 oh">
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
                        :class="{ 'more-pill': header_theme === '0' }"
                        :style="header_right_style"
                    >
                        <span class="header-text">{{ header_right_text }}</span>
                        <icon name="arrow-right" :size="String(arrow_size)" :color="arrow_color_css"></icon>
                    </div>
                </div>

                <!-- 内容区（独立列表风格 / 内边距 / 背景） -->
                <div class="body flex-col" :style="body_style">
                    <!-- 左右滑动（对齐评价 list_theme=5：定宽白卡片 + gap，露出下一张） -->
                    <div v-if="list_theme === '2' && is_show('list')" class="list-scroll" :style="list_style">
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
                    <div v-else-if="is_show('list')" class="list flex-col" :style="list_style">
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

                    <!-- 底栏提问：对齐评价「时间列表」底部分割 + 入口 -->
                    <template v-if="list_theme === '3' && is_show('action')">
                        <div class="divider" :style="divider_style"></div>
                        <div class="footer flex-row align-c jc-c gap-2" :style="action_style">
                            <span>我要提问</span>
                            <icon name="arrow-right" :size="String(arrow_size)" :color="action_color_css"></icon>
                        </div>
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, margin_computer } from '@/utils';
import { old_margin, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_qa_field_show, normalize_goods_qa_content } from '@/config/const/goods-qa';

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
const use_line = computed(() => list_theme.value === '0' || list_theme.value === '3');
const title_text = computed(() => (header_theme.value === '1' ? '商品问答' : '问答'));
const display_list = computed(() => {
    const list = mock.list;
    if (list_theme.value === '2' || list_theme.value === '3') return list;
    return list.slice(0, 2);
});
/** 胶囊入口始终展示右侧；色条标题按「查看全部」字段 */
const show_header_right = computed(() => {
    if (header_theme.value === '0') return true;
    return is_show('more');
});
const header_right_text = computed(() => (header_theme.value === '0' ? '去提问' : '查看全部'));
const header_right_style = computed(() =>
    header_theme.value === '0' ? more_pill_style.value : more_style.value
);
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
            header_theme.value = String(content.header_theme ?? '0');
            list_theme.value = String(content.list_theme ?? '0');
            // 色条标题：仅展示层保证竖线；不写回 content，避免 deep watch 递归
            let bar_show = String(content.title_bar_show ?? '1') === '1' ? '1' : '0';
            let bar_type = content.title_bar_type === 'img-icon' ? 'img-icon' : 'line';
            if (header_theme.value === '1') {
                bar_show = '1';
                const has_img = Array.isArray(content.title_bar_img) && content.title_bar_img.length > 0;
                if (bar_type === 'img-icon' && !has_img && !content.title_bar_icon) {
                    bar_type = 'line';
                }
            }
            title_bar_show.value = bar_show;
            title_bar_type.value = bar_type;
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
            const radius = style.content_radius ?? 0;
            const header_gap = Number(style.header_gap);
            const gap_val = Number.isFinite(header_gap) ? header_gap : 0;
            wrap_style.value = `border-radius:${radius}px;overflow:hidden;gap:${gap_val}px;`;

            const header_pad =
                style.header_padding && typeof style.header_padding === 'object'
                    ? style.header_padding
                    : {
                          ...old_padding,
                          padding: 12,
                          padding_top: 12,
                          padding_bottom: 12,
                          padding_left: 0,
                          padding_right: 0,
                      };
            const header_bg_css = style.header_bg ? `background:${style.header_bg};` : '';
            header_box_style.value = `${header_bg_css}${padding_computer(header_pad)}box-sizing:border-box;`;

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
            const body_gap = list_theme.value === '3' ? 0 : 12;
            const body_margin =
                style.content_margin && typeof style.content_margin === 'object'
                    ? style.content_margin
                    : { ...old_margin };
            body_style.value = `${bg}${bg_img}${margin_computer(body_margin)}${padding_computer(body_pad)}box-sizing:border-box;gap:${body_gap}px;`;

            const title_size = Number(style.title_size) || 15;
            const bar_size = Number(style.title_bar_size) || 14;
            title_bar_size.value = bar_size;
            title_bar_icon_color.value = style.title_bar_icon_color || style.title_bar_color || 'rgba(255,105,120,1)';
            const bar_h = Math.max(bar_size, Math.round(title_size * 0.9), 14);
            title_bar_style.value = `background:${style.title_bar_color || 'rgba(255,105,120,1)'};width:3px;height:${bar_h}px;border-radius:2px;`;
            title_bar_img_style.value = `width:${bar_size}px;height:${bar_size}px;`;
            title_bar_img_error_style.value = `width:${Math.max(8, Math.round(bar_size * 0.6))}px;`;

            // 按头部风格区分右侧视觉（避免上一风格残留色）
            const ht = header_theme.value;
            const more_size = Number(style.more_size) || 12;
            const accent = 'rgba(255, 77, 79, 1)';
            const muted = 'rgba(153, 153, 153, 1)';
            let more_color = style.more_color || '';
            let arrow_color = style.arrow_color || '';
            if (ht === '0') {
                // 胶囊入口：红色「去提问」
                if (!more_color || more_color === muted) more_color = accent;
                if (!arrow_color || arrow_color === muted) arrow_color = accent;
            } else {
                // 色条标题：弱化右侧
                more_color = more_color || muted;
                arrow_color = arrow_color || more_color;
            }

            const header_line = Math.max(title_size, more_size, 20);
            title_style.value = `color:${style.title_color || '#333'};font-size:${title_size}px;font-weight:${style.title_weight || 'bold'};line-height:${header_line}px;`;
            count_style.value = `color:${style.count_color || '#999'};font-size:${style.count_size || 12}px;line-height:${header_line}px;`;
            more_style.value = `color:${more_color};font-size:${more_size}px;line-height:${header_line}px;`;
            more_pill_style.value = `background:${style.more_pill_bg || 'rgba(255,240,240,1)'};border:1px solid ${style.more_pill_border || 'rgba(255,105,120,0.45)'};color:${more_color};font-size:${more_size}px;border-radius:20px;padding:0 10px;height:${header_line}px;line-height:${header_line}px;box-sizing:border-box;`;

            divider_style.value = `background:${style.divider_color || '#eee'};`;
            action_color_css.value = style.action_color || '#666';
            action_style.value = `color:${action_color_css.value};font-size:${style.action_size || 13}px;`;
            arrow_size.value = Number(style.arrow_size) || 12;
            arrow_color_css.value = arrow_color || more_color || '#999';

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
            const item_radius = is_card_like
                ? Number(style.item_radius) > 0
                    ? Number(style.item_radius)
                    : list_theme.value === '2'
                      ? 12
                      : 10
                : 0;
            const item_radius_css = item_radius > 0 ? `border-radius:${item_radius}px;` : '';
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
                item_line_style.value = `${item_pad_css}box-sizing:border-box;border-bottom:1px solid ${style.divider_color || '#f0f0f0'};`;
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
    min-height: 20px;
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
    overflow: hidden;
    align-self: center;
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
    padding-top: 12px;
    padding-bottom: 2px;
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
