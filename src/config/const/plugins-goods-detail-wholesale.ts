import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 批发价格
 * 阶梯价 / 折扣由后台下发，DIY 只调样式
 */

export type GoodsWholesaleComData = {
        content: {
        content_top: object;
        /** 右侧更多 */
        more_show: boolean;
        more_text: string;
        more_icon: string;
        more_img: uploadList[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        /** 主色，阶梯价和折扣数字 */
        accent_color: string;
        value_size: number;
        /** 价格符号 ¥ */
        symbol_color: string;
        symbol_size: number;
        /** 折扣单位「折」 */
        unit_color: string;
        unit_size: number;
        desc_color: string;
        desc_size: number;
        more_color: string;
        more_size: number;
        more_icon_color: string;
        more_icon_size: number;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailWholesale: GoodsWholesaleComData = {
    content: {
        content_top: { ...commonTop },
        more_show: true,
        more_text: '更多',
        more_icon: 'category-more',
        more_img: [],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(0),
        content_padding: {
            ...old_padding,
            padding: 12,
            padding_top: 14,
            padding_bottom: 14,
            padding_left: 8,
            padding_right: 8,
        },
        accent_color: 'rgba(255, 77, 79, 1)',
        value_size: 22,
        symbol_color: 'rgba(255, 77, 79, 1)',
        symbol_size: 13,
        unit_color: 'rgba(153, 153, 153, 1)',
        unit_size: 12,
        desc_color: 'rgba(153, 153, 153, 1)',
        desc_size: 12,
        more_color: 'rgba(153, 153, 153, 1)',
        more_size: 12,
        more_icon_color: 'rgba(153, 153, 153, 1)',
        more_icon_size: 12,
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

export default defaultPluginsGoodsDetailWholesale;
