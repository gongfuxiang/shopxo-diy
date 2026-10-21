<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div v-if="show_card" class="goods-service flex-col" :class="'theme' + theme" :style="card_style">
                <div v-if="is_show('params')" class="row flex-row align-c" :style="row_style">
                    <div class="label flex-shrink" :class="{ 'label-pill': theme === '2' }" :style="label_style">参数</div>
                    <div class="flex-1 oh text-line-1" :style="value_style">{{ mock.params_text }}</div>
                    <icon class="flex-shrink" name="arrow-right" :size="String(arrow_size)" :color="arrow_color_css"></icon>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer } from '@/utils';
import { old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_service_field_show } from '@/config/const/goods-service';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览 mock，真实数据由后台接口下发 */
const mock = {
    params_text: '充绒量85% · 聚酯纤维面料',
};

const theme = ref('0');
const field_show = ref<string[]>([...goods_service_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const row_style = ref('');
const label_style = ref('');
const value_style = ref('');
const arrow_color_css = ref('rgba(204, 204, 204, 1)');
const arrow_size = ref(12);

const is_show = (key: string) => field_show.value.includes(key);
const show_card = computed(() => is_show('params'));

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            const t = String(content.theme ?? '0');
            theme.value = ['0', '1', '2'].includes(t) ? t : '0';
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_service_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...goods_service_field_show] : filtered;
            } else {
                field_show.value = [...goods_service_field_show];
            }
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            const radius = style.content_radius ?? 16;
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : {
                          ...old_padding,
                          padding: 14,
                          padding_top: 14,
                          padding_bottom: 14,
                          padding_left: 14,
                          padding_right: 14,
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
            card_style.value = `${bg}${bg_img}border-radius:${radius}px;overflow:hidden;${padding_computer(pad)}`;

            const gap = Number(style.row_gap) || 14;
            const divider = style.divider_color || '#f0f0f0';
            if (theme.value === '1') {
                row_style.value = `gap:8px;padding:12px 0;border-bottom:1px solid ${divider};margin-bottom:0;`;
            } else {
                row_style.value = `gap:8px;--row-gap:${gap}px;`;
            }

            const lw = Number(style.label_width) || 36;
            const lc = style.label_color || '#999';
            const ls = style.label_size || 13;
            if (theme.value === '2') {
                label_style.value = `color:${lc};font-size:${ls}px;background:${style.label_bg || '#f5f5f5'};border-radius:${style.label_radius ?? 4}px;padding:2px 6px;text-align:center;min-width:${lw}px;box-sizing:border-box;`;
            } else {
                label_style.value = `color:${lc};font-size:${ls}px;width:${lw}px;`;
            }
            value_style.value = `color:${style.value_color || '#333'};font-size:${style.value_size || 13}px;`;

            arrow_color_css.value = style.arrow_color || 'rgba(204,204,204,1)';
            arrow_size.value = Number(style.arrow_size) || 12;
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
.row {
    width: 100%;
    min-width: 0;
    margin-bottom: var(--row-gap, 14px);
    &:last-child {
        margin-bottom: 0;
        border-bottom: none !important;
    }
}
.theme1 .row:last-child {
    padding-bottom: 0;
}
.label {
    line-height: 1.4;
}
.label-pill {
    line-height: 1.3;
}
</style>
