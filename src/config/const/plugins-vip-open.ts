import { get_cookie } from '@/utils';
import { commonStore } from '@/store';
import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius } from '@/utils/common';

/** 样式一斜纹，目录和组件标识 plugins-vip-open 一致 */
const PLUGINS_VIP_OPEN_THEME0_BG_PATH = '/static/diy/images/components/model-plugins-vip-open/theme-0-bg.png';
const PLUGINS_VIP_OPEN_LEVEL_ICON_PATH = '/static/diy/images/components/model-plugins-vip-open/level-icon.png';

const plugins_vip_open_static_host = () => {
    try {
        const host = commonStore().common.config.attachment_host;
        if (host) {
            return String(host).replace(/\/$/, '');
        }
    } catch {
        /* pinia 还没就绪时走下面的兜底 */
    }
    const cookie = get_cookie('attachment_host');
    if (cookie && cookie !== 'null') {
        return String(cookie).replace(/\/$/, '');
    }
    if (import.meta.env.VITE_APP_BASE_API == '/dev-admin') {
        return 'http://shopxo.com';
    }
    return '';
};

/** 后台还没下发等级图时，预览用这张示例 */
export const plugins_vip_open_level_icon = () => `${plugins_vip_open_static_host()}${PLUGINS_VIP_OPEN_LEVEL_ICON_PATH}`;

/** 样式一默认背景。放进背景图后可以更换或去掉 */
export const plugins_vip_open_theme_background = (theme: string): uploadList[] => {
    if (String(theme) !== '0') {
        return [];
    }
    return [{ url: `${plugins_vip_open_static_host()}${PLUGINS_VIP_OPEN_THEME0_BG_PATH}`, title: '样式一背景' }];
};

interface DefaultPluginsVipOpen {
    content: {
        content_top: object;
        /** 0横条 1暗金 2弧底卡 3升级进度 4解锁进度 5居中卡 */
        theme: string;
        /** 显示开关（文案/进度等由后台下发） */
        title_show: string;
        icon_show: string;
        desc_show: string;
        button_show: string;
        progress_show: string;
        rules_show: string;
        /** 规则入口文案，空字符串表示用户清空 */
        rules_text: string;
        /** 规则箭头图标。空字符串表示用户清空，不再自动补回 */
        rules_arrow_icon: string;
        rules_arrow_img: uploadList[];
        level_tag_show: string;
        /** 结束时间（到期时间） */
        end_time_show: string;
    };
    style: {
        title_color: string;
        title_size: number;
        /** 等级名称加粗：1 开启，0 关闭 */
        title_bold: string;
        title_weight: string;
        /** 等级名称背景，空字符串表示无背景 */
        title_bg_color: string;
        title_padding: paddingStyle;
        title_radius: radiusStyle;
        desc_color: string;
        desc_size: number;
        button_bg_color: string;
        button_text_color: string;
        button_size: number;
        button_padding: paddingStyle;
        button_border_is_show: string;
        button_border_color: string;
        button_border_style: string;
        button_border_size: paddingStyle;
        button_radius: radiusStyle;
        banner_radius: radiusStyle;
        /** 样式背景图已按风格填过。用户清空后保持空 */
        content_bg_img_ready?: string;
        icon_color: string;
        icon_bg_color: string;
        icon_radius: number;
        /** 等级图标尺寸，图片由后台下发 */
        icon_size: number;
        tip_color: string;
        tip_size: number;
        rules_color: string;
        rules_size: number;
        rules_arrow_color: string;
        rules_arrow_size: number;
        /** 规则入口背景，空字符串表示无背景 */
        rules_bg_color: string;
        rules_padding: paddingStyle;
        rules_radius: radiusStyle;
        rules_border_is_show: string;
        rules_border_color: string;
        rules_border_style: string;
        rules_border_size: paddingStyle;
        end_time_color: string;
        end_time_size: number;
        progress_percent_color: string;
        progress_percent_size: number;
        progress_bg_color: string;
        progress_fill_color: string;
        /** 内容区域背景（独立于公共样式） */
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_padding: paddingStyle;
        common_style: object;
    };
}

const defaultPluginsVipOpen: DefaultPluginsVipOpen = {
    content: {
        content_top: {
            ...commonTop,
        },
        theme: '0',
        title_show: '1',
        icon_show: '1',
        desc_show: '1',
        button_show: '1',
        progress_show: '1',
        rules_show: '1',
        rules_text: '规则',
        rules_arrow_icon: 'arrow-right',
        rules_arrow_img: [],
        level_tag_show: '1',
        end_time_show: '1',
    },
    style: {
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 15,
        title_bold: '0',
        title_weight: 'normal',
        title_bg_color: '',
        title_padding: { padding: 0, padding_top: 0, padding_right: 0, padding_bottom: 0, padding_left: 0 },
        title_radius: corner_radius(0),
        desc_color: 'rgba(120, 100, 70, 1)',
        desc_size: 11,
        button_bg_color: 'rgba(51, 51, 51, 1)',
        button_text_color: 'rgba(232, 211, 176, 1)',
        button_size: 12,
        button_padding: { padding: 0, padding_top: 5, padding_right: 11, padding_bottom: 5, padding_left: 11 },
        button_border_is_show: '0',
        button_border_color: 'rgba(51, 51, 51, 1)',
        button_border_style: 'solid',
        button_border_size: { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
        button_radius: corner_radius(100),
        banner_radius: corner_radius(10),
        content_bg_img_ready: '1',
        icon_color: 'rgba(51, 51, 51, 1)',
        icon_bg_color: 'rgba(255, 250, 235, 0.7)',
        icon_radius: 8,
        icon_size: 32,
        tip_color: 'rgba(255, 255, 255, 0.85)',
        tip_size: 11,
        rules_color: 'rgba(255, 255, 255, 0.9)',
        rules_size: 11,
        rules_arrow_color: 'rgba(255, 255, 255, 0.9)',
        rules_arrow_size: 10,
        rules_bg_color: '',
        rules_padding: { padding: 0, padding_top: 0, padding_right: 0, padding_bottom: 0, padding_left: 0 },
        rules_radius: corner_radius(0),
        rules_border_is_show: '0',
        rules_border_color: 'rgba(255, 255, 255, 0.9)',
        rules_border_style: 'solid',
        rules_border_size: { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
        end_time_color: 'rgba(120, 100, 70, 1)',
        end_time_size: 11,
        progress_percent_color: 'rgba(120, 70, 30, 0.9)',
        progress_percent_size: 11,
        progress_bg_color: 'rgba(255, 255, 255, 0.35)',
        progress_fill_color: 'rgba(255, 140, 60, 1)',
        content_color_list: [
            { color: 'rgba(232, 216, 184, 1)', color_percentage: undefined },
            { color: 'rgba(240, 228, 200, 1)', color_percentage: undefined },
            { color: 'rgba(230, 212, 176, 1)', color_percentage: undefined },
        ],
        content_direction: '90deg',
        content_background_img: plugins_vip_open_theme_background('0'),
        content_background_img_style: '4',
        content_padding: {
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 14,
            padding_right: 14,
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

export default defaultPluginsVipOpen;
