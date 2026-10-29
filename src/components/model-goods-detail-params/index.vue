<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-service flex-col" :class="'theme' + theme" :style="wrap_style">
                <!-- 标题在白块外，对齐评价 / 问答 -->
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
                        <span v-if="title_show === '1' && title_text" class="fw-b flex-shrink" :style="title_style">{{ title_text }}</span>
                    </div>
                </div>
                <div class="content-card" :style="card_style">
                    <div v-if="theme === '0'" class="row flex-row align-c" :style="row_style">
                        <div class="flex-1 oh text-line-1" :style="value_style">{{ mock.params_text }}</div>
                        <icon class="flex-shrink" name="arrow-right" :size="String(arrow_size)" :color="arrow_color_css"></icon>
                    </div>
                    <div v-else class="param-list flex-col" :style="list_gap_style">
                        <div v-for="(item, index) in display_params" :key="index" class="row flex-row align-start" :style="row_style">
                            <div class="label flex-shrink" :style="label_style">{{ item.name }}</div>
                            <div class="flex-1" :style="value_style">{{ item.value }}</div>
                        </div>
                        <div v-if="show_more" class="more flex-row align-c jc-c gap-2" :style="more_style">
                            <span>{{ more_text }}</span>
                            <image-empty
                                v-if="more_img"
                                v-model="more_img"
                                fit="contain"
                                class="more-img flex-shrink"
                                :style="more_img_style"
                            ></image-empty>
                            <icon v-else-if="more_icon" :name="more_icon" :size="String(more_arrow_size)" :color="more_arrow_color"></icon>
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
import { normalize_goods_service_content } from '@/config/const/goods-detail-params';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览 mock，真实数据由后台接口下发 */
const mock = {
    params_text: '充绒量85% · 聚酯纤维面料',
    params: [
        { name: '品牌', value: '美的' },
        { name: '材质', value: '食品级304不锈钢' },
        { name: '容量', value: '1.5L' },
        { name: '功率', value: '1500W' },
        { name: '产地', value: '中国' },
        { name: '重量', value: '1.2kg' },
    ],
};

const theme = ref('0');
const style_container = ref('');
const style_img_container = ref('');
const wrap_style = ref('');
const card_style = ref('');
const row_style = ref('');
const list_gap_style = ref('');
const label_style = ref('');
const value_style = ref('');
const arrow_color_css = ref('rgba(204, 204, 204, 1)');
const arrow_size = ref(12);
const title_text = ref('商品参数');
const title_show = ref('1');
const header_align = ref('left');
const title_bar_show = ref('1');
const title_bar_type = ref('line');
const title_bar_img = ref<any>(null);
const title_bar_icon = ref('');
const title_bar_size = ref(14);
const title_bar_icon_color = ref('rgba(255, 77, 99, 1)');
const title_bar_img_style = ref('');
const title_bar_img_error_style = ref('width:60%;');
const header_box_style = ref('');
const title_bar_style = ref('');
const title_style = ref('');
const more_style = ref('');
const more_text = ref('查看全部');
const more_icon = ref('arrow-right');
const more_img = ref<any>(null);
const more_img_style = ref('');
const more_arrow_color = ref('rgba(153, 153, 153, 1)');
const more_arrow_size = ref(12);
const limit_show = ref('1');
const limit_count = ref(3);

const display_params = computed(() => {
    if (theme.value !== '1' || limit_show.value !== '1') {
        return mock.params;
    }
    const count = Math.max(1, Number(limit_count.value) || 3);
    return mock.params.slice(0, count);
});
const show_more = computed(() => theme.value === '1' && limit_show.value === '1' && more_text.value !== '');

const show_title_bar = computed(() => title_bar_show.value === '1');
const show_header = computed(() => show_title_bar.value || title_show.value === '1');

const align_justify = (align: string) => {
    if (align === 'center') return 'center';
    if (align === 'right') return 'flex-end';
    return 'flex-start';
};

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            normalize_goods_service_content(content);
            theme.value = content.theme === '1' ? '1' : '0';
            title_text.value = content.title_text == null ? '商品参数' : String(content.title_text);
            title_show.value = String(content.title_show ?? '1') === '0' ? '0' : '1';
            header_align.value = ['left', 'center', 'right'].includes(String(content.header_align)) ? String(content.header_align) : 'left';
            title_bar_show.value = String(content.title_bar_show ?? '1') === '0' ? '0' : '1';
            title_bar_type.value = content.title_bar_type === 'img-icon' ? 'img-icon' : 'line';
            title_bar_icon.value = String(content.title_bar_icon || '');
            title_bar_img.value = Array.isArray(content.title_bar_img) && content.title_bar_img.length > 0 ? content.title_bar_img[0] : null;
            limit_show.value = String(content.limit_show ?? '1') === '0' ? '0' : '1';
            const limit_n = Number(content.limit_count);
            limit_count.value = Number.isFinite(limit_n) && limit_n >= 1 ? limit_n : 3;
            more_text.value = content.more_text == null ? '查看全部' : String(content.more_text);
            more_icon.value = content.more_icon == null ? 'arrow-right' : String(content.more_icon);
            more_img.value = Array.isArray(content.more_img) && content.more_img.length > 0 ? content.more_img[0] : null;
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            fill_corner_radius(style, 'content_radius', 16);
            migrate_content_padding_to_10(style);
            const pad = style.content_padding && typeof style.content_padding === 'object' ? style.content_padding : content_padding_10();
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
            const header_gap = Number(style.header_gap);
            const gap_val = Number.isFinite(header_gap) ? header_gap : 8;
            wrap_style.value = `gap:${show_header.value ? gap_val : 0}px;`;
            // 白底圆角只铺内容区，标题在外
            card_style.value = `${bg}${bg_img}${radius_computer(style.content_radius)}overflow:hidden;${padding_computer(pad)}`;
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
            header_box_style.value = `${padding_computer(header_pad)}box-sizing:border-box;display:flex;justify-content:${align_justify(header_align.value)};`;

            const gap = Number(style.row_gap);
            const row_gap = Number.isFinite(gap) ? gap : 14;
            row_style.value = 'gap:8px;';
            list_gap_style.value = `gap:${row_gap}px;`;

            const lw_raw = Number(style.label_width);
            if (theme.value === '1' && style.list_label_width_ready !== true) {
                if (!Number.isFinite(lw_raw) || lw_raw === 36) {
                    style.label_width = 72;
                }
                style.list_label_width_ready = true;
            }
            const lw = Number(style.label_width) || (theme.value === '1' ? 72 : 36);
            const lc = style.label_color || '#999';
            const ls = style.label_size || 13;
            label_style.value = `color:${lc};font-size:${ls}px;width:${lw}px;line-height:1.4;`;
            value_style.value = `color:${style.value_color || '#333'};font-size:${style.value_size || 13}px;line-height:1.4;`;

            arrow_color_css.value = style.arrow_color || 'rgba(204,204,204,1)';
            arrow_size.value = Number(style.arrow_size) || 12;

            const title_size = Number(style.title_size) || 15;
            const bar_size = Number(style.title_bar_size) || 14;
            title_bar_size.value = bar_size;
            title_bar_icon_color.value = style.title_bar_icon_color || style.title_bar_color || 'rgba(255,77,99,1)';
            const bar_c1 = style.title_bar_color || 'rgba(255,77,99,1)';
            const bar_c2 = style.title_bar_color_end || '';
            const bar_bg = bar_c2 ? `linear-gradient(180deg, ${bar_c1}, ${bar_c2})` : bar_c1;
            title_bar_style.value = `background:${bar_bg};height:${Math.max(bar_size, Math.round(title_size * 0.95))}px;`;
            title_bar_img_style.value = `height:${bar_size}px;width:auto;max-width:100%;`;
            title_bar_img_error_style.value = `width:${Math.max(8, Math.round(bar_size * 0.6))}px;`;
            title_style.value = `color:${style.title_color || '#333'};font-size:${title_size}px;font-weight:${style.title_weight || 'bold'};`;
            more_style.value = `color:${style.more_color || 'rgba(153, 153, 153, 1)'};font-size:${Number(style.more_size) || 13}px;line-height:1.4;`;
            more_arrow_color.value = style.more_arrow_color || 'rgba(153, 153, 153, 1)';
            more_arrow_size.value = Number(style.more_arrow_size) || 12;
            more_img_style.value = `width:${more_arrow_size.value}px;height:${more_arrow_size.value}px;`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-service {
    width: 100%;
    box-sizing: border-box;
}
.content-card {
    width: 100%;
    box-sizing: border-box;
}
.header {
    width: 100%;
    box-sizing: border-box;
}
.header-inner {
    max-width: 100%;
    min-width: 0;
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
.row {
    width: 100%;
    min-width: 0;
}
.param-list .row:last-child {
    margin-bottom: 0;
}
.label {
    line-height: 1.4;
}
.more-img {
    display: block;
    overflow: hidden;
}
</style>
