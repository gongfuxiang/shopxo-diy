<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div v-if="show_bar" class="goods-shop" :style="card_style">
                <image-empty
                    v-if="is_show('logo')"
                    model-value=""
                    fit="cover"
                    class="logo flex-shrink"
                    :style="logo_style"
                ></image-empty>
                <div v-if="show_main" class="main flex-1 oh">
                    <div v-if="is_show('name') || is_show('badge')" class="name-row">
                        <div v-if="is_show('badge')" class="badges flex-shrink" :style="badge_group_style">
                            <image-empty
                                v-for="(src, index) in badges"
                                :key="index"
                                :model-value="src"
                                fit="contain"
                                class="badge"
                                :style="badge_style"
                            ></image-empty>
                        </div>
                        <span v-if="is_show('name')" class="name text-line-1" :style="name_style">{{ mock.name }}</span>
                    </div>
                    <div
                        v-if="is_show('desc')"
                        class="desc"
                        :class="desc_row === '2' ? 'text-line-2' : 'text-line-1'"
                        :style="desc_style"
                    >
                        {{ mock.desc }}
                    </div>
                </div>
                <icon
                    v-if="is_show('arrow')"
                    class="arrow flex-shrink"
                    name="arrow-right"
                    :size="String(arrow_size)"
                    :color="arrow_color"
                ></icon>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_shop_field_show, normalize_goods_shop_content } from '@/config/const/plugins-goods-detail-shop';
import { commonStore } from '@/store';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const common_store = commonStore();

/** DIY 预览文案，店铺数据由后台按当前商品下发 */
const mock = {
    name: 'FILA',
    desc: 'FILA，中文名爱购商城，创建于1911年意大利Biella小镇，现在已经是百年运动时尚品牌。',
};

/** 预览用两枚不同认证标：认证、保证金。真实图标由店铺认证图标统一下发 */
const badges = computed(() => {
    const host = String(common_store.common?.config?.attachment_host || '').replace(/\/$/, '');
    const base = host || (import.meta.env.VITE_APP_BASE_API == '/dev-admin' ? 'http://shopxo.com' : '');
    const auth = `${base}/static/diy/images/components/model-shop/auth.png`;
    const bond = `${base}/static/diy/images/components/model-plugins-goods-detail-shop/goods-shop-bond.png`;
    return [auth, bond];
});

const field_show = ref<string[]>([...goods_shop_field_show]);
const desc_row = ref('2');
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const logo_style = ref('');
const badge_style = ref('');
const badge_group_style = ref('');
const name_style = ref('');
const desc_style = ref('');
const arrow_color = ref('rgba(204, 204, 204, 1)');
const arrow_size = ref(14);

const is_show = (key: string) => field_show.value.includes(key);
const show_main = computed(() => is_show('name') || is_show('badge') || is_show('desc'));
const show_bar = computed(() => show_main.value || is_show('logo') || is_show('arrow'));

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            normalize_goods_shop_content(content);
            desc_row.value = String(content.desc_row) === '1' ? '1' : '2';
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_shop_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...goods_shop_field_show] : filtered;
            } else {
                field_show.value = [...goods_shop_field_show];
            }
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            fill_corner_radius(style, 'content_radius', 8);
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : {
                          ...old_padding,
                          padding: 10,
                          padding_top: 10,
                          padding_bottom: 10,
                          padding_left: 10,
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
            card_style.value = `${bg}${bg_img}${radius_computer(style.content_radius)}overflow:hidden;${padding_computer(pad)}`;

            const logo = Number(style.logo_size) || 48;
            const logo_radius = Number(style.logo_radius);
            logo_style.value = `width:${logo}px;height:${logo}px;border-radius:${Number.isFinite(logo_radius) ? logo_radius : 4}px;`;
            const badge = Number(style.badge_size) || 16;
            badge_style.value = `width:${badge}px;height:${badge}px;`;
            const mid = Number(style.badge_gap);
            const mid_gap = Number.isFinite(mid) ? mid : 4;
            const name_gap = Number(style.badge_name_gap);
            const right_gap = Number.isFinite(name_gap) ? name_gap : 4;
            badge_group_style.value = `gap:${mid_gap}px;${is_show('name') ? `margin-right:${right_gap}px;` : ''}`;
            name_style.value = `color:${style.name_color || 'rgba(51, 51, 51, 1)'};font-size:${Number(style.name_size) || 14}px;font-weight:${style.name_typeface || 'bold'};`;
            desc_style.value = `color:${style.desc_color || 'rgba(153, 153, 153, 1)'};font-size:${Number(style.desc_size) || 12}px;`;
            arrow_color.value = style.arrow_color || 'rgba(204, 204, 204, 1)';
            arrow_size.value = Number(style.arrow_size) || 14;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-shop {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
}
.logo,
.badge {
    display: block;
    overflow: hidden;
}
.main {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
}
.name-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    min-width: 0;
}
.badges {
    display: flex;
    flex-direction: row;
    align-items: center;
}
.name {
    min-width: 0;
    line-height: 1.3;
}
.desc {
    line-height: 1.4;
}
.text-line-1 {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
.text-line-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
