import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 智能工具箱基础提示
 * 数据来自 plugins_intellectstools_data.base_bottom（标题 + 一段说明）
 */

export const base_tips_fields = [
    { name: '图标', value: 'icon' },
    { name: '标题', value: 'title' },
    { name: '内容', value: 'text' },
] as const;

export const base_tips_field_show = base_tips_fields.map((i) => i.value);

export type IntellectstoolsBaseComData = {
    content: {
        content_top: object;
        field_show: string[];
        /** 字体图标，默认通知。空字符串表示用户已清除 */
        icon: string;
        icon_img: uploadList[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        text_color: string;
        text_size: number;
        title_color: string;
        title_size: number;
        /** 1 加粗，0 常规。空表示沿用默认加粗 */
        title_bold: string;
        icon_color: string;
        icon_size: number;
        line_is_show: string;
        line_color: string;
        line_style: string;
        line_size: number;
        card_border_is_show: string;
        card_border_color: string;
        card_border_style: string;
        card_border_size: paddingStyle;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailIntellectstoolsBase: IntellectstoolsBaseComData = {
    content: {
        content_top: { ...commonTop },
        field_show: [...base_tips_field_show],
        icon: 'notice',
        icon_img: [],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 241, 240, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(8),
        content_padding: {
            ...old_padding,
            padding: 8,
            padding_top: 8,
            padding_bottom: 8,
            padding_left: 10,
            padding_right: 10,
        },
        text_color: 'rgba(221, 81, 76, 1)',
        text_size: 12,
        title_color: 'rgba(221, 81, 76, 1)',
        title_size: 13,
        title_bold: '1',
        icon_color: 'rgba(221, 81, 76, 1)',
        icon_size: 16,
        line_is_show: '0',
        line_color: 'rgba(255, 226, 224, 1)',
        line_style: 'solid',
        line_size: 1,
        card_border_is_show: '0',
        card_border_color: 'rgba(255, 226, 224, 1)',
        card_border_style: 'solid',
        card_border_size: {
            ...old_padding,
            padding: 1,
            padding_top: 1,
            padding_bottom: 1,
            padding_left: 1,
            padding_right: 1,
        },
        common_style: {
            ...defaultCommon,
            padding: 10,
            padding_top: 0,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
            color_list: [{ color: '', color_percentage: undefined }],
        },
    },
};

export default defaultPluginsGoodsDetailIntellectstoolsBase;
