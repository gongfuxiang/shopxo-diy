<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-price" :class="'theme' + theme" :style="card_style">
                <!-- 零售价格 -->
                <template v-if="theme === '0'">
                    <price-block
                        :price-label="mock.price_label"
                        :price="mock.price"
                        :market-price="mock.market_price"
                        :svip-price="mock.svip_price"
                        :price-label-style="price_label_style"
                        :price-style="price_style"
                        :market-style="market_style"
                        :svip-tag-style="svip_tag_style"
                        :svip-price-style="svip_price_style"
                        :svip-size-style="svip_size_style"
                        :svip-icon-img="svip_icon_img"
                        :svip-icon="svip_icon"
                        :svip-icon-color="svip_icon_color"
                        :svip-icon-size="svip_icon_size"
                        :show-label="is_show('price_label')"
                        :show-price="is_show('price')"
                        :show-market="is_show('market_price')"
                        :show-svip="is_show('svip')"
                    />
                    <div v-if="is_show('title')" class="title mt-10" :style="title_style">{{ mock.title }}</div>
                    <div v-if="show_meta" class="meta flex-row jc-sb mt-8" :style="meta_style">
                        <span v-if="is_show('origin_price')">原价: {{ mock.origin_price }}</span>
                        <span v-if="is_show('stock')">库存: {{ mock.stock }}</span>
                        <span v-if="is_show('sales')">销量: {{ mock.sales }}</span>
                    </div>
                    <div v-if="is_show('tags')" class="tags flex-row flex-wrap gap-6 mt-10">
                        <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                    </div>
                </template>

                <!-- 起批批发 -->
                <template v-else>
                    <template v-if="is_show('tiers')">
                        <div class="tier-row flex-row">
                            <div v-for="(tier, i) in mock.tiers" :key="i" class="tier-item flex-1 flex-col align-c gap-4">
                                <div class="tier-discount" :style="discount_style">
                                    <span class="num">{{ tier.discount }}</span><span class="unit">折</span>
                                </div>
                                <div class="tier-desc" :style="meta_style">{{ tier.desc }}</div>
                            </div>
                        </div>
                        <div
                            v-if="is_show('price') || is_show('market_price') || is_show('actions')"
                            class="divider-h"
                            :style="divider_style"
                        ></div>
                    </template>
                    <div
                        v-if="is_show('price') || is_show('market_price') || is_show('actions')"
                        class="price-action flex-row align-c jc-sb"
                    >
                        <div v-if="is_show('price') || is_show('market_price')" class="flex-col gap-4">
                            <div v-if="is_show('price')" class="flex-row align-c gap-8">
                                <span class="member-tag" :style="member_tag_style">{{ mock.member_level }}</span>
                                <span class="fw-b" :style="wholesale_price_style">¥ {{ mock.wholesale_price }}</span>
                            </div>
                            <div v-if="is_show('market_price')" class="line-through" :style="market_style">
                                ¥ {{ mock.wholesale_origin }}
                            </div>
                        </div>
                        <div v-if="is_show('actions')" class="actions flex-row gap-16">
                            <div class="action-item flex-col align-c gap-2" :style="action_style">
                                <icon name="share" :size="action_icon_size" :color="action_color_css"></icon>
                                <span>分享</span>
                            </div>
                            <div class="action-item flex-col align-c gap-2" :style="action_style">
                                <icon name="collect" :size="action_icon_size" :color="action_color_css"></icon>
                                <span>收藏</span>
                            </div>
                        </div>
                    </div>
                    <div v-if="is_show('coupons')" class="coupon-row flex-row align-c gap-8 mt-12">
                        <div class="flex-1 flex-row gap-6 oh">
                            <span
                                v-for="(c, i) in mock.coupons"
                                :key="i"
                                class="coupon-tag flex-shrink nowrap"
                                :style="coupon_style"
                            >
                                {{ c }}
                            </span>
                        </div>
                        <div class="flex-shrink nowrap" :style="action_style">
                            查看
                            <icon name="arrow-right" size="10" :color="action_color_css"></icon>
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer } from '@/utils';
import { old_padding, ensure_module_outer_padding } from '@/utils/common';
import {
    goods_price_retail_field_show,
    goods_price_wholesale_field_show,
    goods_price_theme_fields,
} from '@/config/const/goods-price';
import PriceBlock from '@/components/model-goods-info/components/price-block.vue';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const mock = {
    price_label: '到手价',
    price: '¥199.00',
    market_price: '售价¥299.00',
    svip_price: '¥26.00',
    title: '美的（Midea）电热水壶家用烧水壶小容量 0涂层 食品级304不锈钢 双层防烫 全钢无缝',
    origin_price: '¥299',
    stock: '1000',
    sales: '1000+',
    tags: ['活动标签', '商品标签'],
    tiers: [
        { discount: '8', desc: '1000台起批' },
        { discount: '8.5', desc: '≥2000台' },
    ],
    member_level: '普通会员',
    wholesale_price: '12720.00',
    wholesale_origin: '15900.00',
    coupons: ['满100减5元 | 已领取', '满20减5 | 已领取'],
};

const theme = ref('0');
const field_show = ref<string[]>([...goods_price_retail_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const price_label_style = ref('');
const price_style = ref('');
const market_style = ref('');
const svip_tag_style = ref('');
const svip_price_style = ref('');
const svip_size_style = ref('');
const svip_icon_img = ref<uploadList[]>([]);
const svip_icon = ref('');
const svip_icon_color = ref('#e8d3b0');
const svip_icon_size = ref(12);
const title_style = ref('');
const meta_style = ref('');
const tag_style = ref('');
const discount_style = ref('');
const member_tag_style = ref('');
const wholesale_price_style = ref('');
const coupon_style = ref('');
const action_style = ref('');
const action_color_css = ref('#999');
const action_icon_size = ref(18);
const divider_style = ref('');

const is_show = (key: string) => field_show.value.includes(key);
const show_meta = computed(() => is_show('origin_price') || is_show('stock') || is_show('sales'));

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            const t = String(content.theme ?? '0');
            theme.value = t === '1' ? '1' : '0';
            const allow = new Set(
                (theme.value === '1' ? goods_price_wholesale_field_show : goods_price_retail_field_show).map(String)
            );
            if (Array.isArray(content.field_show)) {
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value =
                    raw.length > 0 && filtered.length === 0 ? [...goods_price_theme_fields(theme.value)] : filtered;
            } else {
                field_show.value = [...goods_price_theme_fields(theme.value)];
            }
        }
        if (style) {
            const common_view =
                style.common_style && typeof style.common_style === 'object'
                    ? ensure_module_outer_padding(style.common_style, 10)
                    : style.common_style;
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
            card_style.value = `${bg}${bg_img}${padding_computer(pad)}border-radius:${radius}px;box-sizing:border-box;overflow:hidden;`;

            const accent = style.accent_color || style.price_color || '#ff4d4f';
            const pls = Number(style.price_label_size) || 11;
            const ps = Number(style.price_size) || 22;
            const ms = Number(style.market_price_size) || 12;
            price_label_style.value = `color:${style.price_label_color || accent};font-size:${pls}px;`;
            price_style.value = `color:${style.price_color || accent};font-size:${ps}px;font-weight:bold;line-height:1.1;`;
            market_style.value = `color:${style.market_price_color || '#999'};font-size:${ms}px;`;
            const sv = Number(style.svip_size) || 10;
            svip_size_style.value = `font-size:${sv}px;`;
            svip_tag_style.value = `background:${style.svip_tag_bg || '#2b2b2b'};color:${style.svip_tag_color || '#e8d3b0'};`;
            svip_price_style.value = `background:${style.svip_price_bg || '#f5e6c8'};color:${style.svip_price_color || '#333'};`;
            svip_icon_img.value = Array.isArray(style.svip_icon_img) ? style.svip_icon_img : [];
            svip_icon.value = String(style.svip_icon || '');
            svip_icon_color.value = style.svip_tag_color || '#e8d3b0';
            svip_icon_size.value = Math.max(10, sv);

            title_style.value = `color:${style.title_color || '#333'};font-size:${style.title_size || 14}px;font-weight:${style.title_weight || 'bold'};line-height:1.45;`;
            meta_style.value = `color:${style.meta_color || '#999'};font-size:${style.meta_size || 11}px;`;
            tag_style.value = `color:${style.tag_color || accent};border:1px solid ${style.tag_border_color || accent};background:${style.tag_bg_color || '#fff'};font-size:${style.tag_size || 10}px;`;

            const ds = Number(style.discount_size) || 22;
            discount_style.value = `color:${style.discount_color || accent};font-size:${ds}px;font-weight:bold;line-height:1;`;
            member_tag_style.value = `background:${style.member_tag_bg || accent};color:${style.member_tag_color || '#fff'};font-size:${style.member_tag_size || 10}px;`;
            wholesale_price_style.value = `color:${style.price_color || accent};font-size:${ps}px;`;
            coupon_style.value = `background:${style.coupon_bg || accent};color:${style.coupon_color || '#fff'};font-size:${style.coupon_size || 10}px;`;
            action_color_css.value = style.action_color || '#999';
            action_style.value = `color:${action_color_css.value};font-size:${style.action_size || 10}px;`;
            action_icon_size.value = Number(style.action_icon_size) || 18;
            divider_style.value = `background:${style.divider_color || '#f0f0f0'};`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-price {
    width: 100%;
    box-sizing: border-box;
}
.title {
    line-height: 1.45;
}
.tag {
    padding: 2px 6px;
    border-radius: 3px;
    line-height: 1.4;
}
.tier-discount .num {
    font-size: 1.15em;
}
.tier-discount .unit {
    font-size: 0.55em;
    margin-left: 1px;
}
.divider-h {
    height: 1px;
    margin: 4px 0 12px;
}
.member-tag {
    padding: 2px 6px;
    border-radius: 4px;
    line-height: 1.3;
}
.line-through {
    text-decoration: line-through;
}
.coupon-tag {
    padding: 2px 6px;
    border-radius: 3px;
    line-height: 1.4;
}
.nowrap {
    white-space: nowrap;
}
.mt-10 {
    margin-top: 10px;
}
.mt-8 {
    margin-top: 8px;
}
.mt-12 {
    margin-top: 12px;
}
.fw-b {
    font-weight: bold;
}
</style>
