import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 智能工具箱底部提示
 * 数据来自 plugins_intellectstools_data.content_top（详情内容顶部提示：标题 + 多行）
 */

export const bottom_tips_fields = [
    { name: '标题', value: 'title' },
    { name: '内容', value: 'text' },
] as const;

export const bottom_tips_field_show = bottom_tips_fields.map((i) => i.value);

export type IntellectstoolsBottomComData = {
    content: {
        content_top: object;
        field_show: string[];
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
        line_is_show: string;
        line_color: string;
        line_style: string;
        line_size: number;
        item_space: number;
        card_border_is_show: string;
        card_border_color: string;
        card_border_style: string;
        card_border_size: paddingStyle;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailIntellectstoolsBottom: IntellectstoolsBottomComData = {
    content: {
        content_top: { ...commonTop },
        field_show: [...bottom_tips_field_show],
    },
    style: {
        content_color_list: [{ color: 'rgba(218, 238, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(8),
        content_padding: {
            ...old_padding,
            padding: 12,
            padding_top: 12,
            padding_bottom: 8,
            padding_left: 12,
            padding_right: 12,
        },
        text_color: 'rgba(43, 110, 143, 1)',
        text_size: 12,
        title_color: 'rgba(43, 110, 143, 1)',
        title_size: 14,
        title_bold: '1',
        line_is_show: '1',
        line_color: 'rgba(200, 228, 251, 1)',
        line_style: 'solid',
        line_size: 1,
        item_space: 8,
        card_border_is_show: '1',
        card_border_color: 'rgba(201, 233, 255, 1)',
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

export default defaultPluginsGoodsDetailIntellectstoolsBottom;
