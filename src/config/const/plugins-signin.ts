import defaultCommon from './index';
import commonTop from './common-top';
import { old_padding } from '@/utils/common';

export type PluginsSigninComData = {
    content: {
        content_top: object;
        /** 0 样式一·七日进度 | 1 样式二·横幅激励；文案/奖励等由后台下发 */
        theme: string;
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: number;
        content_padding: paddingStyle;
        day_label_color: string;
        day_label_size: number;
        done_bg_color: string;
        /** 已签勾颜色 */
        done_icon_color: string;
        button_bg_color: string;
        button_text_color: string;
        button_size: number;
        button_radius: number;
        title_color: string;
        title_size: number;
        title_weight: string;
        reward_color: string;
        reward_size: number;
        /** 样式二奖励旁图标 */
        reward_icon_img: uploadList[];
        reward_icon: string;
        reward_icon_color: string;
        reward_icon_size: number;
        desc_color: string;
        desc_size: number;
        gift_bg_color: string;
        /** 样式二左侧礼盒图标 */
        gift_icon_img: uploadList[];
        gift_icon: string;
        gift_icon_color: string;
        gift_icon_size: number;
        common_style: object;
    };
};

const defaultPluginsSignin: PluginsSigninComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
    },
    style: {
        content_color_list: [
            { color: 'rgba(255, 246, 248, 1)', color_percentage: undefined },
            { color: 'rgba(245, 248, 255, 1)', color_percentage: undefined },
        ],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: 12,
        content_padding: {
            ...old_padding,
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 12,
            padding_right: 12,
        },
        day_label_color: 'rgba(153, 153, 153, 1)',
        day_label_size: 10,
        done_bg_color: 'rgba(255, 77, 79, 1)',
        done_icon_color: 'rgba(255, 255, 255, 1)',
        button_bg_color: 'rgba(255, 77, 79, 1)',
        button_text_color: 'rgba(255, 255, 255, 1)',
        button_size: 13,
        button_radius: 20,
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 14,
        title_weight: 'bold',
        reward_color: 'rgba(255, 90, 70, 1)',
        reward_size: 14,
        reward_icon_img: [],
        reward_icon: 'points-terse',
        reward_icon_color: 'rgba(232, 163, 23, 1)',
        reward_icon_size: 14,
        desc_color: 'rgba(153, 153, 153, 1)',
        desc_size: 11,
        gift_bg_color: 'rgba(255, 236, 220, 1)',
        gift_icon_img: [],
        gift_icon: 'gift',
        gift_icon_color: 'rgba(234, 126, 63, 1)',
        gift_icon_size: 28,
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

export default defaultPluginsSignin;
