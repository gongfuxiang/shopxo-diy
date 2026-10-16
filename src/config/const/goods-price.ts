import defaultCommon from './index';
import commonTop from './common-top';
import { old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品标题（价格 / 起批 / 标题信息）
 * 从原商品信息中的价格卡、批发起批抽成独立组件
 * theme：
 *   0 零售价格（到手价 / SVIP / 标题标签等）
 *   1 起批批发（折扣阶梯 + 会员价 + 分享收藏 + 优惠券）
 */

export const goods_price_themes = [
    { name: '零售价格', value: '0' },
    { name: '起批批发', value: '1' },
] as const;

export const goods_price_retail_fields = [
    { name: '价格', value: 'price' },
    { name: '价格标签', value: 'price_label' },
    { name: '原价', value: 'market_price' },
    { name: 'SVIP价', value: 'svip' },
    { name: '标题', value: 'title' },
    { name: '信息原价', value: 'origin_price' },
    { name: '库存', value: 'stock' },
    { name: '销量', value: 'sales' },
    { name: '标签', value: 'tags' },
] as const;

export const goods_price_wholesale_fields = [
    { name: '起批折扣', value: 'tiers' },
    { name: '会员价', value: 'price' },
    { name: '原价', value: 'market_price' },
    { name: '分享收藏', value: 'actions' },
    { name: '优惠券', value: 'coupons' },
] as const;

export const goods_price_retail_field_show = goods_price_retail_fields.map((i) => i.value);
export const goods_price_wholesale_field_show = goods_price_wholesale_fields.map((i) => i.value);

export const goods_price_theme_fields = (theme: string): string[] =>
    String(theme) === '1' ? [...goods_price_wholesale_field_show] : [...goods_price_retail_field_show];

export const apply_best_goods_price_style = (s: Record<string, any>, theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const t = String(theme ?? '0');
    s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
    s.content_direction = '90deg';
    s.content_radius = 16;
    s.content_padding = {
        ...old_padding,
        padding: 14,
        padding_top: 14,
        padding_bottom: 14,
        padding_left: 14,
        padding_right: 14,
    };
    s.market_price_color = 'rgba(153, 153, 153, 1)';
    s.market_price_size = 12;
    s.title_color = 'rgba(51, 51, 51, 1)';
    s.title_size = 14;
    s.title_weight = 'bold';
    s.meta_color = 'rgba(153, 153, 153, 1)';
    s.meta_size = 11;
    s.divider_color = 'rgba(240, 240, 240, 1)';
    if (t === '1') {
        s.accent_color = 'rgba(255, 140, 50, 1)';
        s.price_color = 'rgba(255, 140, 50, 1)';
        s.price_size = 20;
        s.discount_color = 'rgba(255, 140, 50, 1)';
        s.discount_size = 22;
        s.member_tag_bg = 'rgba(255, 140, 50, 1)';
        s.member_tag_color = 'rgba(255, 255, 255, 1)';
        s.member_tag_size = 10;
        s.coupon_bg = 'rgba(255, 140, 50, 1)';
        s.coupon_color = 'rgba(255, 255, 255, 1)';
        s.coupon_size = 10;
        s.action_color = 'rgba(153, 153, 153, 1)';
        s.action_size = 10;
        s.action_icon_size = 18;
    } else {
        s.accent_color = 'rgba(255, 77, 79, 1)';
        s.price_label_color = 'rgba(255, 77, 79, 1)';
        s.price_label_size = 11;
        s.price_color = 'rgba(255, 77, 79, 1)';
        s.price_size = 22;
        s.svip_tag_bg = 'rgba(43, 43, 43, 1)';
        s.svip_tag_color = 'rgba(232, 211, 176, 1)';
        s.svip_price_bg = 'rgba(245, 230, 200, 1)';
        s.svip_price_color = 'rgba(51, 51, 51, 1)';
        s.svip_size = 10;
        s.tag_color = 'rgba(255, 77, 79, 1)';
        s.tag_border_color = 'rgba(255, 77, 79, 1)';
        s.tag_bg_color = 'rgba(255, 255, 255, 1)';
        s.tag_size = 10;
    }
};

export type GoodsPriceComData = {
    content: {
        content_top: object;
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
        accent_color: string;
        price_label_color: string;
        price_label_size: number;
        price_color: string;
        price_size: number;
        market_price_color: string;
        market_price_size: number;
        svip_tag_bg: string;
        svip_tag_color: string;
        svip_price_bg: string;
        svip_price_color: string;
        svip_size: number;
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

const defaultGoodsPrice: GoodsPriceComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...goods_price_retail_field_show],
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
            color_list: [{ color: 'rgba(245, 245, 245, 1)', color_percentage: undefined }],
        },
    },
};

export default defaultGoodsPrice;
