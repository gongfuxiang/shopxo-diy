<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-intro flex-col" :style="wrap_style">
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

                <!-- 内容白块：相册 + 详情占位 -->
                <div class="content-card" :style="content_card_style">
                    <div class="album" :style="album_style">
                        <image-empty
                            v-for="(url, index) in sample_photos"
                            :key="index"
                            :model-value="url"
                            fit="contain"
                            class="album-img"
                        ></image-empty>
                    </div>
                    <div class="body flex-col" :style="body_style">
                        <div class="mode-tag">手机独立详情 / Web 详情</div>
                        <div class="tip">开启「使用独立手机端详情」时展示手机详情；否则展示电脑端详情</div>
                        <div class="tip sub">详情顶部相册受站点「详情内容顶部展示相册」控制；正文由商品数据下发</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding, content_padding_10, migrate_content_padding_to_10 } from '@/utils/common';
import { normalize_goods_intro_content } from '@/config/const/goods-detail-detail';
import { goods_sample_photos } from '@/utils/goods-sample';
import { commonStore } from '@/store';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const common_store = commonStore();
const sample_photos = computed(() => goods_sample_photos(common_store.common.config.attachment_host || '').slice(0, 2));

const title_text = ref('商品详情');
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

const style_container = ref('');
const style_img_container = ref('');
const wrap_style = ref('');
const header_box_style = ref('');
const content_card_style = ref('');
const album_style = ref('');
const body_style = ref('');
const title_bar_style = ref('');
const title_style = ref('');

const show_title_bar = computed(() => title_bar_show.value === '1');
const show_header = computed(() => show_title_bar.value || title_show.value === '1');

const align_justify = (align: string) => {
    if (align === 'center') return 'center';
    if (align === 'right') return 'flex-end';
    return 'flex-start';
};

watch(
    () => [
        props.value?.content?.title_text,
        props.value?.content?.title_show,
        props.value?.content?.header_align,
        props.value?.content?.title_bar_show,
        props.value?.content?.title_bar_type,
        props.value?.content?.title_bar_icon,
        props.value?.content?.title_bar_img,
        props.value?.style,
    ],
    () => {
        const newVal = props.value;
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            normalize_goods_intro_content(content);
            title_text.value = content.title_text == null ? '商品详情' : String(content.title_text);
            title_show.value = String(content.title_show ?? '1') === '0' ? '0' : '1';
            header_align.value = ['left', 'center', 'right'].includes(String(content.header_align))
                ? String(content.header_align)
                : 'left';
            title_bar_show.value = String(content.title_bar_show ?? '1') === '1' ? '1' : '0';
            title_bar_type.value = content.title_bar_type === 'img-icon' ? 'img-icon' : 'line';
            title_bar_icon.value = String(content.title_bar_icon || '');
            title_bar_img.value =
                Array.isArray(content.title_bar_img) && content.title_bar_img.length > 0 ? content.title_bar_img[0] : null;
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);

            fill_corner_radius(style, 'content_radius', 10);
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
                if (!Number.isFinite(Number(style.header_gap)) || Number(style.header_gap) === 0) {
                    style.header_gap = 8;
                }
                style.header_padding_ready = true;
            } else if (style.header_padding_ready !== true) {
                style.header_padding_ready = true;
            }
            migrate_content_padding_to_10(style);
            const header_gap = Number(style.header_gap);
            const gap_val = Number.isFinite(header_gap) ? header_gap : 8;

            // 外层只负责标题与内容区间距；白底圆角只铺在内容区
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
            const header_bg_css = style.header_bg ? `background:${style.header_bg};` : '';
            header_box_style.value = `${header_bg_css}${padding_computer(header_pad)}box-sizing:border-box;display:flex;justify-content:${align_justify(header_align.value)};`;

            const color_list = style.content_color_list || [];
            const has_card_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const card_bg = has_card_bg
                ? gradient_computer({
                      color_list,
                      direction: style.content_direction || '90deg',
                  })
                : '';
            const card_bg_img = background_computer({
                background_img: style.content_background_img || [],
                background_img_style: style.content_background_img_style || '2',
            });
            content_card_style.value = `${card_bg}${card_bg_img}${radius_computer(style.content_radius)}overflow:hidden;box-sizing:border-box;`;

            const body_pad = style.content_padding && typeof style.content_padding === 'object' ? style.content_padding : content_padding_10();
            album_style.value = `${padding_computer({
                ...body_pad,
                padding_bottom: 0,
            })}box-sizing:border-box;`;
            body_style.value = `${padding_computer({
                ...body_pad,
                padding_top: 12,
            })}box-sizing:border-box;`;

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
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-intro {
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
.content-card {
    width: 100%;
    box-sizing: border-box;
}
.album {
    width: 100%;
    box-sizing: border-box;
}
.album-img {
    display: block;
    width: 100%;
    :deep(.el-image),
    :deep(img) {
        width: 100% !important;
        height: auto !important;
        display: block;
    }
}
.body {
    width: 100%;
    box-sizing: border-box;
}
.mode-tag {
    width: 100%;
    color: #333;
    font-size: 13px;
    font-weight: 600;
    text-align: center;
    margin-bottom: 6px;
}
.tip {
    width: 100%;
    color: rgba(153, 153, 153, 1);
    font-size: 12px;
    text-align: center;
    line-height: 1.6;
}
.tip.sub {
    font-size: 11px;
    line-height: 1.5;
    opacity: 0.85;
    margin-top: 4px;
}
</style>
