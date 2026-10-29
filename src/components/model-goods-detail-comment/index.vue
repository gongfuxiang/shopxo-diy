<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div
                class="goods-comment flex-col"
                :class="['header-theme' + header_theme, 'list-theme' + list_theme]"
                :style="wrap_style"
            >
                <!-- 评价头部（独立风格 / 内边距 / 背景）；头部概览挂在标题区下 -->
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
                            :class="{ 'rate-pill': (header_theme === '0' || header_theme === '2') && is_show('rate') }"
                            :style="header_right_style"
                        >
                            <span v-if="header_right_text" class="header-text">{{ header_right_text }}</span>
                            <icon name="arrow-right" :size="String(arrow_size)" :color="arrow_color_css"></icon>
                        </div>
                    </div>
                    <div
                        v-if="show_score_panel"
                        class="score-panel flex-row align-c gap-12"
                        :style="score_panel_style"
                    >
                        <div class="flex-col align-c gap-2 flex-shrink">
                            <div class="score-num" :style="score_num_style">{{ mock.score_avg }}</div>
                            <div v-if="is_show('score')" class="stars flex-row align-c gap-2">
                                <span v-for="s in 5" :key="s" class="star" :style="s <= Number(mock.score_avg) ? star_active_style : star_inactive_style">★</span>
                            </div>
                        </div>
                        <div v-if="is_show('rate') || is_show('count')" class="flex-1 oh">
                            <div v-if="is_show('rate')" class="text-line-1" :style="rate_style">{{ score_rate_text }}</div>
                            <div v-if="is_show('count')" class="mt-4 text-line-1" :style="count_style">共 {{ mock.count }} 条评价</div>
                        </div>
                    </div>
                </div>

                <!-- 内容区（独立列表风格 / 内边距 / 背景） -->
                <div class="body flex-col" :style="body_style">
                    <!-- 左右滑动 -->
                    <div v-if="show_list && list_theme === '5'" class="list-scroll" :style="list_style">
                        <div
                            v-for="(item, index) in display_list"
                            :key="index"
                            class="item slide flex-col gap-8"
                            :style="slide_item_style"
                        >
                            <comment-user
                                v-if="show_user"
                                :item="item"
                                layout="stack"
                                :show-avatar="is_show('avatar')"
                                :show-nickname="is_show('nickname')"
                                :show-score="is_show('score')"
                                :avatar-img="avatar_img"
                                :avatar-box-style="avatar_box_style"
                                :avatar-error-style="avatar_error_style"
                                :nickname-style="nickname_style"
                                :star-active-style="star_active_style"
                                :star-inactive-style="star_inactive_style"
                            />
                            <div v-if="is_show('content')" class="text-line-2" :style="content_style">{{ item.content }}</div>
                            <comment-imgs
                                v-if="is_show('images')"
                                :item="item"
                                :goods-img="goods_img"
                                :imgs-wrap-style="imgs_wrap_style"
                                :img-box-style="img_box_style"
                                :img-error-style="img_error_style"
                                :more-mask-style="more_mask_style"
                            />
                        </div>
                    </div>

                    <!-- 评价列表 -->
                    <div v-else-if="show_list" class="list flex-col" :style="list_style">
                        <div
                            v-for="(item, index) in display_list"
                            :key="index"
                            class="item flex-col"
                            :class="{ 'item-line': use_line, 'gap-8': list_theme === '0', 'gap-6': list_theme !== '0' }"
                            :style="use_line ? item_line_style : item_style"
                        >
                            <comment-user
                                v-if="show_user || (list_theme === '4' && is_show('time')) || (list_theme === '3' && is_show('content'))"
                                :item="item"
                                :layout="user_layout"
                                :score-right="list_theme === '2'"
                                :show-avatar="is_show('avatar')"
                                :show-nickname="is_show('nickname')"
                                :show-score="is_show('score')"
                                :show-content="list_theme === '3' && is_show('content')"
                                :show-time="list_theme === '4' && is_show('time')"
                                :avatar-img="avatar_img"
                                :avatar-box-style="avatar_box_style"
                                :avatar-error-style="avatar_error_style"
                                :nickname-style="nickname_style"
                                :star-active-style="star_active_style"
                                :star-inactive-style="star_inactive_style"
                                :content-style="content_style"
                                :time-style="time_style"
                            />
                            <div
                                v-if="is_show('content') && list_theme !== '3'"
                                class="text-line-2"
                                :style="`${content_style};${list_theme === '4' ? content_indent_style : ''}`"
                            >
                                {{ item.content }}
                            </div>
                            <div v-if="is_show('images')" :style="list_theme === '4' ? content_indent_style : ''">
                                <comment-imgs
                                    :item="item"
                                    :goods-img="goods_img"
                                    :imgs-wrap-style="imgs_wrap_style"
                                    :img-box-style="img_box_style"
                                    :img-error-style="img_error_style"
                                    :more-mask-style="more_mask_style"
                                />
                            </div>
                        </div>
                    </div>
                    <div v-if="show_review" class="footer flex-row align-c jc-c gap-2" :style="action_style">
                        <span>{{ review_text }}</span>
                        <image-empty
                            v-if="review_img"
                            v-model="review_img"
                            fit="contain"
                            class="review-img flex-shrink"
                            :style="review_img_style"
                        ></image-empty>
                        <icon v-else-if="review_icon" :name="review_icon" :size="String(review_arrow_size)" :color="review_arrow_color"></icon>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, margin_computer, radius_computer } from '@/utils';
import { old_margin, old_padding, old_radius, ensure_module_outer_padding } from '@/utils/common';
import { goods_comment_field_show, normalize_goods_comment_themes, comment_rate_box_defaults, comment_corner_radius } from '@/config/const/goods-detail-comment';
import CommentUser from './components/comment-user.vue';
import CommentImgs from './components/comment-imgs.vue';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览 mock，真实数据由后台接口下发 */
const mock_base = {
    score_avg: '4.9',
    list_with_img: [
        {
            nickname: '用户昵称',
            score: 4,
            time: '10-10 10:13',
            content: '这个商品真的很不错，物流也很快，包装完好，强烈推荐给大家...',
            img_count: 5,
            more: 1,
        },
        {
            nickname: '用户昵称',
            score: 5,
            time: '10-09 18:22',
            content: '质量还可以，整体满意，下次还会回购。',
            img_count: 2,
            more: 0,
        },
        {
            nickname: '小***米',
            score: 3,
            time: '10-08 09:40',
            content: '颜色和图片一致，手感也不错，推荐购买。',
            img_count: 3,
            more: 0,
        },
    ],
    list_text: [
        {
            nickname: '匿名',
            score: 4,
            time: '10-10 10:13',
            content: '按行计算、一行为一条评价内容、每行内容不要超过200个字符',
            img_count: 0,
            more: 0,
        },
        {
            nickname: '微***户',
            score: 5,
            time: '10-10 10:13',
            content: '按行计算、一行为一条评价内容、每行内容不要超过200个字符',
            img_count: 0,
            more: 0,
        },
        {
            nickname: '微***户',
            score: 3,
            time: '10-10 10:13',
            content: '按行计算、一行为一条评价内容、每行内容不要超过200个字符',
            img_count: 0,
            more: 0,
        },
    ],
};

const avatar_img = ref<any>({});
const goods_img = ref<any>({});

const header_theme = ref('0');
const list_theme = ref('0');
const score_panel_show = ref('1');
const title_bar_show = ref('1');
const title_bar_type = ref('line');
const title_bar_img = ref<any>(null);
const title_bar_icon = ref('');
const title_bar_size = ref(14);
const title_bar_icon_color = ref('rgba(255, 105, 120, 1)');
const title_bar_img_style = ref('');
const title_bar_img_error_style = ref('width:60%;');
const field_show = ref<string[]>([...goods_comment_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const wrap_style = ref('');
const header_box_style = ref('');
const body_style = ref('');
const title_style = ref('');
const count_style = ref('');
const rate_style = ref('');
const arrow_color_css = ref('rgba(255, 77, 79, 1)');
const arrow_size = ref(12);
const list_style = ref('');
const item_style = ref('');
const item_line_style = ref('');
const nickname_style = ref('');
const content_style = ref('');
const star_active_style = ref('');
const star_inactive_style = ref('');
const avatar_box_style = ref('');
const avatar_error_style = ref('width:60%;');
const img_box_style = ref('');
const img_error_style = ref('width:50%;');
const imgs_wrap_style = ref('');
const more_mask_style = ref('');
const score_panel_style = ref('');
const score_num_style = ref('');
const rate_pill_style = ref('');
const title_bar_style = ref('');
const time_style = ref('');
const action_style = ref('');
const action_color_css = ref('rgba(153, 153, 153, 1)');
const review_show = ref('1');
const review_text = ref('我要评价');
const review_icon = ref('arrow-right');
const review_img = ref<any>(null);
const review_img_style = ref('');
const review_arrow_size = ref(12);
const review_arrow_color = ref('rgba(153, 153, 153, 1)');
const content_indent_style = ref('');
const divider_style = ref('');
const slide_item_style = ref('');

const is_show = (key: string) => field_show.value.includes(key);
const show_user = computed(() => is_show('avatar') || is_show('nickname') || is_show('score'));
const show_list = computed(
    () =>
        is_show('avatar') ||
        is_show('nickname') ||
        is_show('score') ||
        is_show('time') ||
        is_show('content') ||
        is_show('images')
);
const use_line = computed(() => list_theme.value === '1' || list_theme.value === '4');
const user_layout = computed(() => {
    if (list_theme.value === '0' || list_theme.value === '5') return 'stack';
    if (list_theme.value === '3') return 'content';
    if (list_theme.value === '4') return 'time';
    return 'inline';
});
const title_text = ref('商品评价');
const right_text = ref('好评率');
const header_align = ref('left');
const mock = computed(() => {
    if (list_theme.value === '4') {
        return { count: '504', rate: '60%', score_avg: mock_base.score_avg, list: mock_base.list_text };
    }
    return { count: '2.3k', rate: '99.0%', score_avg: mock_base.score_avg, list: mock_base.list_with_img };
});
const display_list = computed(() => {
    const list = mock.value.list;
    if (list_theme.value === '4' || list_theme.value === '5') return list;
    return list.slice(0, 2);
});
const show_header_right = computed(() => {
    if (header_theme.value === '1') return true;
    return is_show('rate');
});
const header_right_text = computed(() => {
    const label = right_text.value;
    if (header_theme.value === '1') return label;
    if (!label) return mock.value.rate;
    return `${mock.value.rate} ${label}`;
});
const score_rate_text = computed(() => {
    const label = header_theme.value === '1' ? '好评率' : right_text.value;
    return label ? `${mock.value.rate} ${label}` : mock.value.rate;
});
const header_right_style = computed(() =>
    (header_theme.value === '0' || header_theme.value === '2') && is_show('rate') ? rate_pill_style.value : rate_style.value
);
/** 头部概览：挂在标题区，可由开关关闭（内部星星/好评率仍跟 field_show） */
const show_score_panel = computed(() => list_theme.value === '2' && score_panel_show.value === '1');
/** 标题左侧装饰：竖线 / 图片图标 */
const show_title_bar = computed(() => title_bar_show.value === '1');
const show_header_left = computed(
    () => show_title_bar.value || is_show('title') || is_show('count')
);
const show_header_row = computed(() => show_header_left.value || show_header_right.value);
const show_header = computed(() => show_header_row.value || show_score_panel.value);
const show_review = computed(() => review_show.value === '1' && review_text.value !== '');

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            normalize_goods_comment_themes(content);
            header_theme.value = ['0', '1', '2'].includes(String(content.header_theme ?? '0')) ? String(content.header_theme) : '0';
            list_theme.value = String(content.list_theme ?? '0');
            score_panel_show.value = String(content.score_panel_show ?? '1') === '0' ? '0' : '1';
            title_text.value = content.title_text == null ? '商品评价' : String(content.title_text);
            right_text.value = content.right_text == null ? (header_theme.value === '1' ? '查看全部' : '好评率') : String(content.right_text);
            header_align.value = ['left', 'center', 'right'].includes(String(content.header_align)) ? String(content.header_align) : 'left';
            review_show.value = String(content.review_show) === '0' ? '0' : '1';
            review_text.value = content.review_text == null ? '我要评价' : String(content.review_text);
            review_icon.value = content.review_icon == null ? 'arrow-right' : String(content.review_icon);
            review_img.value = Array.isArray(content.review_img) && content.review_img.length > 0 ? content.review_img[0] : null;
            title_bar_show.value = String(content.title_bar_show ?? '1') === '0' ? '0' : '1';
            title_bar_type.value = content.title_bar_type === 'img-icon' ? 'img-icon' : 'line';
            title_bar_icon.value = String(content.title_bar_icon || '');
            title_bar_img.value =
                Array.isArray(content.title_bar_img) && content.title_bar_img.length > 0 ? content.title_bar_img[0] : null;
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_comment_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...goods_comment_field_show] : filtered;
            } else {
                field_show.value = [...goods_comment_field_show];
            }
        }
        if (style) {
            const common_view =
                style.common_style && typeof style.common_style === 'object'
                    ? ensure_module_outer_padding(style.common_style, 10)
                    : style.common_style;
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            if (style.content_radius == null || typeof style.content_radius !== 'object') {
                const n = Number(style.content_radius);
                style.content_radius = comment_corner_radius(Number.isFinite(n) ? n : 0);
            }
            if (style.title_spacing_unify_ready !== true) {
                if (style.header_padding && typeof style.header_padding === 'object') {
                    const hb = Number(style.header_padding.padding_bottom);
                    if (hb === 12 || hb === 4) {
                        style.header_padding.padding_bottom = 0;
                    }
                }
                if (style.content_padding && typeof style.content_padding === 'object') {
                    const ct = Number(style.content_padding.padding_top);
                    if (ct === 10 || ct === 4) {
                        style.content_padding.padding_top = 0;
                    }
                }
                if (!Number.isFinite(Number(style.header_gap)) || Number(style.header_gap) === 0) {
                    style.header_gap = 8;
                }
                style.title_spacing_unify_ready = true;
                style.header_content_gap_ready = true;
            }
            const header_gap = Number(style.header_gap);
            const gap_val = Number.isFinite(header_gap) ? header_gap : 8;
            wrap_style.value = `${radius_computer(style.content_radius)}overflow:hidden;gap:${gap_val}px;`;

            const header_pad =
                style.header_padding && typeof style.header_padding === 'object'
                    ? { ...style.header_padding }
                    : {
                          ...old_padding,
                          padding: 0,
                          padding_top: 0,
                          padding_bottom: 0,
                          padding_left: 0,
                          padding_right: 0,
                      };
            if (!Array.isArray(style.header_color_list)) {
                style.header_color_list = style.header_bg
                    ? [{ color: style.header_bg, color_percentage: undefined }]
                    : [{ color: '', color_percentage: undefined }];
            }
            if (style.header_direction == null) {
                style.header_direction = '90deg';
            }
            const header_colors = style.header_color_list || [];
            const has_header_bg = Array.isArray(header_colors) && header_colors.some((c: color_list) => !!c?.color);
            const header_gradient = has_header_bg
                ? gradient_computer({
                      color_list: header_colors,
                      direction: style.header_direction || '90deg',
                  })
                : '';
            const header_img = background_computer({
                background_img: style.header_background_img || [],
                background_img_style: style.header_background_img_style || '2',
            });
            const header_radius = style.header_radius && typeof style.header_radius === 'object' ? style.header_radius : { ...old_radius };
            header_box_style.value = `${header_gradient}${header_img}${radius_computer(header_radius)}${padding_computer(header_pad)}overflow:hidden;box-sizing:border-box;`;

            const body_pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? { ...style.content_padding }
                    : {
                          ...old_padding,
                          padding: 0,
                          padding_top: 0,
                          padding_bottom: 14,
                          padding_left: 0,
                          padding_right: 0,
                      };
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
            const body_margin =
                style.content_margin && typeof style.content_margin === 'object'
                    ? style.content_margin
                    : { ...old_margin };
            body_style.value = `${bg}${bg_img}${margin_computer(body_margin)}${padding_computer(body_pad)}box-sizing:border-box;gap:12px;`;

            const title_size = Number(style.title_size) || 15;
            const rate_size = Number(style.rate_size) || 12;
            /** 各头部风格统一内容行高，避免胶囊等撑高 */
            const header_line = Math.max(title_size, rate_size, 20);
            title_style.value = `color:${style.title_color || '#333'};font-size:${title_size}px;font-weight:${style.title_weight || 'bold'};line-height:${header_line}px;`;
            count_style.value = `color:${style.count_color || '#999'};font-size:${style.count_size || 12}px;line-height:${header_line}px;`;
            const red = 'rgba(255, 77, 79, 1)';
            const gray = 'rgba(153, 153, 153, 1)';
            if (header_theme.value === '0' && style.rate_gray_ready !== true) {
                if (!style.rate_color || style.rate_color === red) {
                    style.rate_color = gray;
                }
                if (!style.arrow_color || style.arrow_color === red) {
                    style.arrow_color = gray;
                }
                style.rate_gray_ready = true;
            }
            const rate_fallback = header_theme.value === '2' ? red : gray;
            rate_style.value = `color:${style.rate_color || rate_fallback};font-size:${rate_size}px;line-height:${header_line}px;`;
            const rate_on = header_theme.value === '0' || header_theme.value === '2';
            if (rate_on && style.rate_box_ready !== true) {
                const box = comment_rate_box_defaults(header_theme.value === '2');
                if (!style.rate_radius || typeof style.rate_radius !== 'object') {
                    style.rate_radius = box.rate_radius;
                }
                if (!style.rate_padding || typeof style.rate_padding !== 'object') {
                    style.rate_padding = box.rate_padding;
                }
                if (header_theme.value === '0' && (!style.rate_pill_bg || style.rate_pill_bg === 'rgba(255, 240, 240, 1)')) {
                    style.rate_pill_bg = '';
                }
                if (header_theme.value === '2' && !style.rate_pill_bg) {
                    style.rate_pill_bg = 'rgba(255, 240, 240, 1)';
                }
                style.rate_box_ready = true;
            }
            const rate_box = comment_rate_box_defaults(header_theme.value === '2');
            const rate_radius = style.rate_radius && typeof style.rate_radius === 'object' ? style.rate_radius : rate_box.rate_radius;
            const rate_pad = style.rate_padding && typeof style.rate_padding === 'object' ? style.rate_padding : rate_box.rate_padding;
            const rate_bg = style.rate_pill_bg ? `background:${style.rate_pill_bg};` : '';
            rate_pill_style.value = `${rate_bg}color:${style.rate_color || rate_fallback};font-size:${rate_size}px;line-height:${header_line}px;${radius_computer(rate_radius)}${padding_computer(rate_pad)}box-sizing:border-box;`;
            arrow_color_css.value = style.arrow_color || style.rate_color || rate_fallback;
            arrow_size.value = Number(style.arrow_size) || 12;

            const gap = Number(style.item_gap);
            if (list_theme.value === '2' && style.list_block_radius_ready !== true) {
                if (style.item_radius == null || Number(style.item_radius) === 0) {
                    style.item_radius = 10;
                }
                if (!style.item_bg) {
                    style.item_bg = 'rgba(255, 255, 255, 1)';
                }
                const content_colors = style.content_color_list;
                const only_white =
                    Array.isArray(content_colors) &&
                    content_colors.length === 1 &&
                    (content_colors[0]?.color === 'rgba(255, 255, 255, 1)' || content_colors[0]?.color === 'rgba(255,255,255,1)');
                if (only_white) {
                    style.content_color_list = [{ color: '', color_percentage: undefined }];
                }
                const pad = style.item_padding;
                const sides =
                    pad && typeof pad === 'object' ? [pad.padding_top, pad.padding_bottom, pad.padding_left, pad.padding_right] : [];
                if (!pad || typeof pad !== 'object' || sides.every((n: unknown) => !Number(n))) {
                    style.item_padding = {
                        ...old_padding,
                        padding: 12,
                        padding_top: 12,
                        padding_bottom: 12,
                        padding_left: 12,
                        padding_right: 12,
                    };
                }
                style.list_block_radius_ready = true;
            }
            if ((list_theme.value === '1' || list_theme.value === '4') && style.line_shell_ready !== true) {
                if (style.item_radius == null || Number(style.item_radius) === 0) {
                    style.item_radius = 10;
                }
                if (!style.item_bg) {
                    style.item_bg = 'rgba(255, 255, 255, 1)';
                }
                const content_colors = style.content_color_list;
                const only_white =
                    Array.isArray(content_colors) &&
                    content_colors.length === 1 &&
                    (content_colors[0]?.color === 'rgba(255, 255, 255, 1)' || content_colors[0]?.color === 'rgba(255,255,255,1)');
                if (only_white) {
                    style.content_color_list = [{ color: '', color_percentage: undefined }];
                }
                if (!Number.isFinite(gap) || gap === 10) {
                    style.item_gap = 0;
                }
                style.line_shell_ready = true;
            }
            if (list_theme.value === '3' && style.compact_gap_ready !== true) {
                const compact_gap = Number(style.item_gap);
                if (!Number.isFinite(compact_gap) || compact_gap === 0) {
                    style.item_gap = 8;
                }
                style.compact_gap_ready = true;
            }
            const item_gap_now = Number(style.item_gap);
            const item_gap = Number.isFinite(item_gap_now) ? item_gap_now : 10;
            const sw = Number(style.slide_width) || 260;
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
            if (style.item_radius == null || typeof style.item_radius !== 'object') {
                let n = Number(style.item_radius);
                if (!Number.isFinite(n)) n = list_theme.value === '5' ? 12 : 10;
                style.item_radius = comment_corner_radius(n);
            }
            const item_bg_css = style.item_bg ? `background:${style.item_bg};` : '';
            const item_radius_css = radius_computer(style.item_radius);
            const line_block = list_theme.value === '1' || list_theme.value === '4';
            if (list_theme.value === '5') {
                list_style.value = `gap:${item_gap}px;`;
                slide_item_style.value = `${item_bg_css}${item_radius_css}${item_pad_css}width:${sw}px;box-sizing:border-box;`;
            } else if (line_block) {
                const shell_bg = style.item_bg || 'rgba(255, 255, 255, 1)';
                list_style.value = `background:${shell_bg};${item_radius_css}overflow:hidden;`;
                slide_item_style.value = '';
            } else {
                list_style.value = `gap:${item_gap}px;`;
                slide_item_style.value = '';
            }
            item_style.value = `${item_bg_css}${item_radius_css}${item_pad_css}box-sizing:border-box;`;
            if (style.divider_color == null || style.divider_color === 'rgba(240, 240, 240, 1)' || style.divider_color === 'rgba(238, 238, 238, 1)') {
                style.divider_color = 'rgba(247, 247, 247, 1)';
            }
            item_line_style.value = `${item_pad_css}box-sizing:border-box;border-bottom:1px solid ${style.divider_color || 'rgba(247, 247, 247, 1)'};`;

            nickname_style.value = `color:${style.nickname_color || '#333'};font-size:${style.nickname_size || 13}px;`;
            content_style.value = `color:${style.content_text_color || '#333'};font-size:${style.content_text_size || 13}px;line-height:1.5;`;

            const star_s = Number(style.star_size) || 12;
            star_active_style.value = `color:${style.star_active_color || '#ff4d4f'};font-size:${star_s}px;`;
            star_inactive_style.value = `color:${style.star_inactive_color || '#dcdcdc'};font-size:${star_s}px;`;

            const av = Number(style.avatar_size) || 32;
            avatar_box_style.value = `width:${av}px;height:${av}px;border-radius:50%;overflow:hidden;`;
            avatar_error_style.value = `width:${Math.max(12, Math.round(av * 0.5))}px;`;

            const isz = Number(style.img_size) || 64;
            const ir = style.img_radius ?? 6;
            const ig = Number(style.img_gap) || 6;
            imgs_wrap_style.value = `gap:${ig}px;`;
            img_box_style.value = `width:${isz}px;height:${isz}px;border-radius:${ir}px;overflow:hidden;`;
            img_error_style.value = `width:${Math.max(14, Math.round(isz * 0.4))}px;`;
            more_mask_style.value = `background:${style.more_mask_color || 'rgba(0,0,0,0.45)'};color:${style.more_text_color || '#fff'};`;

            score_panel_style.value = `background:${style.score_panel_bg || 'rgba(255,245,245,1)'};${radius_computer(style.item_radius)}padding:12px;margin-top:10px;box-sizing:border-box;`;
            score_num_style.value = `color:${style.score_num_color || '#ff4d4f'};font-size:${style.score_num_size || 28}px;font-weight:bold;line-height:1;`;

            const bar_size = Number(style.title_bar_size) || 14;
            title_bar_size.value = bar_size;
            title_bar_icon_color.value = style.title_bar_icon_color || style.title_bar_color || 'rgba(255,105,120,1)';
            const bar_c1 = style.title_bar_color || 'rgba(255,105,120,1)';
            const bar_c2 = style.title_bar_color_end || '';
            const bar_bg = bar_c2 ? `linear-gradient(180deg, ${bar_c1}, ${bar_c2})` : bar_c1;
            title_bar_style.value = `background:${bar_bg};height:${Math.max(bar_size, Math.round(title_size * 0.9))}px;`;
            title_bar_img_style.value = `height:${bar_size}px;width:auto;max-width:100%;`;
            title_bar_img_error_style.value = `width:${Math.max(8, Math.round(bar_size * 0.6))}px;`;
            time_style.value = `color:${style.time_color || '#999'};font-size:${style.time_size || 11}px;`;
            if (!style.review_padding || typeof style.review_padding !== 'object') {
                style.review_padding = { ...old_padding };
            }
            if (!style.review_radius || typeof style.review_radius !== 'object') {
                style.review_radius = comment_corner_radius(0);
            }
            action_color_css.value = style.action_color || 'rgba(153, 153, 153, 1)';
            const review_bg = style.review_bg ? `background:${style.review_bg};` : '';
            const review_width = style.review_width === 'auto' ? 'width:fit-content;max-width:100%;align-self:center;' : 'width:100%;';
            action_style.value = `${review_bg}${review_width}color:${action_color_css.value};font-size:${style.action_size || 13}px;${radius_computer(style.review_radius)}${padding_computer(style.review_padding)}box-sizing:border-box;`;
            review_arrow_size.value = Number(style.review_arrow_size) || 12;
            review_arrow_color.value = style.review_arrow_color || action_color_css.value;
            review_img_style.value = `width:${review_arrow_size.value}px;height:${review_arrow_size.value}px;`;
            divider_style.value = `background:${style.divider_color || 'rgba(247, 247, 247, 1)'};`;
            const indent = is_show('avatar') ? av + 8 : 0;
            content_indent_style.value = indent > 0 ? `padding-left:${indent}px;` : '';
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-comment {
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
.score-panel {
    width: 100%;
    box-sizing: border-box;
}
.header-text {
    display: inline-block;
    vertical-align: middle;
}
.header-right {
    max-height: 100%;
}
.body {
    align-self: stretch;
    width: auto;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
}
.list {
    width: 100%;
    min-width: 0;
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
.item {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
}
.slide {
    flex-shrink: 0;
    width: auto;
    box-sizing: border-box;
}
.item-line:last-child {
    border-bottom: none !important;
}
.star {
    line-height: 1;
}
.score-num {
    letter-spacing: -0.5px;
}
.rate-pill {
    display: inline-flex;
    align-items: center;
}
.title-bar {
    width: 3px;
    border-radius: 2px;
    align-self: center;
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
.divider {
    height: 1px;
    width: 100%;
}
.footer {
    width: 100%;
    margin-top: 4px;
}
.review-img {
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
.mt-4 {
    margin-top: 4px;
}
</style>
