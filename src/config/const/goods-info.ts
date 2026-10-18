import defaultCommon from './index';
import commonTop from './common-top';
import { old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品信息
 * 0 样式一：顶部缩略图规格 + 到手价卡
 * 1 样式二：顶部横条规格 + 到手价卡
 * 2 样式三：到手价卡 + 底部图文规格
 * 3 样式四：浮层胶囊规格 + 到手价卡
 * 4 样式五：批发折扣 + 会员价/分享收藏 + 优惠
 * 商品数据由后台下发，DIY 仅选风格与样式；主图始终展示
 */

/** 零售风格（0–3）可显隐字段 */
export const goods_info_retail_fields = [
    { name: '价格', value: 'price' },
    { name: '价格标签', value: 'price_label' },
    { name: '原价', value: 'market_price' },
    { name: 'SVIP价', value: 'svip' },
    { name: '标题', value: 'title' },
    { name: '信息原价', value: 'origin_price' },
    { name: '库存', value: 'stock' },
    { name: '销量', value: 'sales' },
    { name: '标签', value: 'tags' },
    { name: '规格', value: 'sku' },
] as const;

/** 批发风格（4）可显隐字段 */
export const goods_info_wholesale_fields = [
    { name: '批发折扣', value: 'tiers' },
    { name: '会员价', value: 'price' },
    { name: '原价', value: 'market_price' },
    { name: '分享收藏', value: 'actions' },
    { name: '优惠券', value: 'coupons' },
] as const;

export const goods_info_retail_field_show = goods_info_retail_fields.map((i) => i.value);
export const goods_info_wholesale_field_show = goods_info_wholesale_fields.map((i) => i.value);

export type GoodsInfoComData = {
    content: {
        content_top: object;
        theme: string;
        /** 除主图外各区块是否展示 */
        field_show: string[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: number; // 卡片圆角，默认与预览一致 16
        content_padding: paddingStyle;
        /** 主色（价格/标签/选中/指示器选中） */
        accent_color: string;
        /** 指示器未选中色 */
        indicator_color: string;
        price_label_color: string;
        price_label_size: number;
        price_color: string;
        price_size: number;
        market_price_color: string;
        market_price_size: number;
        /** SVIP 角标 */
        svip_tag_bg: string;
        svip_tag_color: string;
        svip_price_bg: string;
        svip_price_color: string;
        svip_size: number;
        /** SVIP 左侧图标（图片优先，否则用 icon 字体，都无则显示文字 SVIP） */
        svip_icon_img: uploadList[];
        svip_icon: string;
        title_color: string;
        title_size: number;
        title_weight: string;
        meta_color: string;
        meta_size: number;
        tag_color: string;
        tag_border_color: string;
        tag_bg_color: string;
        tag_size: number;
        sku_text_color: string;
        sku_text_size: number;
        sku_active_color: string;
        sku_active_size: number;
        sku_bg_color: string;
        sku_count_color: string;
        sku_count_size: number;
        /** 规格缩略图边长 */
        sku_img_size: number;
        /** 样式四浮层规格 */
        sku_float_bg: string;
        sku_float_active_bg: string;
        sku_float_text_color: string;
        sku_float_desc_color: string;
        /** 样式五 */
        discount_color: string;
        discount_size: number;
        member_tag_bg: string;
        member_tag_color: string;
        member_tag_size: number;
        coupon_bg: string;
        coupon_color: string;
        coupon_size: number;
        action_color: string;
        action_size: number;
        action_icon_size: number;
        divider_color: string;
        common_style: object;
    };
};

const defaultGoodsInfo: GoodsInfoComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...goods_info_retail_field_show],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: 16,
        content_padding: {
            ...old_padding,
            padding: 14,
            padding_top: 14,
            padding_bottom: 14,
            padding_left: 14,
            padding_right: 14,
        },
        accent_color: 'rgba(255, 77, 79, 1)',
        indicator_color: 'rgba(255, 255, 255, 0.75)',
        price_label_color: 'rgba(255, 77, 79, 1)',
        price_label_size: 11,
        price_color: 'rgba(255, 77, 79, 1)',
        price_size: 22,
        market_price_color: 'rgba(153, 153, 153, 1)',
        market_price_size: 12,
        svip_tag_bg: 'rgba(43, 43, 43, 1)',
        svip_tag_color: 'rgba(232, 211, 176, 1)',
        svip_price_bg: 'rgba(245, 230, 200, 1)',
        svip_price_color: 'rgba(51, 51, 51, 1)',
        svip_size: 10,
        svip_icon_img: [],
        svip_icon: '',
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 14,
        title_weight: 'bold',
        meta_color: 'rgba(153, 153, 153, 1)',
        meta_size: 11,
        tag_color: 'rgba(255, 77, 79, 1)',
        tag_border_color: 'rgba(255, 77, 79, 1)',
        tag_bg_color: 'rgba(255, 255, 255, 1)',
        tag_size: 10,
        sku_text_color: 'rgba(51, 51, 51, 1)',
        sku_text_size: 12,
        sku_active_color: 'rgba(255, 77, 79, 1)',
        sku_active_size: 12,
        sku_bg_color: 'rgba(245, 245, 245, 1)',
        sku_count_color: 'rgba(255, 77, 79, 1)',
        sku_count_size: 11,
        sku_img_size: 44,
        sku_float_bg: 'rgba(0, 0, 0, 0.45)',
        sku_float_active_bg: 'rgba(255, 255, 255, 1)',
        sku_float_text_color: 'rgba(255, 255, 255, 1)',
        sku_float_desc_color: 'rgba(255, 255, 255, 0.75)',
        discount_color: 'rgba(255, 140, 50, 1)',
        discount_size: 22,
        member_tag_bg: 'rgba(255, 140, 50, 1)',
        member_tag_color: 'rgba(255, 255, 255, 1)',
        member_tag_size: 10,
        coupon_bg: 'rgba(255, 140, 50, 1)',
        coupon_color: 'rgba(255, 255, 255, 1)',
        coupon_size: 10,
        action_color: 'rgba(153, 153, 153, 1)',
        action_size: 10,
        action_icon_size: 18,
        divider_color: 'rgba(240, 240, 240, 1)',
        common_style: {
            ...defaultCommon,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
            color_list: [{ color: '', color_percentage: undefined }],
        },
    },
};

export default defaultGoodsInfo;
