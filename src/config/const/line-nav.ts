import { get_math } from '@/utils';
import defaultCommon from './index';
import commonTop from './common-top';
import { old_margin, old_padding } from '@/utils/common';

export type LineNavItem = {
    id: string;
    title: string;
    img: uploadList[];
    icon: string;
    link: object;
};

export type LineNavComData = {
    content: {
        content_top: object;
        /** left 左右(图标左) | top 上下(图标上) */
        layout: string;
        /** 每行显示数量，超出换行 */
        column: number;
        /** 是否显示列间竖线 */
        divider_v_show: string;
        /** 是否显示行间横线 */
        divider_h_show: string;
        nav_list: LineNavItem[];
    };
    style: {
        item_color: string;
        item_size: number;
        item_weight: string;
        icon_size: number;
        /** 图标字体颜色（上传图时不影响） */
        icon_color: string;
        /** 图标与文字间距 */
        icon_text_gap: number;
        /** 入口项内边距 */
        item_padding: paddingStyle;
        /** 竖线 */
        divider_v_color: string;
        divider_v_width: number;
        divider_v_margin: marginStyle;
        /** 横线 */
        divider_h_color: string;
        divider_h_height: number;
        divider_h_margin: marginStyle;
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: number;
        content_padding: paddingStyle;
        common_style: object;
    };
};

const default_list = (): LineNavItem[] => [
    { id: get_math(), title: '会员码', img: [], icon: 'qrcode', link: {} },
    { id: get_math(), title: '付款码', img: [], icon: 'scan', link: {} },
];

const defaultLineNav: LineNavComData = {
    content: {
        content_top: { ...commonTop },
        layout: 'left',
        column: 2,
        divider_v_show: '1',
        divider_h_show: '1',
        nav_list: default_list(),
    },
    style: {
        item_color: 'rgba(232, 220, 196, 1)',
        item_size: 13,
        item_weight: '400',
        icon_size: 18,
        icon_color: 'rgba(232, 220, 196, 1)',
        icon_text_gap: 8,
        item_padding: {
            ...old_padding,
            padding_left: 8,
            padding_right: 8,
        },
        divider_v_color: 'rgba(232, 220, 196, 0.35)',
        divider_v_width: 1,
        divider_v_margin: {
            ...old_margin,
            margin_top: 4,
            margin_bottom: 4,
        },
        divider_h_color: 'rgba(232, 220, 196, 0.35)',
        divider_h_height: 1,
        divider_h_margin: {
            ...old_margin,
            margin_left: 12,
            margin_right: 12,
        },
        /** 默认深色底，对齐设计稿 */
        content_color_list: [{ color: 'rgba(44, 51, 68, 1)', color_percentage: undefined }],
        content_direction: '180deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: 12,
        content_padding: {
            padding: 14,
            padding_top: 14,
            padding_bottom: 14,
            padding_left: 12,
            padding_right: 12,
        },
        common_style: {
            ...defaultCommon,
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 12,
            padding_right: 12,
            color_list: [{ color: '', color_percentage: undefined }],
        },
    },
};

export default defaultLineNav;
