import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding, old_radius } from '@/utils/common';

/**
 * 商品详情 · 分销
 * 0 样式一：浅粉横条 + 描边 + 胶囊按钮
 * 1 样式二：暗色横条 + 浅色胶囊
 * 2 样式三：白底 + 左侧色条，边框默认清空
 * 等级图片、文案、金额、按钮文案由后台下发。文案和金额固定展示。
 */

/** 样式一浅底描边，避免浅粉贴在白底上看不清 */
export const distribution_theme0_border = '#F9D5D5';

export const distribution_fields = [
    { name: '等级图标', value: 'icon' },
    { name: '推广按钮', value: 'action' },
] as const;

export const distribution_field_show = distribution_fields.map((item) => item.value);

export const distribution_action_radius = (size: number) => ({
    ...old_radius,
    radius: size,
    radius_top_left: size,
    radius_top_right: size,
    radius_bottom_right: size,
    radius_bottom_left: size,
});

/** 推广按钮边线粗细，四边默认 1 */
export const distribution_action_border_size = () => ({
    ...old_padding,
    padding: 1,
    padding_top: 1,
    padding_bottom: 1,
    padding_left: 1,
    padding_right: 1,
});

/** 补齐缺失的按钮边线。已关闭或已清空的值保持不动 */
export const ensure_distribution_action_border = (style: Record<string, any>, color: string) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    if (style.action_border_is_show == null) {
        style.action_border_is_show = '0';
    }
    if (!style.action_border_style) {
        style.action_border_style = 'solid';
    }
    if (style.action_border_color == null) {
        style.action_border_color = color;
    }
    if (!style.action_border_size || typeof style.action_border_size !== 'object') {
        style.action_border_size = distribution_action_border_size();
    }
};

/** 切换风格时关掉边线，并写回该风格按钮文字的颜色 */
export const reset_distribution_action_border = (style: Record<string, any>, color: string) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    style.action_border_is_show = '0';
    style.action_border_style = 'solid';
    style.action_border_color = color;
    if (!style.action_border_size || typeof style.action_border_size !== 'object') {
        style.action_border_size = distribution_action_border_size();
    } else {
        Object.assign(style.action_border_size, distribution_action_border_size());
    }
};

export const distribution_action_pad = () => ({
    ...old_padding,
    padding: 6,
    padding_top: 6,
    padding_bottom: 6,
    padding_left: 14,
    padding_right: 14,
});

export const normalize_distribution_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    const theme = String(content.theme ?? '0');
    const next_theme = ['0', '1', '2'].includes(theme) ? theme : '0';
    if (content.theme !== next_theme) {
        content.theme = next_theme;
    }
    if (!Array.isArray(content.field_show)) {
        content.field_show = [...distribution_field_show];
        return;
    }
    const allow = new Set<string>(distribution_field_show);
    const next_show = content.field_show.map(String).filter((key) => allow.has(key));
    const same =
        next_show.length === content.field_show.length && next_show.every((key, index) => key === content.field_show[index]);
    if (!same) {
        content.field_show = next_show;
    }
};

/** 切换风格时套上该风格的卡片、文案、金额和按钮 */
export const apply_distribution_theme_style = (style: Record<string, any>, theme: string) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    const next = ['0', '1', '2'].includes(String(theme)) ? String(theme) : '0';
    if (next === '1') {
        style.content_color_list = [
            { color: 'rgba(92, 28, 32, 1)', color_percentage: undefined },
            { color: 'rgba(48, 16, 20, 1)', color_percentage: undefined },
        ];
        style.content_direction = '90deg';
        style.content_radius = corner_radius(12);
        style.text_color = 'rgba(255, 220, 210, 1)';
        style.text_size = 13;
        style.amount_color = 'rgba(255, 196, 120, 1)';
        style.amount_size = 15;
        style.action_color = 'rgba(92, 28, 32, 1)';
        style.action_size = 13;
        style.action_bg = 'rgba(255, 214, 170, 1)';
        style.accent_bar_color = 'rgba(255, 196, 120, 1)';
        style.card_border = '';
    } else if (next === '2') {
        style.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
        style.content_direction = '90deg';
        style.content_radius = corner_radius(10);
        style.text_color = 'rgba(51, 51, 51, 1)';
        style.text_size = 13;
        style.amount_color = 'rgba(230, 48, 48, 1)';
        style.amount_size = 15;
        style.action_color = 'rgba(255, 255, 255, 1)';
        style.action_size = 13;
        style.action_bg = 'rgba(242, 72, 84, 1)';
        style.accent_bar_color = 'rgba(242, 72, 84, 1)';
        style.card_border = '';
    } else {
        style.content_color_list = [{ color: 'rgba(255, 241, 240, 1)', color_percentage: undefined }];
        style.content_direction = '90deg';
        style.content_radius = corner_radius(10);
        style.text_color = 'rgba(166, 58, 58, 1)';
        style.text_size = 13;
        style.amount_color = 'rgba(230, 48, 48, 1)';
        style.amount_size = 15;
        style.action_color = 'rgba(255, 255, 255, 1)';
        style.action_size = 13;
        style.action_bg = 'rgba(242, 72, 84, 1)';
        style.accent_bar_color = 'rgba(242, 72, 84, 1)';
        style.card_border = distribution_theme0_border;
    }
    style.action_radius = distribution_action_radius(20);
    style.action_padding = distribution_action_pad();
    reset_distribution_action_border(style, style.action_color);
};

export type GoodsDistributionComData = {
    content: {
        content_top: object;
        /** 0浅粉横条 1暗色横条 2白底色条 */
        theme: string;
        field_show: string[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        /** 等级图标边长 */
        icon_size: number;
        text_color: string;
        text_size: number;
        amount_color: string;
        amount_size: number;
        action_color: string;
        action_size: number;
        action_bg: string;
        action_radius: radiusStyle;
        action_padding: paddingStyle;
        action_border_is_show: string;
        action_border_color: string;
        action_border_style: string;
        action_border_size: paddingStyle;
        accent_bar_color: string;
        /** 卡片描边，空字符串表示不要边框 */
        card_border: string;
        /** 默认描边只补一次，之后清空会保留 */
        card_border_ready?: boolean;
        common_style: object;
    };
};

const default_style = (): GoodsDistributionComData['style'] => {
    const style: GoodsDistributionComData['style'] = {
        content_color_list: [{ color: 'rgba(255, 241, 240, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(10),
        content_padding: {
            ...old_padding,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 12,
            padding_right: 12,
        },
        icon_size: 28,
        text_color: 'rgba(166, 58, 58, 1)',
        text_size: 13,
        amount_color: 'rgba(230, 48, 48, 1)',
        amount_size: 15,
        action_color: 'rgba(255, 255, 255, 1)',
        action_size: 13,
        action_bg: 'rgba(242, 72, 84, 1)',
        action_radius: distribution_action_radius(20),
        action_padding: distribution_action_pad(),
        action_border_is_show: '0',
        action_border_color: 'rgba(255, 255, 255, 1)',
        action_border_style: 'solid',
        action_border_size: distribution_action_border_size(),
        accent_bar_color: 'rgba(242, 72, 84, 1)',
        card_border: distribution_theme0_border,
        card_border_ready: true,
        common_style: {
            ...defaultCommon,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
            color_list: [{ color: '', color_percentage: undefined }],
        },
    };
    apply_distribution_theme_style(style, '0');
    return style;
};

const defaultPluginsGoodsDetailDistribution: GoodsDistributionComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...distribution_field_show],
    },
    style: default_style(),
};

export default defaultPluginsGoodsDetailDistribution;
