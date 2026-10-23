import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 多商户店铺
 * 当前商品所属店铺。Logo、认证图标、名称、简介由后台下发。
 */

export const goods_shop_fields = [
    { name: '店铺Logo', value: 'logo' },
    { name: '认证图标', value: 'badge' },
    { name: '店铺名称', value: 'name' },
    { name: '店铺简介', value: 'desc' },
    { name: '箭头', value: 'arrow' },
] as const;

export const goods_shop_field_show = goods_shop_fields.map((i) => i.value);

export const normalize_goods_shop_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    content.desc_row = String(content.desc_row ?? '2') === '1' ? '1' : '2';
};

export type GoodsShopComData = {
    content: {
        content_top: object;
        /** 1 一行 2 两行 */
        desc_row: string;
        field_show: string[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        logo_size: number;
        logo_radius: number;
        name_color: string;
        name_typeface: string;
        name_size: number;
        badge_size: number;
        /** 认证图标之间的间距 */
        badge_gap: number;
        /** 认证图标组右侧，与店铺名称的间距 */
        badge_name_gap: number;
        desc_color: string;
        desc_size: number;
        arrow_color: string;
        arrow_size: number;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailShop: GoodsShopComData = {
    content: {
        content_top: { ...commonTop },
        desc_row: '2',
        field_show: [...goods_shop_field_show],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(8),
        content_padding: {
            ...old_padding,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
        },
        logo_size: 48,
        logo_radius: 4,
        name_color: 'rgba(51, 51, 51, 1)',
        name_typeface: 'bold',
        name_size: 14,
        badge_size: 16,
        badge_gap: 4,
        badge_name_gap: 4,
        desc_color: 'rgba(153, 153, 153, 1)',
        desc_size: 12,
        arrow_color: 'rgba(204, 204, 204, 1)',
        arrow_size: 14,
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

export default defaultPluginsGoodsDetailShop;
