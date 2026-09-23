<template>
    <div v-if="has_content" :style="style_container">
        <div :style="style_img_container">
            <div class="my-service re" :style="content_bg_style">
                <div class="my-service-inner" :style="content_inner_style">
                    <div v-if="title_show == '1'" class="service-title fw-b mb-12" :style="title_style">{{ title || '我的服务' }}</div>

                    <!-- 样式一：宫格（上下/左右间距用 grid gap，避免每格 padding 叠加算不清） -->
                    <div v-if="theme === '0' && service_list.length > 0" class="service-grid" :style="grid_style">
                        <div v-for="(item, index) in service_list" :key="item.id || index" class="service-grid-item flex-col align-c gap-8">
                            <div class="service-icon flex-row align-c jc-c" :style="icon_box_style">
                                <image-empty
                                    v-if="item.img?.length > 0"
                                    v-model="item.img[0]"
                                    class="service-img"
                                    :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                                ></image-empty>
                                <icon v-else :name="item.icon || 'setup'" :size="String(icon_size)" :color="icon_color"></icon>
                            </div>
                            <div class="text-line-1 tc w" :style="item_style">{{ item.title || '服务' }}</div>
                        </div>
                    </div>

                    <!-- 样式二：列表（一行一个 + 分割线） -->
                    <div v-else-if="theme === '1' && service_list.length > 0" class="service-list">
                        <template v-for="(item, index) in service_list" :key="item.id || index">
                            <div class="service-list-item flex-row align-c jc-sb" :style="item_padding_style">
                                <div class="flex-row align-c gap-12 oh flex-1">
                                    <div class="service-icon flex-row align-c jc-c flex-shrink" :style="icon_box_style">
                                        <image-empty
                                            v-if="item.img?.length > 0"
                                            v-model="item.img[0]"
                                            class="service-img"
                                            :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                                        ></image-empty>
                                        <icon v-else :name="item.icon || 'setup'" :size="String(icon_size)" :color="icon_color"></icon>
                                    </div>
                                    <div class="text-line-1" :style="item_style">{{ item.title || '服务' }}</div>
                                </div>
                                <icon v-if="arrow_show === '1'" name="arrow-right" :size="String(arrow_size)" :color="arrow_color"></icon>
                            </div>
                            <div v-if="index < service_list.length - 1" class="service-divider" :style="divider_style"></div>
                        </template>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, margin_computer } from '@/utils';
import { old_margin } from '@/utils/common';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const theme = ref('0');
const title_show = ref('1');
const title = ref('我的服务');
const column = ref(4);
const service_list = ref<any[]>([]);
const icon_size = ref(28);
const icon_color = ref('rgba(51, 51, 51, 1)');
const arrow_show = ref('1');
const arrow_color = ref('rgba(153, 153, 153, 1)');
const arrow_size = ref(12);
const style_container = ref('');
const style_img_container = ref('');
const content_bg_style = ref('');
const content_inner_style = ref('');
const title_style = ref('');
const item_style = ref('');
const icon_box_style = ref('');
const grid_style = ref('');
const item_padding_style = ref('');
const divider_style = ref('');

/** 标题关闭且无服务项时不渲染，避免空底占位 */
const has_content = computed(() => title_show.value === '1' || service_list.value.length > 0);

const resolve_item_padding = (new_style: any) => {
    if (new_style.item_padding && typeof new_style.item_padding === 'object' && 'padding_top' in new_style.item_padding) {
        return new_style.item_padding;
    }
    const g = typeof new_style.item_gap === 'number' ? new_style.item_gap : 16;
    const half = Math.max(Math.round(g / 2), 0);
    return {
        padding: g,
        padding_top: g,
        padding_bottom: g,
        padding_left: half,
        padding_right: half,
    };
};

const resolve_divider_margin = (new_style: any) => {
    const m = new_style.divider_margin;
    if (m && typeof m === 'object' && 'margin_top' in m) {
        return m;
    }
    if (typeof m === 'number') {
        return { ...old_margin, margin: m, margin_top: m, margin_bottom: m, margin_left: m, margin_right: m };
    }
    return { ...old_margin };
};

watch(
    props.value,
    (newVal) => {
        const content = newVal?.content;
        const new_style = newVal?.style;
        if (content) {
            theme.value = content.theme ?? '0';
            title_show.value = String(content.title_show ?? '1');
            title.value = content.title || '我的服务';
            column.value = Number(content.column) || 4;
            arrow_show.value = String(content.arrow_show ?? '1');
            service_list.value = Array.isArray(content.service_list) ? content.service_list : [];
        }
        if (new_style) {
            style_container.value = common_styles_computer(new_style.common_style);
            style_img_container.value = common_img_computer(new_style.common_style);
            const radius = new_style.content_radius ?? 10;
            const pad =
                new_style.content_padding && typeof new_style.content_padding === 'object'
                    ? new_style.content_padding
                    : {
                          padding: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                          padding_top: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                          padding_bottom: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                          padding_left: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                          padding_right: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                      };
            content_bg_style.value =
                gradient_computer({
                    color_list: new_style.content_color_list || [{ color: '#fff', color_percentage: undefined }],
                    direction: new_style.content_direction || '90deg',
                }) + `border-radius:${radius}px;overflow:hidden;`;
            const bg_img = background_computer({
                background_img: new_style.content_background_img || [],
                background_img_style: new_style.content_background_img_style || '0',
            });
            content_inner_style.value = `${bg_img}${padding_computer(pad)}`;
            title_style.value = `color:${new_style.title_color || '#333'};font-size:${new_style.title_size || 15}px;`;
            item_style.value = `color:${new_style.item_color || '#333'};font-size:${new_style.item_size || 12}px;`;
            icon_size.value = new_style.icon_size ?? 28;
            icon_color.value = new_style.icon_color || 'rgba(51, 51, 51, 1)';
            arrow_color.value = new_style.arrow_color || 'rgba(153, 153, 153, 1)';
            arrow_size.value = new_style.arrow_size ?? 12;
            const icon_radius = new_style.icon_radius ?? 0;
            icon_box_style.value = `width:${icon_size.value}px;height:${icon_size.value}px;border-radius:${icon_radius}px;overflow:hidden;`;
            const item_pad = resolve_item_padding(new_style);
            item_padding_style.value = padding_computer(item_pad);
            // 宫格：上下均值 → 行间距，左右均值 → 列间距（调上下任意一侧都会生效）
            const row_gap = ((Number(item_pad.padding_top) || 0) + (Number(item_pad.padding_bottom) || 0)) / 2;
            const col_gap = ((Number(item_pad.padding_left) || 0) + (Number(item_pad.padding_right) || 0)) / 2;
            grid_style.value = `grid-template-columns:repeat(${column.value}, 1fr);row-gap:${row_gap}px;column-gap:${col_gap}px;`;
            const divider_color = new_style.divider_color || 'rgba(240, 240, 240, 1)';
            const divider_height = new_style.divider_height ?? 1;
            const dm = resolve_divider_margin(new_style);
            // 横线只吃左右 margin 压缩宽度，与会员入口一致
            const divider_m = {
                ...old_margin,
                margin_left: dm.margin_left,
                margin_right: dm.margin_right,
                margin_top: 0,
                margin_bottom: 0,
                margin: 0,
            };
            divider_style.value = `height:${divider_height}px;background:${divider_color};${margin_computer(divider_m)}`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.my-service {
    width: 100%;
}
.service-grid {
    display: grid;
    width: 100%;
}
.service-grid-item {
    min-width: 0;
    box-sizing: border-box;
}
.service-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}
.service-list-item {
    width: 100%;
    box-sizing: border-box;
}
.service-divider {
    width: 100%;
    box-sizing: border-box;
}
</style>
