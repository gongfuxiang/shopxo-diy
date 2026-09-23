import defaultCommon from './index';
import commonTop from './common-top';

interface DefaultSvip {
    content: {
        content_top: object;
        /** 0横条 1暗金 2居中卡 3升级进度 4解锁进度 5弧底卡 */
        theme: string;
        /** 显示开关（文案/进度等由后台下发） */
        title_show: string;
        icon_show: string;
        desc_show: string;
        button_show: string;
        progress_show: string;
        rules_show: string;
        level_tag_show: string;
        /** 结束时间（到期时间） */
        end_time_show: string;
    };
    style: {
        title_color: string;
        title_size: number;
        title_weight: string;
        desc_color: string;
        desc_size: number;
        button_bg_color: string;
        button_text_color: string;
        button_size: number;
        banner_radius: number;
        icon_color: string;
        icon_bg_color: string;
        icon_radius: number;
        tip_color: string;
        rules_color: string;
        end_time_color: string;
        end_time_size: number;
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

const defaultSvip: DefaultSvip = {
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
        level_tag_show: '1',
        end_time_show: '1',
    },
    style: {
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 15,
        title_weight: 'bold',
        desc_color: 'rgba(120, 100, 70, 1)',
        desc_size: 11,
        button_bg_color: 'rgba(51, 51, 51, 1)',
        button_text_color: 'rgba(232, 211, 176, 1)',
        button_size: 12,
        banner_radius: 10,
        icon_color: 'rgba(51, 51, 51, 1)',
        icon_bg_color: 'rgba(255, 250, 235, 0.7)',
        icon_radius: 8,
        tip_color: 'rgba(255, 255, 255, 0.85)',
        rules_color: 'rgba(255, 255, 255, 0.9)',
        end_time_color: 'rgba(120, 100, 70, 1)',
        end_time_size: 11,
        progress_bg_color: 'rgba(255, 255, 255, 0.35)',
        progress_fill_color: 'rgba(255, 140, 60, 1)',
        content_color_list: [
            { color: 'rgba(232, 216, 184, 1)', color_percentage: undefined },
            { color: 'rgba(240, 228, 200, 1)', color_percentage: undefined },
            { color: 'rgba(230, 212, 176, 1)', color_percentage: undefined },
        ],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '0',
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

export default defaultSvip;
