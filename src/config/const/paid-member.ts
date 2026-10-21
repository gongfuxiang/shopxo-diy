import defaultCommon from './index';
import commonTop from './common-top';
import { old_padding } from '@/utils/common';

/**
 * 商品详情 · 超级会员
 * 0 样式一：浅金横条 + 角标
 * 1 样式二：暗金横条 + 胶囊按钮
 * 2 样式三：白底描边 + 左侧色条
 * 角标内容/文案/金额由后台下发，DIY 仅选风格与样式
 */

export const paid_member_fields = [
    { name: '角标', value: 'badge' },
    { name: '文案', value: 'text' },
    { name: '金额', value: 'amount' },
    { name: '操作', value: 'action' },
] as const;

export const paid_member_field_show = paid_member_fields.map((i) => i.value);

export type PaidMemberComData = {
    content: {
        content_top: object;
        /** 0浅金横条 1暗金横条 2白底色条 */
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
        /** 角标样式（颜色字号、背景；内容由后台下发） */
        badge_bg: string;
        badge_color: string;
        badge_size: number;
        /** 主文案（开通…预计省 / 元） */
        text_color: string;
        text_size: number;
        /** 节省金额 */
        amount_color: string;
        amount_size: number;
        amount_weight: string;
        /** 右侧操作 */
        action_color: string;
        action_size: number;
        action_icon_size: number;
        action_bg: string;
        action_radius: number;
        /** 样式三左侧色条 */
        accent_bar_color: string;
        common_style: object;
    };
};

const defaultPaidMember: PaidMemberComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...paid_member_field_show],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 243, 214, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: 10,
        content_padding: {
            ...old_padding,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
        },
        badge_bg: 'rgba(43, 43, 43, 1)',
        badge_color: 'rgba(232, 211, 176, 1)',
        badge_size: 10,
        text_color: 'rgba(51, 51, 51, 1)',
        text_size: 12,
        amount_color: 'rgba(255, 90, 70, 1)',
        amount_size: 13,
        amount_weight: 'bold',
        action_color: 'rgba(196, 122, 58, 1)',
        action_size: 12,
        action_icon_size: 11,
        action_bg: 'rgba(196, 122, 58, 1)',
        action_radius: 14,
        accent_bar_color: 'rgba(196, 122, 58, 1)',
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

export default defaultPaidMember;
