<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-sku" :class="'theme' + theme" :style="card_style">
                <!-- 0 缩略图 -->
                <div v-if="theme === '0'" class="sku-thumbs flex-row align-c" :style="row_style">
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
                        <icon name="arrow-right" size="10" :color="sku_count_color_css"></icon>
                    </div>
                </div>

                <!-- 1 横条入口 -->
                <div v-else-if="theme === '1'" class="sku-bar flex-row align-c" :style="row_style">
                    <div class="sku-bar-item flex-1 flex-row align-c gap-8" :style="sku_bar_style">
                        <div v-if="is_show('img')" class="bar-thumb flex-shrink" :style="sku_img_box_style">
                            <image-empty v-model="sku_img" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                        </div>
                        <div v-if="is_show('name')" class="flex-1 oh text-line-1" :style="sku_text_style">{{ mock.sku_bar_title }}</div>
                        <div v-if="is_show('more')" class="flex-shrink nowrap flex-row align-c" :style="sku_count_style">
                            {{ mock.sku_count_short }}
                            <icon name="arrow-right" size="10" :color="sku_count_color_css"></icon>
                        </div>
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
                            class="grid-name text-line-1"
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
                        <icon name="arrow-right" size="10" :color="sku_count_color_css"></icon>
                    </div>
                </div>

                <!-- 3 浮层胶囊 -->
                <div v-else class="float-sku flex-row align-c" :style="row_style">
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
                        <div class="flex-col gap-2 oh">
                            <div
                                v-if="is_show('name')"
                                class="text-line-1"
                                :style="index === 0 ? float_name_active_style : float_name_style"
                            >
                                {{ item.name }}
                            </div>
                            <div
                                v-if="is_show('desc')"
                                class="text-line-1"
                                :style="index === 0 ? float_desc_active_style : float_desc_style"
                            >
                                {{ item.desc }}
                            </div>
                        </div>
                    </div>
                    <div v-if="is_show('more')" class="sku-more flex-shrink nowrap flex-row align-c" :style="sku_count_style">
                        {{ mock.sku_count_text }}
                        <icon name="arrow-right" size="10" :color="sku_count_color_css"></icon>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer } from '@/utils';
import { old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_sku_field_show, goods_sku_theme_fields } from '@/config/const/goods-sku';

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
    sku_bar_title: '家庭时光-32P 彩色磁力积木',
    sku_list: [{}, {}, {}, {}],
    sku_grid: [
        { name: '彩色' },
        { name: '原木' },
        { name: '粉色' },
    ],
    sku_float: [
        { name: '彩色款', desc: '热销推荐' },
        { name: '原木款', desc: '温和质感' },
    ],
};

const sku_img = ref<any>({});
const theme = ref('0');
const field_show = ref<string[]>([...goods_sku_field_show]);

const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const row_style = ref('');
const sku_bar_style = ref('');
const sku_text_style = ref('');
const sku_active_text_style = ref('');
const sku_count_style = ref('');
const sku_count_color_css = ref('#ff4d4f');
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
const float_desc_style = ref('');
const float_desc_active_style = ref('color:#666;font-size:11px;');

const is_show = (key: string) => field_show.value.includes(key);

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            const t = String(content.theme ?? '0');
            theme.value = ['0', '1', '2', '3'].includes(t) ? t : '0';
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_sku_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value =
                    raw.length > 0 && filtered.length === 0 ? [...goods_sku_theme_fields(theme.value)] : filtered;
            } else {
                field_show.value = [...goods_sku_theme_fields(theme.value)];
            }
        }
        if (style) {
            const common_view =
                style.common_style && typeof style.common_style === 'object'
                    ? ensure_module_outer_padding(style.common_style, 10)
                    : style.common_style;
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);

            const radius = style.content_radius ?? 12;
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
            card_style.value = `${bg}${bg_img}${padding_computer(pad)}border-radius:${radius}px;box-sizing:border-box;overflow:hidden;`;

            const accent = style.sku_active_color || '#ff4d4f';
            const gap = Number(style.sku_item_gap);
            const item_gap = Number.isFinite(gap) && gap >= 0 ? gap : 8;
            row_style.value = `gap:${item_gap}px;`;

            const sku_ts = Number(style.sku_text_size) || 12;
            const sku_as = Number(style.sku_active_size) || 12;
            sku_text_style.value = `color:${style.sku_text_color || '#333'};font-size:${sku_ts}px;`;
            sku_active_text_style.value = `color:${accent};font-size:${sku_as}px;`;
            const count_c = style.sku_count_color || accent;
            const count_s = Number(style.sku_count_size) || 11;
            sku_count_color_css.value = count_c;
            sku_count_style.value = `color:${count_c};font-size:${count_s}px;`;

            const img_s = Number(style.sku_img_size) || 44;
            sku_img_box_style.value = `width:${img_s}px;height:${img_s}px;`;
            sku_img_error_style.value = `width:${Math.max(14, Math.round(img_s * 0.55))}px;`;
            sku_grid_item_style.value = `width:${img_s}px;`;
            sku_more_grid_style.value = `height:${img_s}px;`;

            thumb_active_style.value = `border-color:${accent};`;
            grid_active_style.value = `border:1px solid ${accent};`;
            sku_bar_style.value = `background:${style.sku_bg_color || '#f5f5f5'};`;

            float_item_style.value = `background:${style.sku_float_bg || 'rgba(245,245,245,1)'};`;
            float_active_style.value = `background:${style.sku_float_active_bg || '#fff'};border:1px solid ${accent};`;
            float_name_style.value = `color:${style.sku_float_text_color || '#333'};font-size:${sku_ts}px;`;
            float_name_active_style.value = `color:${style.sku_text_color || '#333'};font-size:${sku_as}px;`;
            const desc_s = Math.max(10, sku_ts - 1);
            float_desc_style.value = `color:${style.sku_float_desc_color || 'rgba(153,153,153,1)'};font-size:${desc_s}px;`;
            float_desc_active_style.value = `color:${style.sku_text_color || '#666'};font-size:${desc_s}px;opacity:0.75;`;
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
    border: 1px solid transparent;
    &.active {
        border-style: solid;
    }
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.sku-bar-item {
    padding: 8px 10px;
    border-radius: 8px;
    min-width: 0;
}
.sku-more {
    font-size: 11px;
    line-height: 1.2;
}
.sku-grid-item {
    gap: 6px;
}
.grid-name {
    width: 100%;
    text-align: center;
    line-height: 1.3;
}
.float-item {
    padding: 6px 8px;
    border-radius: 8px;
    max-width: 140px;
    border: 1px solid transparent;
    box-sizing: border-box;
}
.nowrap {
    white-space: nowrap;
}
.text-line-1 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
