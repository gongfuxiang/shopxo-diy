import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品规格（独立模块）
 * 风格 theme 对应商品信息中的几种规格展示方式（商品信息本身不变）：
 *   0 缩略图（横排缩略图 + 更多）
 *   1 横条（每个规格一块灰底，首个选中，共N款靠右）
 *   2 图文网格（图下四字文案 + 更多）
 *   3 浮层胶囊（图文胶囊，无副文案 + 更多）
 *   4 平铺选择（按层级在页面直接选，数量行右侧是库存，售价后是划线原价）
 * 规格数据由后台下发，DIY 仅选风格与样式。
 */

export const goods_sku_themes = [
    { name: '缩略图', value: '0' },
    { name: '横条入口', value: '1' },
    { name: '图文网格', value: '2' },
    { name: '浮层胶囊', value: '3' },
    { name: '平铺选择', value: '4' },
] as const;

export const goods_sku_fields = [
    { name: '规格图', value: 'img' },
    { name: '规格名', value: 'name' },
    { name: '更多入口', value: 'more' },
] as const;

export const goods_sku_field_show = goods_sku_fields.map((i) => i.value);

/** 各风格默认展示字段 */
export const goods_sku_theme_fields = (theme: string): string[] => {
    const t = String(theme ?? '0');
    if (t === '0') return ['img', 'more'];
    if (t === '4') return ['img', 'name'];
    return ['img', 'name', 'more'];
};

export const apply_best_goods_sku_style = (s: Record<string, any>, theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const t = String(theme ?? '0');
    s.content_direction = '90deg';
    s.content_radius = corner_radius(12);
    s.content_padding = {
        ...old_padding,
        padding: 12,
        padding_top: 12,
        padding_bottom: 12,
        padding_left: 12,
        padding_right: 12,
    };
    s.sku_text_color = 'rgba(51, 51, 51, 1)';
    s.sku_text_size = 12;
    s.sku_active_color = 'rgba(255, 77, 79, 1)';
    s.sku_active_size = 12;
    s.sku_count_color = 'rgba(255, 77, 79, 1)';
    s.sku_count_size = 11;
    s.sku_arrow_color = 'rgba(255, 77, 79, 1)';
    s.sku_arrow_size = 12;
    s.sku_img_size = 44;
    s.sku_item_gap = 8;
    s.sku_bg_color = 'rgba(245, 245, 245, 1)';
    s.sku_float_active_bg = 'rgba(255, 255, 255, 1)';
    s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
    if (t === '3') {
        s.sku_count_color = 'rgba(255, 77, 79, 1)';
        s.sku_img_size = 44;
        s.sku_item_gap = 8;
        s.sku_float_bg = 'rgba(245, 245, 245, 1)';
        s.sku_float_text_color = 'rgba(0, 0, 0, 1)';
    } else if (t === '1') {
        s.sku_img_size = 40;
        s.sku_item_gap = 8;
    } else if (t === '2') {
        s.sku_img_size = 48;
        s.sku_item_gap = 12;
    } else if (t === '4') {
        s.sku_img_size = 28;
        s.sku_item_gap = 8;
        s.sku_bg_color = 'rgba(245, 245, 245, 1)';
        s.sku_border_color = 'rgba(0, 0, 0, 0)';
        s.sku_dont_color = 'rgba(180, 179, 179, 1)';
        s.sku_dont_bg = 'rgba(255, 255, 255, 1)';
        s.sku_dont_border = 'rgba(235, 234, 234, 1)';
        s.sku_disabled_color = 'rgba(210, 207, 207, 1)';
        s.sku_disabled_bg = 'rgba(255, 255, 255, 1)';
        s.sku_disabled_border = 'rgba(213, 213, 213, 1)';
        s.flat_stock_gap = 8;
        s.flat_level_gap = 14;
        s.flat_value_gap = 8;
        s.flat_title_gap = 8;
        s.flat_name_color = 'rgba(51, 51, 51, 1)';
        s.flat_name_weight = '400';
        s.flat_name_size = 12;
        s.flat_price_color = 'rgba(255, 77, 79, 1)';
        s.flat_price_size = 16;
        s.flat_symbol_color = 'rgba(255, 77, 79, 1)';
        s.flat_symbol_size = 14;
        s.flat_market_color = 'rgba(153, 153, 153, 1)';
        s.flat_market_size = 12;
        s.flat_price_gap = 8;
        s.flat_stock_color = 'rgba(153, 153, 153, 1)';
        s.flat_stock_size = 12;
    } else {
        s.sku_img_size = 44;
        s.sku_item_gap = 8;
    }
};

export type GoodsSkuComData = {
    content: {
        content_top: object;
        /** 规格展示风格 */
        theme: string;
        field_show: string[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        sku_text_color: string;
        sku_text_size: number;
        sku_active_color: string;
        sku_active_size: number;
        sku_bg_color: string;
        /** 平铺未选边框，透明也占 1px，避免选中时把页面撑开 */
        sku_border_color: string;
        sku_dont_color: string;
        sku_dont_bg: string;
        sku_dont_border: string;
        sku_disabled_color: string;
        sku_disabled_bg: string;
        sku_disabled_border: string;
        sku_count_color: string;
        sku_count_size: number;
        sku_arrow_color: string;
        sku_arrow_size: number;
        sku_img_size: number;
        sku_item_gap: number;
        /** 平铺：数量输入与库存的间距 */
        flat_stock_gap: number;
        /** 平铺：规格层级之间的间距 */
        flat_level_gap: number;
        /** 平铺：同一层规格值之间的间距 */
        flat_value_gap: number;
        /** 平铺：规格标题与规格值之间的间距 */
        flat_title_gap: number;
        flat_name_color: string;
        flat_name_weight: string;
        flat_name_size: number;
        flat_price_color: string;
        flat_price_size: number;
        flat_symbol_color: string;
        flat_symbol_size: number;
        flat_market_color: string;
        flat_market_size: number;
        /** 平铺：售价与原价之间的间距 */
        flat_price_gap: number;
        flat_stock_color: string;
        flat_stock_size: number;
        sku_float_bg: string;
        sku_float_active_bg: string;
        sku_float_text_color: string;
        sku_float_desc_color: string;
        common_style: object;
    };
};

const defaultGoodsDetailSpec: GoodsSkuComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...goods_sku_theme_fields('0')],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(12),
        content_padding: {
            ...old_padding,
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 12,
            padding_right: 12,
        },
        sku_text_color: 'rgba(51, 51, 51, 1)',
        sku_text_size: 12,
        sku_active_color: 'rgba(255, 77, 79, 1)',
        sku_active_size: 12,
        sku_bg_color: 'rgba(245, 245, 245, 1)',
        sku_border_color: 'rgba(0, 0, 0, 0)',
        sku_dont_color: 'rgba(180, 179, 179, 1)',
        sku_dont_bg: 'rgba(255, 255, 255, 1)',
        sku_dont_border: 'rgba(235, 234, 234, 1)',
        sku_disabled_color: 'rgba(210, 207, 207, 1)',
        sku_disabled_bg: 'rgba(255, 255, 255, 1)',
        sku_disabled_border: 'rgba(213, 213, 213, 1)',
        sku_count_color: 'rgba(255, 77, 79, 1)',
        sku_count_size: 11,
        sku_arrow_color: 'rgba(255, 77, 79, 1)',
        sku_arrow_size: 12,
        sku_img_size: 44,
        sku_item_gap: 8,
        flat_stock_gap: 8,
        flat_level_gap: 14,
        flat_value_gap: 8,
        flat_title_gap: 8,
        flat_name_color: 'rgba(51, 51, 51, 1)',
        flat_name_weight: '400',
        flat_name_size: 12,
        flat_price_color: 'rgba(255, 77, 79, 1)',
        flat_price_size: 16,
        flat_symbol_color: 'rgba(255, 77, 79, 1)',
        flat_symbol_size: 14,
        flat_market_color: 'rgba(153, 153, 153, 1)',
        flat_market_size: 12,
        flat_price_gap: 8,
        flat_stock_color: 'rgba(153, 153, 153, 1)',
        flat_stock_size: 12,
        sku_float_bg: 'rgba(245, 245, 245, 1)',
        sku_float_active_bg: 'rgba(255, 255, 255, 1)',
        sku_float_text_color: 'rgba(0, 0, 0, 1)',
        sku_float_desc_color: 'rgba(153, 153, 153, 1)',
        common_style: {
            ...defaultCommon,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
            color_list: [{ color: 'rgba(245, 245, 245, 1)', color_percentage: undefined }],
        },
    },
};

export default defaultGoodsDetailSpec;
