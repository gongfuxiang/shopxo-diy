<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="order-nav" :style="card_style">
                <div class="order-nav-inner flex-row align-c">
                    <div class="status-list flex-1 flex-row jc-sa align-c">
                        <div v-for="(item, index) in status_list" :key="item.id || index" class="status-item flex-col align-c gap-6">
                            <div class="icon-box re flex-row align-c jc-c" :style="icon_box_style">
                                <image-empty
                                    v-if="item.img?.length > 0"
                                    v-model="item.img[0]"
                                    :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                                ></image-empty>
                                <icon v-else-if="item.icon" :name="item.icon" :size="String(icon_size)" :color="icon_color"></icon>
                                <image-empty
                                    v-else
                                    :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                                ></image-empty>
                                <div v-if="badge_text(index)" class="badge" :style="badge_style">{{ badge_text(index) }}</div>
                            </div>
                            <div v-if="item.title" class="text-line-1 tc" :style="item_style">{{ item.title }}</div>
                        </div>
                    </div>
                    <div
                        v-if="view_all_show === '1' && divider_width > 0"
                        class="divider-v-wrap flex-shrink"
                    >
                        <div class="divider-v" :style="divider_style"></div>
                    </div>
                    <div v-if="view_all_show === '1'" class="view-all flex-col align-c gap-6">
                        <div class="icon-box flex-row align-c jc-c" :style="icon_box_style">
                            <image-empty
                                v-if="view_all.img?.length > 0"
                                v-model="view_all.img[0]"
                                :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                            ></image-empty>
                            <icon v-else-if="view_all.icon" :name="view_all.icon" :size="String(icon_size)" :color="icon_color"></icon>
                            <image-empty
                                v-else
                                :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                            ></image-empty>
                        </div>
                        <div v-if="view_all.title" class="text-line-1 tc" :style="item_style">{{ view_all.title }}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, padding_computer, margin_computer } from '@/utils';
import { old_margin } from '@/utils/common';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const status_list = ref<any[]>([]);
const view_all = ref<any>({ title: '我的订单', img: [], icon: 'order' });
const view_all_show = ref('1');
const icon_size = ref(28);
const icon_color = ref('rgba(51, 51, 51, 1)');
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const item_style = ref('');
const icon_box_style = ref('');
const badge_style = ref('');
const divider_style = ref('');
const divider_width = ref(1);

/** DIY 预览：模拟端上「有数据才显示」，真实数量由接口决定 */
const demo_badges = ['55', '99+', '', '16'];
const badge_text = (index: number) => {
    const text = demo_badges[index];
    // 无数据 / 0 不展示
    if (text == null || text === '' || text === '0') {
        return '';
    }
    return text;
};

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            status_list.value = Array.isArray(content.status_list) ? content.status_list : [];
            view_all.value = content.view_all || { title: '我的订单', img: [], icon: 'order' };
            view_all_show.value = String(content.view_all_show ?? '1');
        }
        if (style) {
            style_container.value = common_styles_computer(style.common_style);
            style_img_container.value = common_img_computer(style.common_style);
            const radius = style.content_radius ?? 8;
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : { padding: 0, padding_top: 0, padding_bottom: 0, padding_left: 0, padding_right: 0 };
            const bg = gradient_computer({
                color_list: style.content_color_list || [{ color: '#fff', color_percentage: undefined }],
                direction: style.content_direction || '90deg',
            });
            card_style.value = `${bg}border-radius:${radius}px;overflow:hidden;${padding_computer(pad)}`;
            item_style.value = `color:${style.item_color || '#333'};font-size:${style.item_size || 12}px;`;
            icon_size.value = style.icon_size ?? 28;
            icon_color.value = style.icon_color || 'rgba(51, 51, 51, 1)';
            icon_box_style.value = `width:${icon_size.value}px;height:${icon_size.value}px;`;
            const badge_size = style.badge_size ?? 10;
            badge_style.value = `color:${style.badge_color || '#fff'};font-size:${badge_size}px;line-height:${badge_size + 6}px;background:${style.badge_bg_color || '#ff3f3f'};`;
            const d_color = style.divider_color || 'rgba(238, 238, 238, 1)';
            const d_width = style.divider_width == null || style.divider_width === '' ? 1 : Number(style.divider_width);
            divider_width.value = Number.isFinite(d_width) ? d_width : 1;
            let d_margin = style.divider_margin;
            if (!d_margin || typeof d_margin !== 'object') {
                const old_h = Number(style.divider_height);
                const side = Number.isFinite(old_h) && old_h > 0 ? Math.max(0, Math.round((72 - old_h) / 2)) : 12;
                d_margin = { ...old_margin, margin_top: side, margin_bottom: side };
            }
            const m = {
                ...old_margin,
                margin_top: d_margin.margin_top ?? 0,
                margin_bottom: d_margin.margin_bottom ?? 0,
                margin_left: 0,
                margin_right: 0,
                margin: 0,
            };
            divider_style.value = `width:${divider_width.value}px;flex:1;background:${d_color};${margin_computer(m)}`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.order-nav {
    width: 100%;
}
.order-nav-inner {
    width: 100%;
    min-height: 72px;
}
.status-list {
    padding: 8px 8px 8px 0;
}
.status-item {
    flex: 1;
    min-width: 0;
}
.view-all {
    width: 70px;
    padding: 8px 8px 8px 6px;
    position: relative;
    flex-shrink: 0;
}
.divider-v-wrap {
    align-self: stretch;
    display: flex;
    flex-direction: column;
}
.divider-v {
    box-sizing: border-box;
}
.icon-box {
    position: relative;
}
.badge {
    position: absolute;
    top: -6px;
    right: -10px;
    min-width: 16px;
    height: auto;
    padding: 0 4px;
    border-radius: 8px;
    text-align: center;
}
</style>
