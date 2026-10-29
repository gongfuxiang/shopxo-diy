import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品面板提示
 * 数据来自商品详情 goods.plugins_view_panel_data，多行灰字，样式对齐系统返现 tip
 */

export type PanelTipsComData = {
    content: {
        content_top: object;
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

const defaultGoodsDetailPanelTips: PanelTipsComData = {
    content: {
        content_top: { ...commonTop },
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(8),
        content_padding: {
            ...old_padding,
            padding: 4,
            padding_top: 4,
            padding_bottom: 4,
            padding_left: 12,
            padding_right: 12,
        },
        text_color: 'rgba(153, 153, 153, 1)',
        text_size: 12,
        line_is_show: '1',
        line_color: 'rgba(240, 240, 240, 1)',
        line_style: 'dashed',
        line_size: 1,
        item_space: 8,
        card_border_is_show: '0',
        card_border_color: 'rgba(240, 240, 240, 1)',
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

export default defaultGoodsDetailPanelTips;
