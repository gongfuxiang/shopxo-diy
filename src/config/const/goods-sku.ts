import defaultCommon from './index';
import commonTop from './common-top';
import { old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品规格（独立模块）
 * 风格 theme 对应商品信息中的几种规格展示方式（商品信息本身不变）：
 *   0 缩略图（横排缩略图 + 更多）
 *   1 横条入口（图+标题+共N款）
 *   2 图文网格（图下文案 + 更多）
 *   3 浮层胶囊（图文胶囊 + 更多）
 * 规格数据由后台下发，DIY 仅选风格与样式
 */

export const goods_sku_themes = [
    { name: '缩略图', value: '0' },
    { name: '横条入口', value: '1' },
    { name: '图文网格', value: '2' },
    { name: '浮层胶囊', value: '3' },
] as const;

export const goods_sku_fields = [
    { name: '规格图', value: 'img' },
    { name: '规格名', value: 'name' },
    { name: '规格描述', value: 'desc' },
    { name: '更多入口', value: 'more' },
] as const;

export const goods_sku_field_show = goods_sku_fields.map((i) => i.value);

/** 各风格默认展示字段（描述仅浮层用） */
export const goods_sku_theme_fields = (theme: string): string[] => {
    const t = String(theme ?? '0');
    if (t === '1') return ['img', 'name', 'more'];
    if (t === '2') return ['img', 'name', 'more'];
    if (t === '3') return ['img', 'name', 'desc', 'more'];
    // 缩略图：无名称文案
    return ['img', 'more'];
};

export const apply_best_goods_sku_style = (s: Record<string, any>, theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const t = String(theme ?? '0');
    s.content_direction = '90deg';
    s.content_radius = 12;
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
    s.sku_img_size = 44;
    s.sku_item_gap = 8;
    s.sku_bg_color = 'rgba(245, 245, 245, 1)';
    s.sku_float_bg = 'rgba(245, 245, 245, 1)';
    s.sku_float_active_bg = 'rgba(255, 255, 255, 1)';
    s.sku_float_text_color = 'rgba(51, 51, 51, 1)';
    s.sku_float_desc_color = 'rgba(153, 153, 153, 1)';
    s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
    if (t === '3') {
        s.sku_count_color = 'rgba(153, 153, 153, 1)';
        s.sku_img_size = 36;
        s.sku_item_gap = 8;
    } else if (t === '1') {
        s.sku_img_size = 40;
        s.sku_item_gap = 8;
    } else if (t === '2') {
        s.sku_img_size = 48;
        s.sku_item_gap = 12;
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
        content_radius: number;
        content_padding: paddingStyle;
        sku_text_color: string;
        sku_text_size: number;
        sku_active_color: string;
        sku_active_size: number;
        sku_bg_color: string;
        sku_count_color: string;
        sku_count_size: number;
        sku_img_size: number;
        sku_item_gap: number;
        sku_float_bg: string;
        sku_float_active_bg: string;
        sku_float_text_color: string;
        sku_float_desc_color: string;
        common_style: object;
    };
};

const defaultGoodsSku: GoodsSkuComData = {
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
        content_radius: 12,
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
        sku_count_color: 'rgba(255, 77, 79, 1)',
        sku_count_size: 11,
        sku_img_size: 44,
        sku_item_gap: 8,
        sku_float_bg: 'rgba(245, 245, 245, 1)',
        sku_float_active_bg: 'rgba(255, 255, 255, 1)',
        sku_float_text_color: 'rgba(51, 51, 51, 1)',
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

export default defaultGoodsSku;
