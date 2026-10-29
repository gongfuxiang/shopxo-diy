<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div class="goods-price" :class="'theme' + theme" :style="card_style">
                <!-- 样式一 -->
                <template v-if="theme === '0'">
                    <price-block
                        :price-label="mock.price_label"
                        :price="mock.price"
                        :market-price="mock.market_price"
                        :price-label-style="price_label_style"
                        :price-style="price_style"
                        :symbol-style="price_symbol_style"
                        :market-style="market_style"
                        :show-label="is_show('price_label')"
                        :show-price="is_show('price')"
                        :show-market="is_show('market_price')"
                        :show-svip="false"
                        :market-gap="market_price_gap"
                    />
                    <div v-if="is_show('title') || (is_show('tags') && tag_before)" class="title mt-10" :style="is_show('title') ? title_style : ''">
                        <template v-if="is_show('tags') && tag_before">
                            <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                        </template>
                        <template v-if="is_show('title')">{{ mock.title }}</template>
                    </div>
                    <div v-if="is_show('brief')" class="brief" :style="brief_style">{{ mock.brief }}</div>
                    <div v-if="show_retail_meta_line" class="divider-h" :style="meta_divider_style"></div>
                    <div v-if="show_meta" class="meta flex-row jc-sb" :style="meta_style">
                        <span v-if="is_show('views')">浏览量: {{ mock.views }}</span>
                        <span v-if="is_show('stock')">库存: {{ mock.stock }}</span>
                        <span v-if="is_show('sales')">销量: {{ mock.sales }}</span>
                    </div>
                    <div v-if="is_show('tags') && !tag_before" class="tags flex-row flex-wrap gap-6 mt-10">
                        <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                    </div>
                </template>

                <!-- 样式二：标题与标签，售价旁是分享和收藏 -->
                <template v-else>
                    <div v-if="is_show('title') || (is_show('tags') && tag_before)" class="wholesale-head" :style="is_show('title') ? title_style : ''">
                        <template v-if="is_show('tags') && tag_before">
                            <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                        </template>
                        <template v-if="is_show('title')">{{ mock.title }}</template>
                    </div>
                    <div v-if="is_show('brief')" class="brief" :style="brief_style">{{ mock.brief }}</div>
                    <div v-if="is_show('tags') && !tag_before" class="tags flex-row flex-wrap gap-6 mt-8">
                        <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                    </div>
                    <div
                        v-if="is_show('price') || is_show('price_label') || is_show('market_price') || is_show('share') || is_show('collect')"
                        class="price-action flex-row align-c jc-sb"
                        :class="{ 'mt-12': is_show('title') || is_show('tags') }"
                    >
                        <div v-if="is_show('price') || is_show('price_label') || is_show('market_price')" class="flex-col" :style="market_gap_style">
                            <div v-if="is_show('price') || is_show('price_label')" class="flex-row align-c gap-8">
                                <span v-if="is_show('price_label')" class="member-tag" :style="member_tag_style">{{ mock.member_level }}</span>
                                <span v-if="is_show('price')" class="fw-b flex-row align-e">
                                    <span :style="price_symbol_style">¥</span>
                                    <span :style="price_style">{{ mock.wholesale_price }}</span>
                                </span>
                            </div>
                            <div v-if="is_show('market_price')" class="line-through" :style="market_style">¥ {{ mock.wholesale_origin }}</div>
                        </div>
                        <div v-if="is_show('share') || is_show('collect')" class="actions flex-row gap-16">
                            <div v-if="is_show('share')" class="action-item flex-col align-c gap-2" :style="action_style">
                                <image-empty
                                    v-if="share_img"
                                    :model-value="share_img"
                                    fit="contain"
                                    :style="action_img_style"
                                    :error-img-style="action_img_error_style"
                                ></image-empty>
                                <icon v-else :name="share_icon" :size="String(action_icon_size)" :color="action_color_css"></icon>
                                <span>{{ share_text }}</span>
                            </div>
                            <div v-if="is_show('collect')" class="action-item flex-col align-c gap-2" :style="action_style">
                                <image-empty
                                    v-if="collect_img"
                                    :model-value="collect_img"
                                    fit="contain"
                                    :style="action_img_style"
                                    :error-img-style="action_img_error_style"
                                ></image-empty>
                                <icon v-else :name="collect_icon" :size="String(action_icon_size)" :color="action_color_css"></icon>
                                <span>{{ collect_text }}</span>
                            </div>
                        </div>
                    </div>
                    <div v-if="show_wholesale_meta_line" class="divider-h" :style="meta_divider_style"></div>
                    <div v-if="show_meta" class="meta flex-row jc-sb" :style="meta_style">
                        <span v-if="is_show('views')">浏览量: {{ mock.views }}</span>
                        <span v-if="is_show('stock')">库存: {{ mock.stock }}</span>
                        <span v-if="is_show('sales')">销量: {{ mock.sales }}</span>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, margin_computer, radius_computer } from '@/utils';
import { fill_corner_radius, old_margin, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_price_retail_field_show, normalize_goods_price_fields } from '@/config/const/goods-detail-base';
import PriceBlock from '@/components/model-goods-detail-info/components/price-block.vue';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const mock = {
    price_label: '售价',
    price: '¥199.00',
    market_price: '¥299.00',
    title: '美的（Midea）电热水壶家用烧水壶小容量 0涂层 食品级304不锈钢 双层防烫 全钢无缝',
    brief: '食品级304不锈钢，双层防烫，1.5L小容量',
    views: '2560',
    stock: '1000',
    sales: '1000+',
    tags: ['活动标签', '商品标签'],
    member_level: '价格标签',
    wholesale_price: '12720.00',
    wholesale_origin: '15900.00',
};

const theme = ref('0');
const field_show = ref<string[]>([...goods_price_retail_field_show]);
const tag_before = ref(true);
const divider_show = ref(true);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const price_label_style = ref('');
const price_style = ref('');
const price_symbol_style = ref('color:#ff4d4f;font-size:14px;');
const market_style = ref('');
const market_price_gap = ref(8);
const market_gap_style = computed(() => `gap:${market_price_gap.value}px;`);
const title_style = ref('');
const brief_style = ref('');
const meta_style = ref('');
const meta_divider_style = ref('');
const tag_style = ref('');
const member_tag_style = ref('');
const action_style = ref('');
const action_color_css = ref('#999');
const action_icon_size = ref(18);
const action_img_style = ref('width:18px;height:18px;');
const action_img_error_style = ref('width:12px;');
const divider_style = ref('');
const share_text = ref('分享');
const share_icon = ref('share-circle');
const share_img = ref<any>(null);
const collect_text = ref('收藏');
const collect_icon = ref('collect');
const collect_img = ref<any>(null);

const is_show = (key: string) => field_show.value.includes(key);
const show_meta = computed(() => is_show('views') || is_show('stock') || is_show('sales'));
const has_retail_above_meta = computed(
    () => is_show('price') || is_show('price_label') || is_show('market_price') || is_show('title') || (is_show('tags') && tag_before.value)
);
const show_retail_meta_line = computed(() => divider_show.value && show_meta.value && has_retail_above_meta.value);
const has_wholesale_above_meta = computed(
    () => is_show('title') || is_show('tags') || is_show('price') || is_show('price_label') || is_show('market_price') || is_show('share') || is_show('collect')
);
const show_wholesale_meta_line = computed(() => divider_show.value && show_meta.value && has_wholesale_above_meta.value);

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            const t = String(content.theme ?? '0');
            theme.value = t === '1' ? '1' : '0';
            const next_fields = normalize_goods_price_fields(theme.value, content.field_show, content);
            field_show.value = next_fields;
            if (Array.isArray(content.field_show) && content.field_show.join(',') !== next_fields.join(',')) {
                content.field_show = next_fields;
            }
            tag_before.value = content.tag_position !== 'row';
            divider_show.value = content.divider_show !== false;
            share_text.value = String(content.share_text || '分享');
            if (content.share_icon === 'share' && content.share_icon_ready !== '1') {
                content.share_icon = 'share-circle';
            }
            if (!content.share_icon) {
                content.share_icon = 'share-circle';
            }
            if (content.share_icon_ready !== '1') {
                content.share_icon_ready = '1';
            }
            share_icon.value = String(content.share_icon);
            share_img.value = Array.isArray(content.share_img) && content.share_img.length > 0 ? content.share_img[0] : null;
            collect_text.value = String(content.collect_text || '收藏');
            collect_icon.value = String(content.collect_icon || 'collect');
            collect_img.value = Array.isArray(content.collect_img) && content.collect_img.length > 0 ? content.collect_img[0] : null;
        }
        if (style) {
            const old_orange = 'rgba(255, 140, 50, 1)';
            const main_red = 'rgba(255, 77, 79, 1)';
            if (style.price_bind_ready !== true) {
                const price = style.price_color === old_orange ? main_red : style.price_color;
                if (price) {
                    style.accent_color = price;
                }
                style.price_bind_ready = true;
            }
            if (!style.accent_color || style.accent_color === old_orange) {
                style.accent_color = main_red;
            }
            if (style.member_tag_bg === old_orange) {
                style.member_tag_bg = main_red;
            }
            style.price_color = style.accent_color;
            const common_view =
                style.common_style && typeof style.common_style === 'object'
                    ? ensure_module_outer_padding(style.common_style, 10)
                    : style.common_style;
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);

            fill_corner_radius(style, 'content_radius', 16);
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
            const card_margin = style.content_margin && typeof style.content_margin === 'object' ? style.content_margin : { ...old_margin };
            card_style.value = `${bg}${bg_img}${padding_computer(pad)}${margin_computer(card_margin)}${radius_computer(style.content_radius)}box-sizing:border-box;overflow:hidden;`;

            const accent = style.accent_color || style.price_color || '#ff4d4f';
            const price_label_pad =
                style.price_label_padding && typeof style.price_label_padding === 'object' ? padding_computer(style.price_label_padding) : '';
            price_label_style.value = `color:${style.price_label_color || accent};font-size:${style.price_label_size || 11}px;${price_label_pad}`;
            const ps = Number(style.price_size) || 22;
            price_style.value = `color:${accent};font-size:${ps}px;font-weight:bold;line-height:1.1;`;
            const symbol_size = Number(style.price_symbol_size) || 14;
            price_symbol_style.value = `color:${style.price_symbol_color || accent};font-size:${symbol_size}px;`;
            market_style.value = `color:${style.market_price_color || '#999'};font-size:${style.market_price_size || 12}px;`;
            const market_gap = Number(style.market_price_gap);
            market_price_gap.value = Number.isFinite(market_gap) ? market_gap : 8;

            title_style.value = `color:${style.title_color || '#333'};font-size:${style.title_size || 14}px;font-weight:${style.title_weight || 'bold'};line-height:1.45;`;
            if (style.brief_color == null) {
                style.brief_color = 'rgba(153, 153, 153, 1)';
            }
            if (style.brief_size == null || style.brief_size === '') {
                style.brief_size = 12;
            }
            const brief_size = Number(style.brief_size) || 12;
            if (style.brief_gap == null || style.brief_gap === '') {
                style.brief_gap = 6;
            }
            const brief_gap = Number(style.brief_gap);
            brief_style.value = `color:${style.brief_color || 'rgba(153, 153, 153, 1)'};font-size:${brief_size}px;line-height:1.5;margin-top:${Number.isFinite(brief_gap) ? brief_gap : 6}px;`;
            if (style.meta_gap == null || style.meta_gap === '') {
                style.meta_gap = 8;
            }
            const meta_gap = Number(style.meta_gap);
            const meta_space = Number.isFinite(meta_gap) ? meta_gap : 8;
            meta_style.value = `color:${style.meta_color || '#999'};font-size:${style.meta_size || 11}px;margin-top:${divider_show.value ? 0 : meta_space}px;`;
            const tag_radius = style.tag_radius && typeof style.tag_radius === 'object' ? radius_computer(style.tag_radius) : 'border-radius:3px;';
            const tag_pad = style.tag_padding && typeof style.tag_padding === 'object' ? padding_computer(style.tag_padding) : 'padding:2px 6px;';
            tag_style.value = `color:${style.tag_color || accent};border:1px solid ${style.tag_border_color || style.tag_color || accent};background:${style.tag_bg_color || '#fff'};font-size:${style.tag_size || 10}px;${tag_radius}${tag_pad}`;

            const member_radius =
                style.member_tag_radius && typeof style.member_tag_radius === 'object' ? radius_computer(style.member_tag_radius) : 'border-radius:4px;';
            const member_pad =
                style.member_tag_padding && typeof style.member_tag_padding === 'object' ? padding_computer(style.member_tag_padding) : 'padding:2px 6px;';
            member_tag_style.value = `background:${style.member_tag_bg || accent};color:${style.member_tag_color || '#fff'};font-size:${style.member_tag_size || 10}px;${member_radius}${member_pad}`;
            action_color_css.value = style.action_color || '#999';
            action_style.value = `color:${action_color_css.value};font-size:${style.action_size || 10}px;`;
            action_icon_size.value = Number(style.action_icon_size) || 18;
            action_img_style.value = `width:${action_icon_size.value}px;height:${action_icon_size.value}px;`;
            action_img_error_style.value = `width:${Math.max(10, Math.round(action_icon_size.value * 0.6))}px;`;
            const light_line = 'rgba(247, 247, 247, 1)';
            if (!style.divider_color || style.divider_color === 'rgba(240, 240, 240, 1)' || style.divider_color === 'rgba(240,240,240,1)') {
                style.divider_color = light_line;
            }
            divider_style.value = `background:${style.divider_color};`;
            meta_divider_style.value = `background:${style.divider_color};margin:${meta_space}px 0;`;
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
.brief {
    line-height: 1.5;
}
.title,
.wholesale-head {
    line-height: 1.45;
    .tag {
        display: inline-block;
        vertical-align: middle;
        margin-right: 6px;
    }
}
.tag {
    padding: 2px 6px;
    border-radius: 3px;
    line-height: 1.4;
}
.divider-h {
    height: 1px;
    margin: 12px 0;
}
.member-tag {
    padding: 2px 6px;
    border-radius: 4px;
    line-height: 1.3;
}
.line-through {
    text-decoration: line-through;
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
