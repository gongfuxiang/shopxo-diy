<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-hero re" :style="hero_wrap_style">
                <div class="hero-img" :style="hero_img_style">
                    <image-empty v-model="hero_img" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                </div>
                <div v-if="show_dots" class="hero-dots flex-row align-c jc-c gap-4">
                    <span class="dot active" :style="`background:${accent_css};`"></span>
                    <span class="dot" :style="indicator_dot_style"></span>
                    <span class="dot" :style="indicator_dot_style"></span>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer } from '@/utils';
import { ensure_module_outer_padding } from '@/utils/common';
import { goods_hero_field_show } from '@/config/const/goods-hero';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览主图为空时走 image-empty；真实相册由后台下发 */
const hero_img = ref<any>({});
const mock_hero_count = 3;

const field_show = ref<string[]>([...goods_hero_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const hero_wrap_style = ref('');
const hero_img_style = ref('height:375px;');
const accent_css = ref('#ff4d4f');
const indicator_dot_style = ref('background:rgba(255,255,255,0.75);');

const is_show = (key: string) => field_show.value.includes(key);
const show_dots = computed(() => is_show('dots') && mock_hero_count > 1);

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_hero_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...goods_hero_field_show] : filtered;
            } else {
                field_show.value = [...goods_hero_field_show];
            }
        }
        if (style) {
            const common_view =
                style.common_style && typeof style.common_style === 'object'
                    ? ensure_module_outer_padding(style.common_style, 0)
                    : style.common_style;
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);

            const h = Number(style.hero_height);
            const height = Number.isFinite(h) && h > 0 ? Math.round(h) : 375;
            const radius = Number(style.content_radius) || 0;
            const color_list = style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            // 清掉占位底色则不铺色，避免清空后仍强制浅蓝
            const bg = has_bg
                ? gradient_computer({
                      color_list,
                      direction: style.content_direction || '90deg',
                  })
                : '';
            hero_wrap_style.value = `${bg}border-radius:${radius}px;overflow:hidden;`;
            hero_img_style.value = `height:${height}px;`;
            accent_css.value = style.accent_color || '#ff4d4f';
            indicator_dot_style.value = `background:${style.indicator_color || 'rgba(255,255,255,0.75)'};`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-hero {
    width: 100%;
    box-sizing: border-box;
}
.hero-img {
    width: 100%;
    overflow: hidden;
    :deep(.el-image) {
        width: 100%;
        height: 100%;
    }
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.hero-dots {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 16px;
    z-index: 2;
}
.dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    box-shadow: 0 0 2px rgba(0, 0, 0, 0.15);
    &.active {
        width: 14px;
        border-radius: 4px;
    }
}
</style>
