<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div v-if="show_bar" class="goods-tips flex-row align-c" :style="card_style">
                <div class="list flex-1 flex-row align-c oh" :style="list_style">
                    <div
                        v-for="(item, index) in mock.list"
                        :key="index"
                        class="tip-item flex-row align-c gap-4 flex-shrink nowrap"
                    >
                        <icon
                            v-if="is_show('icon')"
                            class="flex-shrink"
                            :name="item.icon"
                            :size="String(icon_size)"
                            :color="icon_color_css"
                        ></icon>
                        <span v-if="is_show('text')" class="text-line-1" :style="text_style">{{ item.name }}</span>
                    </div>
                </div>
                <icon
                    v-if="is_show('arrow')"
                    class="arrow flex-shrink"
                    name="arrow-right"
                    :size="String(arrow_size)"
                    :color="arrow_color_css"
                ></icon>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer } from '@/utils';
import { old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_tips_field_show } from '@/config/const/goods-tips';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/**
 * DIY 预览 mock：条目数量/图标/文案由后台下发
 * 此处多写几条，容器 overflow 裁切超出部分
 */
const mock = {
    list: [
        { name: '正品保障', icon: 'true-o' },
        { name: '退换无忧', icon: 'reset' },
        { name: '极速发货', icon: 'goods' },
        { name: '售后无退', icon: 'help' },
        { name: '运费险', icon: 'share' },
    ],
};

const field_show = ref<string[]>([...goods_tips_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const list_style = ref('');
const text_style = ref('');
const icon_color_css = ref('rgba(255, 77, 130, 1)');
const icon_size = ref(14);
const arrow_color_css = ref('rgba(204, 204, 204, 1)');
const arrow_size = ref(12);

const is_show = (key: string) => field_show.value.includes(key);
const show_bar = computed(() => is_show('icon') || is_show('text') || is_show('arrow'));

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_tips_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...goods_tips_field_show] : filtered;
            } else {
                field_show.value = [...goods_tips_field_show];
            }
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            const radius = style.content_radius ?? 10;
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : {
                          ...old_padding,
                          padding: 10,
                          padding_top: 10,
                          padding_bottom: 10,
                          padding_left: 12,
                          padding_right: 10,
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

            const gap = Number(style.item_gap) || 14;
            list_style.value = `gap:${gap}px;`;
            text_style.value = `color:${style.text_color || '#333'};font-size:${style.text_size || 12}px;`;
            icon_color_css.value = style.icon_color || 'rgba(255,77,130,1)';
            icon_size.value = Number(style.icon_size) || 14;
            arrow_color_css.value = style.arrow_color || 'rgba(204,204,204,1)';
            arrow_size.value = Number(style.arrow_size) || 12;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-tips {
    width: 100%;
    box-sizing: border-box;
    min-height: 36px;
    gap: 6px;
}
.list {
    min-width: 0;
    flex-wrap: nowrap;
}
.tip-item {
    line-height: 1.2;
}
.arrow {
    margin-left: 2px;
}
.nowrap {
    white-space: nowrap;
}
</style>
