import defaultCommon from './index';
import commonTop from './common-top';
import { old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品服务
 * 横向服务保障条（单样式）；条目数量与文案/图标由后台下发，超出容器宽度不展示
 */

export const goods_tips_fields = [
    { name: '图标', value: 'icon' },
    { name: '文案', value: 'text' },
    { name: '箭头', value: 'arrow' },
] as const;

export const goods_tips_field_show = goods_tips_fields.map((i) => i.value);

export type GoodsTipsComData = {
    content: {
        content_top: object;
        /** 兼容旧数据，固定为 0 */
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
        text_color: string;
        text_size: number;
        icon_color: string;
        icon_size: number;
        item_gap: number;
        arrow_color: string;
        arrow_size: number;
        common_style: object;
    };
};

const defaultGoodsTips: GoodsTipsComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...goods_tips_field_show],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: 10,
        content_padding: {
            ...old_padding,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 12,
            padding_right: 10,
        },
        text_color: 'rgba(51, 51, 51, 1)',
        text_size: 12,
        icon_color: 'rgba(255, 77, 130, 1)',
        icon_size: 14,
        item_gap: 14,
        arrow_color: 'rgba(204, 204, 204, 1)',
        arrow_size: 12,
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

export default defaultGoodsTips;
