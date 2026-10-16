<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <!-- 样式一：顶部大图 + 缩略图规格 + 到手价卡 -->
            <div v-if="theme === '0'" class="goods-info" :style="radius_css_var">
                <div class="hero re">
                    <div class="hero-img">
                        <image-empty v-model="hero_img" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                    </div>
                    <div v-if="show_hero_dots" class="hero-dots flex-row align-c jc-c gap-4">
                        <span class="dot active" :style="`background:${accent_css};`"></span>
                        <span class="dot" :style="indicator_dot_style"></span>
                        <span class="dot" :style="indicator_dot_style"></span>
                    </div>
                    <div v-if="is_show('sku')" class="sku-thumbs hero-sku flex-row align-c gap-8" :style="`padding:0 ${pad_x}px;`">
                        <div
                            v-for="(item, index) in mock.sku_list"
                            :key="index"
                            class="thumb-item flex-shrink"
                            :class="{ active: index === 0 }"
                            :style="index === 0 ? `${thumb_active_style};${sku_img_box_style}` : sku_img_box_style"
                        >
                            <image-empty v-model="sku_img" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                        </div>
                        <div class="sku-more flex-shrink nowrap" :style="sku_count_style">
                            {{ mock.sku_count_text }}
                            <icon name="arrow-right" size="10" :color="sku_count_color_css"></icon>
                        </div>
                    </div>
                </div>
                <div v-if="show_retail_card" class="info-card" :style="card_overlap_style">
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
                </div>
            </div>

            <!-- 样式二：顶部大图 + 横条规格 + 到手价卡 -->
            <div v-else-if="theme === '1'" class="goods-info" :style="radius_css_var">
                <div class="hero re">
                    <div class="hero-img">
                        <image-empty v-model="hero_img" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                    </div>
                    <div v-if="show_hero_dots" class="hero-dots flex-row align-c jc-c gap-4">
                        <span class="dot active" :style="`background:${accent_css};`"></span>
                        <span class="dot" :style="indicator_dot_style"></span>
                    </div>
                </div>
                <div v-if="is_show('sku') || show_retail_card" class="info-card" :style="card_overlap_style">
                    <div v-if="is_show('sku')" class="sku-bar flex-row align-c gap-8" :class="{ 'mb-10': show_retail_card }">
                        <div class="sku-bar-item flex-1 flex-row align-c gap-8" :style="sku_bar_style">
                            <div class="bar-thumb flex-shrink" :style="sku_img_box_style">
                                <image-empty v-model="sku_img" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                            </div>
                            <div class="flex-1 oh text-line-1" :style="sku_text_style">{{ mock.sku_bar_title }}</div>
                            <div class="flex-shrink nowrap flex-row align-c" :style="sku_count_style">
                                {{ mock.sku_count_short }}
                                <icon name="arrow-right" size="10" :color="sku_count_color_css"></icon>
                            </div>
                        </div>
                    </div>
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
                </div>
            </div>

            <!-- 样式三：顶部大图 + 到手价卡 + 底部图文规格 -->
            <div v-else-if="theme === '2'" class="goods-info" :style="radius_css_var">
                <div class="hero re">
                    <div class="hero-img">
                        <image-empty v-model="hero_img" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                    </div>
                    <div v-if="show_hero_dots" class="hero-dots flex-row align-c jc-c gap-4">
                        <span class="dot active" :style="`background:${accent_css};`"></span>
                        <span class="dot" :style="indicator_dot_style"></span>
                        <span class="dot" :style="indicator_dot_style"></span>
                    </div>
                </div>
                <div v-if="show_retail_card || is_show('sku')" class="info-card" :style="card_overlap_style">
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
                    <div v-if="is_show('sku')" class="sku-grid flex-row align-start gap-12 mt-14">
                        <div
                            v-for="(item, index) in mock.sku_grid"
                            :key="index"
                            class="sku-grid-item flex-col align-c flex-shrink"
                            :style="sku_grid_item_style"
                        >
                            <div
                                class="grid-thumb"
                                :class="{ active: index === 0 }"
                                :style="index === 0 ? `${grid_active_style};${sku_img_box_style}` : sku_img_box_style"
                            >
                                <image-empty v-model="sku_img" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                            </div>
                            <div class="grid-name text-line-1" :style="index === 0 ? sku_active_text_style : sku_text_style">{{ item.name }}</div>
                        </div>
                        <div class="sku-more sku-more-grid flex-row align-c flex-shrink nowrap" :style="`${sku_count_style};${sku_more_grid_style}`">
                            {{ mock.sku_count_text }}
                            <icon name="arrow-right" size="10" :color="sku_count_color_css"></icon>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 样式四：大图浮层胶囊规格 + 到手价卡 -->
            <div v-else-if="theme === '3'" class="goods-info theme3" :style="radius_css_var">
                <div class="hero re hero-tall">
                    <div class="hero-img">
                        <image-empty v-model="hero_img" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                    </div>
                    <div v-if="show_hero_dots" class="hero-dots flex-row align-c jc-c gap-4">
                        <span class="dot active" :style="`background:${accent_css};`"></span>
                        <span class="dot" :style="indicator_dot_style"></span>
                    </div>
                    <div v-if="is_show('sku')" class="float-sku flex-row align-c gap-8" :style="`padding:0 ${pad_x}px;`">
                        <div
                            v-for="(item, index) in mock.sku_float"
                            :key="index"
                            class="float-item flex-row align-c gap-6 flex-shrink"
                            :class="{ active: index === 0 }"
                            :style="index === 0 ? float_active_style : float_item_style"
                        >
                            <div class="float-thumb flex-shrink" :style="sku_img_box_style">
                                <image-empty v-model="sku_img" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                            </div>
                            <div class="flex-col gap-2 oh">
                                <div class="text-line-1" :style="index === 0 ? float_name_active_style : float_name_style">{{ item.name }}</div>
                                <div class="text-line-1" :style="index === 0 ? float_desc_active_style : float_desc_style">{{ item.desc }}</div>
                            </div>
                        </div>
                        <div class="sku-more flex-shrink nowrap" :style="sku_count_style">
                            {{ mock.sku_count_text }}
                            <icon name="arrow-right" size="10" :color="sku_count_color_css"></icon>
                        </div>
                    </div>
                </div>
                <div v-if="show_retail_card" class="info-card" :style="card_overlap_style">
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
                </div>
            </div>

            <!-- 样式五：顶部大图 + 批发折扣 -->
            <div v-else class="goods-info" :style="radius_css_var">
                <div class="hero re">
                    <div class="hero-img">
                        <image-empty v-model="hero_img" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                    </div>
                    <div v-if="show_hero_dots" class="hero-dots flex-row align-c jc-c gap-4">
                        <span class="dot active" :style="`background:${discount_css};`"></span>
                        <span class="dot" :style="indicator_dot_style"></span>
                    </div>
                </div>
                <div v-if="show_wholesale_card" class="info-card wholesale" :style="card_overlap_style">
                    <template v-if="is_show('tiers')">
                        <div class="tier-row flex-row">
                            <div v-for="(tier, i) in mock.tiers" :key="i" class="tier-item flex-1 flex-col align-c gap-4">
                                <div class="tier-discount" :style="discount_style">
                                    <span class="num">{{ tier.discount }}</span><span class="unit">折</span>
                                </div>
                                <div class="tier-desc" :style="meta_style">{{ tier.desc }}</div>
                            </div>
                        </div>
                        <div v-if="is_show('price') || is_show('market_price') || is_show('actions')" class="divider-h" :style="divider_style"></div>
                    </template>
                    <div v-if="is_show('price') || is_show('market_price') || is_show('actions')" class="price-action flex-row align-c jc-sb">
                        <div v-if="is_show('price') || is_show('market_price')" class="flex-col gap-4">
                            <div v-if="is_show('price')" class="flex-row align-c gap-8">
                                <span class="member-tag" :style="member_tag_style">{{ mock.member_level }}</span>
                                <span class="fw-b" :style="wholesale_price_style">¥ {{ mock.wholesale_price }}</span>
                            </div>
                            <div v-if="is_show('market_price')" class="line-through" :style="market_style">¥ {{ mock.wholesale_origin }}</div>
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
                            <span v-for="(c, i) in mock.coupons" :key="i" class="coupon-tag flex-shrink nowrap" :style="coupon_style">
                                {{ c }}
                            </span>
                        </div>
                        <div class="flex-shrink nowrap" :style="action_style">
                            查看
                            <icon name="arrow-right" size="10" :color="action_color_css"></icon>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer } from '@/utils';
import { old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_info_retail_field_show, goods_info_wholesale_field_show } from '@/config/const/goods-info';
import PriceBlock from './components/price-block.vue';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** DIY 预览主图为空时走 image-empty 的 empty.png（与导航组一致） */
const hero_img = ref<any>({});
const sku_img = ref<any>({});

/** DIY 预览 mock，真实商品数据由后台下发 */
const mock = {
    /** 预览主图数量；真实环境取商品相册长度 */
    hero_count: 3,
    price_label: '到手价',
    price: '¥199.00',
    market_price: '售价¥299.00',
    svip_price: '¥26.00',
    title: '美的（Midea）电热水壶家用烧水壶小容量 0涂层 食品级304不锈钢 双层防烫 全钢无缝',
    origin_price: '¥299',
    stock: '1000',
    sales: '1000+',
    tags: ['活动标签', '商品标签'],
    sku_count_text: '6款可选',
    sku_count_short: '共6款',
    sku_bar_title: '家庭时光-32P 彩色磁力积木',
    sku_list: [{}, {}, {}, {}],
    sku_grid: [
        { name: '蓝色云朵' },
        { name: '黄色小鸭' },
        { name: '粉色兔子' },
        { name: '绿色青蛙' },
    ],
    sku_float: [
        { name: '蓝色云朵', desc: '蕾丝花边' },
        { name: '黄色小鸭', desc: '卡通印花' },
    ],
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
const field_show = ref<string[]>([...goods_info_retail_field_show]);
/** 主图 ≤1 张时不展示滑块 */
const show_hero_dots = computed(() => mock.hero_count > 1);
const is_show = (key: string) => field_show.value.includes(key);
const show_meta = computed(() => is_show('origin_price') || is_show('stock') || is_show('sales'));
const show_retail_card = computed(
    () =>
        is_show('price') ||
        is_show('price_label') ||
        is_show('market_price') ||
        is_show('svip') ||
        is_show('title') ||
        show_meta.value ||
        is_show('tags')
);
const show_wholesale_card = computed(
    () => is_show('tiers') || is_show('price') || is_show('market_price') || is_show('actions') || is_show('coupons')
);
const pad_x = ref(14);
const content_radius = ref(16);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const radius_css_var = computed(() => `--gi-radius:${content_radius.value}px;`);
/** 信息卡上叠主图，圆角区域由主图填满 */
const card_overlap_style = computed(() => {
    const r = content_radius.value;
    if (r <= 0) {
        return card_style.value;
    }
    return `${card_style.value};margin-top:-${r}px;`;
});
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
const thumb_active_style = ref('');
const grid_active_style = ref('');
const sku_bar_style = ref('');
const sku_text_style = ref('');
const sku_active_text_style = ref('');
const sku_count_style = ref('');
const sku_count_color_css = ref('#ff4d4f');
const sku_img_box_style = ref('width:44px;height:44px;');
const sku_img_error_style = ref('width:60%;max-width:28px;');
const sku_grid_item_style = ref('width:44px;');
const sku_more_grid_style = ref('height:44px;');
const accent_css = ref('#ff4d4f');
const discount_css = ref('#ff8c32');
const indicator_dot_style = ref('background:rgba(255,255,255,0.75);');
const float_item_style = ref('');
const float_active_style = ref('');
const float_name_style = ref('');
const float_name_active_style = ref('');
const float_desc_style = ref('');
const float_desc_active_style = ref('');
const discount_style = ref('');
const wholesale_price_style = ref('');
const member_tag_style = ref('');
const coupon_style = ref('');
const action_style = ref('');
const action_color_css = ref('#999');
const action_icon_size = ref(18);
const divider_style = ref('background:rgba(240,240,240,1);');

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            const t = String(content.theme ?? '0');
            theme.value = ['0', '1', '2', '3', '4'].includes(t) ? t : '0';
            const allow = new Set(
                (theme.value === '4' ? goods_info_wholesale_field_show : goods_info_retail_field_show).map(String)
            );
            if (Array.isArray(content.field_show)) {
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k) => allow.has(k));
                // 有数据但与当前风格完全不匹配时，回退默认；空数组表示刻意全关
                field_show.value =
                    raw.length > 0 && filtered.length === 0
                        ? theme.value === '4'
                            ? [...goods_info_wholesale_field_show]
                            : [...goods_info_retail_field_show]
                        : filtered;
            } else {
                field_show.value = theme.value === '4' ? [...goods_info_wholesale_field_show] : [...goods_info_retail_field_show];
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
                    : { ...old_padding, padding: 14, padding_top: 14, padding_bottom: 14, padding_left: 14, padding_right: 14 };
            pad_x.value = Number(pad.padding_left) || 14;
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
            card_style.value = `${bg}${bg_img}border-radius:${radius}px ${radius}px 0 0;overflow:hidden;${padding_computer(pad)};--content-radius:${radius}px;`;
            content_radius.value = Number(radius) || 0;

            const accent = style.accent_color || style.price_color || style.sku_active_color || '#ff4d4f';
            accent_css.value = accent;
            indicator_dot_style.value = `background:${style.indicator_color || 'rgba(255,255,255,0.75)'};`;
            price_label_style.value = `color:${style.price_label_color || accent};font-size:${style.price_label_size || 11}px;`;
            price_style.value = `color:${style.price_color || accent};font-size:${style.price_size || 22}px;font-weight:bold;`;
            market_style.value = `color:${style.market_price_color || '#999'};font-size:${style.market_price_size || 12}px;`;
            const svip_s = style.svip_size || 10;
            svip_size_style.value = `font-size:${svip_s}px;`;
            svip_tag_style.value = `background:${style.svip_tag_bg || '#2b2b2b'};color:${style.svip_tag_color || '#e8d3b0'};`;
            svip_price_style.value = `background:${style.svip_price_bg || '#f5e6c8'};color:${style.svip_price_color || '#333'};`;
            svip_icon_img.value = Array.isArray(style.svip_icon_img) ? style.svip_icon_img : [];
            svip_icon.value = style.svip_icon || '';
            svip_icon_color.value = style.svip_tag_color || '#e8d3b0';
            svip_icon_size.value = Math.max(10, Number(svip_s) + 2);
            title_style.value = `color:${style.title_color || '#333'};font-size:${style.title_size || 14}px;font-weight:${style.title_weight || 'bold'};`;
            meta_style.value = `color:${style.meta_color || '#999'};font-size:${style.meta_size || 11}px;`;
            tag_style.value = `color:${style.tag_color || accent};border:1px solid ${style.tag_border_color || accent};background:${style.tag_bg_color || '#fff'};font-size:${style.tag_size || 10}px;`;
            thumb_active_style.value = `border-color:${accent};`;
            grid_active_style.value = `box-shadow:inset 0 0 0 1.5px ${accent};`;
            sku_bar_style.value = `background:${style.sku_bg_color || '#f5f5f5'};`;
            const sku_ts = style.sku_text_size || 12;
            const sku_as = style.sku_active_size || 12;
            sku_text_style.value = `color:${style.sku_text_color || '#333'};font-size:${sku_ts}px;`;
            sku_active_text_style.value = `color:${style.sku_active_color || accent};font-size:${sku_as}px;`;
            const count_c = style.sku_count_color || accent;
            const count_s = style.sku_count_size || 11;
            sku_count_color_css.value = count_c;
            sku_count_style.value = `color:${count_c};font-size:${count_s}px;`;
            const img_s = Number(style.sku_img_size) || 44;
            sku_img_box_style.value = `width:${img_s}px;height:${img_s}px;`;
            sku_img_error_style.value = `width:${Math.max(14, Math.round(img_s * 0.55))}px;`;
            sku_grid_item_style.value = `width:${img_s}px;`;
            sku_more_grid_style.value = `height:${img_s}px;`;
            float_item_style.value = `background:${style.sku_float_bg || 'rgba(0,0,0,0.45)'};`;
            float_active_style.value = `background:${style.sku_float_active_bg || '#fff'};border:1px solid ${accent};`;
            float_name_style.value = `color:${style.sku_float_text_color || '#fff'};font-size:${sku_ts}px;`;
            float_name_active_style.value = `color:${style.sku_text_color || '#333'};font-size:${sku_as}px;`;
            const desc_s = Math.max(10, sku_ts - 1);
            float_desc_style.value = `color:${style.sku_float_desc_color || 'rgba(255,255,255,0.75)'};font-size:${desc_s}px;`;
            float_desc_active_style.value = `color:${style.meta_color || '#999'};font-size:${desc_s}px;`;
            discount_style.value = `color:${style.discount_color || '#ff8c32'};font-size:${style.discount_size || 22}px;font-weight:bold;`;
            discount_css.value = style.discount_color || style.accent_color || '#ff8c32';
            // 批发会员价走「现价」颜色与字号
            wholesale_price_style.value = `color:${style.price_color || style.discount_color || '#ff8c32'};font-size:${style.price_size || 20}px;font-weight:bold;`;
            member_tag_style.value = `background:${style.member_tag_bg || '#ff8c32'};color:${style.member_tag_color || '#fff'};font-size:${style.member_tag_size || 10}px;`;
            coupon_style.value = `background:${style.coupon_bg || '#ff8c32'};color:${style.coupon_color || '#fff'};font-size:${style.coupon_size || 10}px;`;
            action_color_css.value = style.action_color || '#999';
            action_style.value = `color:${action_color_css.value};font-size:${style.action_size || 10}px;`;
            action_icon_size.value = Number(style.action_icon_size) || 18;
            divider_style.value = `background:${style.divider_color || 'rgba(240,240,240,1)'};`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-info {
    width: 100%;
}
.hero {
    width: 100%;
    background: #f5f5f5;
}
.hero-img {
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1;
    background: #f4fcff;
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
    bottom: 88px;
    z-index: 2;
}
.hero:not(:has(.hero-sku)):not(:has(.float-sku)) .hero-dots {
    /* 避开上叠信息卡，与卡片顶边留出空隙 */
    bottom: calc(var(--gi-radius, 16px) + 20px);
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
.hero-sku {
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(var(--gi-radius, 16px) + 12px);
    z-index: 3;
}
.float-sku {
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(var(--gi-radius, 16px) + 14px);
    z-index: 3;
}
.theme3 .float-sku {
    bottom: calc(var(--gi-radius, 16px) + 14px);
}
.info-card {
    box-sizing: border-box;
    position: relative;
    z-index: 1;
    margin-top: 0;
}
.goods-info:has(.hero-sku) .hero-dots {
    bottom: calc(var(--gi-radius, 16px) + 72px);
}
.theme3 .hero:has(.float-sku) .hero-dots {
    bottom: calc(var(--gi-radius, 16px) + 76px);
}
.theme3 .hero {
    margin-bottom: 0;
    background: transparent;
}
.thumb-item {
    border-radius: 6px;
    border: 1px solid transparent;
    overflow: hidden;
    background: #f4fcff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
    box-sizing: border-box;
    &.active {
        border-width: 1px;
        border-style: solid;
    }
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.bar-thumb,
.float-thumb {
    border-radius: 4px;
    flex-shrink: 0;
    overflow: hidden;
    background: #f4fcff;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.grid-thumb {
    border-radius: 6px;
    box-sizing: border-box;
    overflow: hidden;
    background: #f4fcff;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.sku-bar-item {
    padding: 8px 10px;
    border-radius: 8px;
    min-width: 0;
}
.sku-more {
    font-size: 11px;
    line-height: 1.2;
}
.sku-grid-item {
    gap: 6px;
}
.grid-name {
    width: 100%;
    text-align: center;
    line-height: 1.3;
}
.float-item {
    padding: 6px 8px;
    border-radius: 8px;
    max-width: 140px;
    border: 1px solid transparent;
}
.tag {
    padding: 2px 6px;
    border-radius: 3px;
    line-height: 1.4;
}
.title {
    line-height: 1.45;
}
.tier-row {
    padding-bottom: 12px;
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
    padding: 3px 8px;
    border-radius: 4px;
}
.nowrap {
    white-space: nowrap;
}
.size-10 {
    font-size: 10px;
}
.size-11 {
    font-size: 11px;
}
</style>
