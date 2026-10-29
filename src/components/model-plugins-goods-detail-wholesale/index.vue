<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-wholesale" :style="card_style">
                <div class="wholesale-main flex-row align-c">
                    <div class="tier-row flex-row flex-1">
                        <div v-for="(tier, index) in mock.tiers" :key="index" class="tier-item flex-1 flex-col align-c">
                            <div class="tier-value" :style="value_style">
                                <span v-if="tier.kind === 'price'" class="symbol" :style="symbol_style">¥</span>
                                <span class="num">{{ tier.value }}</span>
                                <span v-if="tier.kind === 'discount'" class="unit" :style="unit_style">折</span>
                            </div>
                            <div class="tier-desc" :style="desc_style">{{ tier.desc }}</div>
                        </div>
                    </div>
                    <div v-if="more_show" class="more flex-col align-c flex-shrink">
                        <div v-if="more_text" class="more-text" :style="more_text_style">{{ more_text }}</div>
                        <image-empty
                            v-if="more_img"
                            :model-value="more_img"
                            fit="contain"
                            :style="more_img_style"
                            :error-img-style="more_img_error_style"
                        ></image-empty>
                        <icon v-else :name="more_icon" :size="more_icon_size" :color="more_icon_color"></icon>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览 mock，真实阶梯由后台下发 */
const mock = {
    tiers: [
        { kind: 'price', value: '5', desc: '10件起批' },
        { kind: 'discount', value: '7', desc: '20-49件' },
        { kind: 'price', value: '37.42', desc: '50-199件' },
        { kind: 'price', value: '23.98', desc: '≥200件' },
    ],
};

const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const value_style = ref('color:#ff4d4f;font-size:22px;');
const symbol_style = ref('color:#ff4d4f;font-size:13px;');
const unit_style = ref('color:#999;font-size:12px;');
const desc_style = ref('color:#999;font-size:12px;');
const more_show = ref(true);
const more_text = ref('更多');
const more_icon = ref('category-more');
const more_img = ref<any>(null);
const more_text_style = ref('color:#999;font-size:12px;');
const more_icon_color = ref('#999');
const more_icon_size = ref(12);
const more_img_style = ref('width:12px;height:12px;');
const more_img_error_style = ref('width:8px;');

watch(
    () => props.value,
    (newVal) => {
        const style = newVal?.style;
        const content = newVal?.content;
        more_show.value = content?.more_show !== false;
        more_text.value = content?.more_text == null ? '更多' : String(content.more_text);
        const icon_name = String(content?.more_icon || 'category-more');
        more_icon.value = icon_name === 'arrow-right' ? 'category-more' : icon_name;
        if (content && (content.more_icon == null || content.more_icon === '' || content.more_icon === 'arrow-right')) {
            content.more_icon = 'category-more';
        }
        more_img.value = Array.isArray(content?.more_img) && content.more_img.length > 0 ? content.more_img[0] : null;
        if (!style) {
            return;
        }
        const common_view = ensure_module_outer_padding(style.common_style, 10);
        style_container.value = common_styles_computer(common_view);
        style_img_container.value = common_img_computer(common_view);
        fill_corner_radius(style, 'content_radius', 0);
        const pad =
            style.content_padding && typeof style.content_padding === 'object'
                ? style.content_padding
                : {
                      ...old_padding,
                      padding: 12,
                      padding_top: 14,
                      padding_bottom: 14,
                      padding_left: 8,
                      padding_right: 8,
                  };
        const color_list = style.content_color_list || [];
        const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
        const bg = has_bg
            ? gradient_computer({
                  color_list,
                  direction: style.content_direction || '90deg',
              })
            : 'background:#fff;';
        const bg_img = background_computer({
            background_img: style.content_background_img || [],
            background_img_style: style.content_background_img_style || '2',
        });
        card_style.value = `${bg}${bg_img}${radius_computer(style.content_radius)}overflow:hidden;${padding_computer(pad)}`;
        const accent = style.accent_color || '#ff4d4f';
        const value_size = Number(style.value_size) || 22;
        value_style.value = `color:${accent};font-size:${value_size}px;`;
        const symbol_size = Number(style.symbol_size) || 13;
        symbol_style.value = `color:${style.symbol_color || accent};font-size:${symbol_size}px;`;
        const unit_size = Number(style.unit_size) || 12;
        unit_style.value = `color:${style.unit_color || '#999'};font-size:${unit_size}px;`;
        desc_style.value = `color:${style.desc_color || '#999'};font-size:${style.desc_size || 12}px;`;
        const more_size = Number(style.more_size) || 12;
        more_text_style.value = `color:${style.more_color || '#999'};font-size:${more_size}px;`;
        const icon_size = Number(style.more_icon_size) || 12;
        more_icon_size.value = icon_size;
        more_icon_color.value = style.more_icon_color || '#999';
        more_img_style.value = `width:${icon_size}px;height:${icon_size}px;`;
        more_img_error_style.value = `width:${Math.max(8, Math.round(icon_size * 0.6))}px;`;
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-wholesale {
    width: 100%;
}
.wholesale-main {
    width: 100%;
    gap: 8px;
}
.tier-row {
    min-width: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
    &::-webkit-scrollbar {
        display: none;
        width: 0;
        height: 0;
    }
}
.more {
    width: 1.2em;
    gap: 2px;
    line-height: 1.15;
    align-self: stretch;
    justify-content: center;
}
.more-text {
    width: 1em;
    line-height: 1.15;
    text-align: center;
    word-break: break-all;
    white-space: normal;
}
.tier-item {
    flex: 1 0 auto;
    min-width: max-content;
}
.tier-value {
    font-weight: 700;
    line-height: 1.15;
    white-space: nowrap;
}
.unit {
    font-weight: 400;
}
.tier-desc {
    margin-top: 6px;
    line-height: 1.2;
    text-align: center;
}
</style>
