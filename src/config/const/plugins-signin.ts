import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

export type PluginsSigninComData = {
    content: {
        content_top: object;
        /** 0 样式一·七日进度 | 1 样式二·横幅激励；文案/奖励等由所选签到码下发 */
        theme: string;
        /** 签到码 id，手机端按这个码签到 */
        qrcode_id: number | '';
        /** 签到码名称，列表里找不到时用来回显 */
        qrcode_name: string;
        /** 样式一显示天数，1-7，默认本周 7 天 */
        day_count: number;
        /** 样式一未签图标 */
        pending_icon_img: uploadList[];
        pending_icon: string;
        /** 样式一已签图标 */
        done_icon_img: uploadList[];
        done_icon: string;
        /** 样式二礼盒图标 */
        gift_icon_img: uploadList[];
        gift_icon: string;
        /** 样式二奖励图标 */
        reward_icon_img: uploadList[];
        reward_icon: string;
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        day_label_color: string;
        day_label_size: number;
        done_bg_color: string;
        /** 已签勾颜色 */
        done_icon_color: string;
        done_icon_size: number;
        done_radius: radiusStyle;
        done_padding: paddingStyle;
        /** 样式一未签 */
        pending_bg_color: string;
        pending_icon_color: string;
        pending_icon_size: number;
        pending_radius: radiusStyle;
        pending_padding: paddingStyle;
        button_bg_color: string;
        button_text_color: string;
        button_size: number;
        button_radius: radiusStyle;
        button_padding: paddingStyle;
        button_border_is_show: string;
        button_border_color: string;
        button_border_style: string;
        button_border_size: paddingStyle;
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
        reward_gap: number;
        desc_color: string;
        desc_size: number;
        gift_bg_color: string;
        gift_radius: radiusStyle;
        gift_padding: paddingStyle;
        /** 样式二左侧图标，内容里选择，样式里只留颜色和尺寸 */
        gift_icon_img: uploadList[];
        gift_icon: string;
        gift_icon_color: string;
        gift_icon_size: number;
        common_style: object;
    };
};

/** 已签/未签圆标默认内边距，避免图标贴住背景 */
export const signin_day_chip_padding = {
    padding: 6,
    padding_top: 6,
    padding_right: 6,
    padding_bottom: 6,
    padding_left: 6,
};

const chip_pad_keys = ['padding_top', 'padding_right', 'padding_bottom', 'padding_left'] as const;
const chip_radius_keys = ['radius_top_left', 'radius_top_right', 'radius_bottom_right', 'radius_bottom_left'] as const;

/** 旧默认是内边距 0、圆角 14。只升级这一组，用户改过的保持原样 */
export const ensure_signin_day_chip = (style: Record<string, any> | null | undefined) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    const upgrade = style.day_chip_ready !== '1';
    const fill_pad = (key: string) => {
        const pad = style[key];
        if (!pad || typeof pad !== 'object') {
            style[key] = { ...signin_day_chip_padding };
            return;
        }
        if (!upgrade) {
            return;
        }
        const untouched = chip_pad_keys.every((k) => pad[k] == null || pad[k] === '' || Number(pad[k]) === 0);
        if (untouched) {
            Object.assign(pad, signin_day_chip_padding);
        }
    };
    const fill_radius = (key: string) => {
        const value = style[key];
        if (!value || typeof value !== 'object') {
            const n = Number(value);
            const size = value == null || value === '' || !Number.isFinite(n) || n === 14 ? 100 : n;
            style[key] = corner_radius(size);
            return;
        }
        if (!upgrade) {
            return;
        }
        const old = chip_radius_keys.every((k) => value[k] == null || value[k] === '' || Number(value[k]) === 14);
        if (old) {
            Object.assign(value, corner_radius(100));
        }
    };
    fill_pad('done_padding');
    fill_pad('pending_padding');
    fill_radius('done_radius');
    fill_radius('pending_radius');
    if (upgrade) {
        style.day_chip_ready = '1';
    }
};

const defaultPluginsSignin: PluginsSigninComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        qrcode_id: '',
        qrcode_name: '',
        day_count: 7,
        pending_icon_img: [],
        pending_icon: 'star',
        done_icon_img: [],
        done_icon: 'check',
        gift_icon_img: [],
        gift_icon: 'gift',
        reward_icon_img: [],
        reward_icon: 'points-terse',
    },
    style: {
        content_color_list: [
            { color: 'rgba(255, 246, 248, 1)', color_percentage: undefined },
            { color: 'rgba(245, 248, 255, 1)', color_percentage: undefined },
        ],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(12),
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
        done_icon_size: 14,
        done_radius: corner_radius(100),
        done_padding: { ...signin_day_chip_padding },
        pending_bg_color: 'rgba(245, 185, 66, 1)',
        pending_icon_color: 'rgba(255, 248, 224, 1)',
        pending_icon_size: 14,
        pending_radius: corner_radius(100),
        pending_padding: { ...signin_day_chip_padding },
        button_bg_color: 'rgba(255, 77, 79, 1)',
        button_text_color: 'rgba(255, 255, 255, 1)',
        button_size: 13,
        button_radius: corner_radius(20),
        button_padding: {
            ...old_padding,
            padding_top: 6,
            padding_right: 14,
            padding_bottom: 6,
            padding_left: 14,
        },
        button_border_is_show: '0',
        button_border_color: 'rgba(51, 51, 51, 1)',
        button_border_style: 'solid',
        button_border_size: { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 14,
        title_weight: 'bold',
        reward_color: 'rgba(255, 90, 70, 1)',
        reward_size: 14,
        reward_icon_img: [],
        reward_icon: 'points-terse',
        reward_icon_color: 'rgba(232, 163, 23, 1)',
        reward_icon_size: 14,
        reward_gap: 4,
        desc_color: 'rgba(153, 153, 153, 1)',
        desc_size: 11,
        gift_bg_color: 'rgba(255, 236, 220, 1)',
        gift_radius: corner_radius(100),
        gift_padding: {
            ...old_padding,
            padding: 10,
            padding_top: 10,
            padding_right: 10,
            padding_bottom: 10,
            padding_left: 10,
        },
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
