<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-hero re" :style="hero_wrap_style">
                <div class="hero-img" :style="hero_img_style">
                    <div class="hero-track" :style="track_style">
                        <div v-for="(img, i) in photos" :key="i" class="hero-slide">
                            <image-empty :model-value="img" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                        </div>
                    </div>
                </div>
                <div v-if="show_dots && indicator_type === 'line'" class="hero-lines flex-row align-c gap-4" :class="{ 'is-vertical': indicator_vertical }" :style="indicator_place_style">
                    <span
                        v-for="(_, i) in photos"
                        :key="i"
                        class="line"
                        :style="i === photo_index ? `background:${accent_css};` : indicator_dot_style"
                    ></span>
                </div>
                <div v-else-if="show_dots && indicator_type === 'number'" class="hero-num flex-row align-c" :class="[align_class, { 'is-vertical': indicator_vertical }]" :style="indicator_place_style">
                    <span class="num" :style="indicator_num_style">{{ photo_index + 1 }}/{{ photos.length }}</span>
                </div>
                <div v-else-if="show_dots" class="hero-dots flex-row align-c gap-4" :class="[align_class, { 'is-vertical': indicator_vertical }]" :style="indicator_place_style">
                    <span
                        v-for="(_, i) in photos"
                        :key="i"
                        class="dot"
                        :class="{ active: i === photo_index }"
                        :style="i === photo_index ? `background:${accent_css};` : indicator_dot_style"
                    ></span>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, padding_computer, radius_computer } from '@/utils';
import { fill_corner_radius, ensure_module_outer_padding } from '@/utils/common';
import { commonStore } from '@/store';
import { use_goods_photo_carousel } from '@/utils/goods-sample';
import { goods_hero_indicator_positions } from '@/config/const/goods-detail-photo';

const indicator_position_values = goods_hero_indicator_positions.map((item) => item.value);
const legacy_positions: Record<string, string> = {
    'bottom-left': 'left-bottom',
    'bottom-center': 'center-bottom',
    'bottom-right': 'right-bottom',
    'top-left': 'left-top',
    'top-center': 'center-top',
    'top-right': 'right-top',
};
function normalize_indicator_position(pos: string, align: string) {
    if ((indicator_position_values as readonly string[]).includes(pos)) return pos;
    if (legacy_positions[pos]) return legacy_positions[pos];
    if (pos === 'right' || align === 'right') return 'right-center';
    return 'center-bottom';
}

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const common_store = commonStore();
/** DIY 预览相册，真实相册由后台下发 */
const { photos, photo_index, track_style } = use_goods_photo_carousel(
    () => common_store.common.config.attachment_host || '',
    () => (props.value?.content?.scroll_direction === 'vertical' ? 'vertical' : 'horizontal'),
);

const style_container = ref('');
const style_img_container = ref('');
const hero_wrap_style = ref('');
const hero_img_style = ref('height:375px;');
const accent_css = ref('#ff4d4f');
const indicator_dot_style = ref('background:rgba(255,255,255,0.75);');
const indicator_position = ref('center-bottom');
const indicator_direction = ref('horizontal');
const indicator_vertical = computed(() => indicator_direction.value === 'vertical');
const indicator_place_style = ref('bottom:16px;left:0;right:0;top:auto;');
function indicator_place(position: string, gap: number, vertical: boolean, type: string) {
    const g = `${gap}px`;
    const flow = vertical ? 'column' : 'row';
    const center = position.startsWith('center');
    if (type === 'line' && !vertical && center) {
        const edge = position.endsWith('top') ? `top:${g};bottom:auto;` : `bottom:${g};top:auto;`;
        return `${edge}left:0;right:0;width:auto;height:auto;transform:none;flex-direction:row;`;
    }
    if (type === 'line' && vertical) {
        const side = position.startsWith('right') ? `right:${g};left:auto;` : `left:${g};right:auto;`;
        return `top:0;bottom:0;${side}width:auto;height:auto;transform:none;flex-direction:column;`;
    }
    const along = position.endsWith('top')
        ? `top:${g};bottom:auto;`
        : position.endsWith('bottom')
          ? `bottom:${g};top:auto;`
          : 'top:50%;bottom:auto;';
    if (center) {
        const shift = position.endsWith('top') || position.endsWith('bottom') ? 'translateX(-50%)' : 'translate(-50%,-50%)';
        return `${along}left:50%;right:auto;width:auto;height:auto;transform:${shift};flex-direction:${flow};`;
    }
    const side = position.startsWith('right') ? `right:${g};left:auto;` : `left:${g};right:auto;`;
    const shift = position.endsWith('top') || position.endsWith('bottom') ? 'none' : 'translateY(-50%)';
    const width = type === 'line' ? 'width:36%;' : 'width:auto;';
    return `${along}${side}${width}height:auto;transform:${shift};flex-direction:${flow};`;
}
const indicator_num_style = ref('color:#fff;background:rgba(0,0,0,0.45);border-radius:10px;');
const indicator_type = ref('dot');
const align_class = computed(() => {
    if (indicator_position.value.startsWith('center')) return 'is-center';
    if (indicator_position.value.endsWith('top')) return 'is-left';
    if (indicator_position.value.endsWith('bottom')) return 'is-right';
    return 'is-center';
});

const indicator_show = ref(true);
const show_dots = computed(() => indicator_show.value && photos.value.length > 1);

watch(
    () => [props.value, common_store.header_occupy_height],
    () => {
        const newVal = props.value;
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            indicator_show.value =
                content.indicator_show == null
                    ? !Array.isArray(content.field_show) || content.field_show.map(String).includes('dots')
                    : content.indicator_show !== false;
            const type = String(content.indicator_type || 'dot');
            indicator_type.value = ['line', 'dot', 'number'].includes(type) ? type : 'dot';
            indicator_direction.value = type === 'number' || content.indicator_direction !== 'vertical' ? 'horizontal' : 'vertical';
            indicator_position.value = normalize_indicator_position(String(content.indicator_position || ''), String(content.indicator_align || ''));
        }
        if (style) {
            const common_view =
                style.common_style && typeof style.common_style === 'object'
                    ? ensure_module_outer_padding(style.common_style, 0)
                    : style.common_style;
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);

            fill_corner_radius(style, 'content_radius', 0);
            const color_list = style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            // 清掉占位底色则不铺色，避免清空后仍强制浅蓝
            const bg = has_bg
                ? gradient_computer({
                      color_list,
                      direction: style.content_direction || '90deg',
                  })
                : '';
            hero_wrap_style.value = `${bg}${radius_computer(style.content_radius)}overflow:hidden;`;
            const height_mode = String(style.hero_height_mode || 'square');
            if (height_mode === 'square') {
                hero_img_style.value = 'height:auto;aspect-ratio:1 / 1;';
            } else if (height_mode === 'screen') {
                const ratio = Number(style.hero_height_ratio);
                const percent = Number.isFinite(ratio) && ratio > 0 ? ratio : 50;
                const occupy = Number(common_store.header_occupy_height) || 0;
                // 编辑器手机屏高度为 84.6rem；非透明头部要扣掉头部高度
                hero_img_style.value =
                    occupy > 0
                        ? `height:calc((84.6rem - ${occupy}px) * ${percent} / 100);`
                        : `height:calc(84.6rem * ${percent} / 100);`;
            } else {
                const h = Number(style.hero_height);
                const height = Number.isFinite(h) && h > 0 ? Math.round(h) : 375;
                hero_img_style.value = `height:${height}px;`;
            }
            accent_css.value = style.accent_color || '#ff4d4f';
            indicator_dot_style.value = `background:${style.indicator_color || 'rgba(255,255,255,0.75)'};`;
            const bottom = style.indicator_bottom == null ? 16 : Number(style.indicator_bottom);
            indicator_place_style.value = indicator_place(
                indicator_position.value,
                Number.isFinite(bottom) ? bottom : 16,
                indicator_direction.value === 'vertical',
                indicator_type.value,
            );
            const num_radius = style.indicator_num_radius == null ? 10 : Number(style.indicator_num_radius) || 0;
            const num_size = Number(style.indicator_num_size) > 0 ? Number(style.indicator_num_size) : 12;
            const num_pad =
                style.indicator_num_padding && typeof style.indicator_num_padding === 'object'
                    ? padding_computer(style.indicator_num_padding)
                    : 'padding:2px 8px;';
            indicator_num_style.value = `color:${style.indicator_num_color || '#fff'};background:${style.indicator_num_bg || 'rgba(0,0,0,0.45)'};border-radius:${num_radius}px;font-size:${num_size}px;${num_pad}`;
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
    position: relative;
    :deep(.el-image) {
        width: 100%;
        height: 100%;
    }
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.hero-track {
    position: absolute;
    inset: 0;
    display: flex;
    height: 100%;
    transition: transform 0.45s ease;
}
.hero-slide {
    flex: 0 0 100%;
    height: 100%;
    min-width: 0;
}
.hero-dots,
.hero-lines,
.hero-num {
    position: absolute;
    z-index: 2;
}
.hero-dots,
.hero-num {
    &.is-left {
        justify-content: flex-start;
        padding-left: 12px;
    }
    &.is-center {
        justify-content: center;
    }
    &.is-right {
        justify-content: flex-end;
        padding-right: 12px;
    }
    &.is-vertical {
        flex-direction: column;
        width: auto;
        padding: 0;
    }
}
.hero-lines {
    gap: 4px;
    padding: 0 12px;
    &.is-vertical {
        flex-direction: column;
        width: auto;
        height: auto;
        padding: 12px 0;
    }
}
.line {
    flex: 1;
    height: 3px;
    min-width: 0;
}
.is-vertical .line {
    width: 3px;
    height: auto;
    flex: 1 1 0;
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
.is-vertical .dot.active {
    width: 6px;
    height: 14px;
}
.num {
    min-width: 36px;
    padding: 2px 8px;
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.45);
    color: #fff;
    font-size: 12px;
    line-height: 1.4;
    text-align: center;
}
</style>
