import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding, old_radius } from '@/utils/common';

/**
 * 商品详情 · 超级会员
 * 0 样式一：浅金横条 + 描边 + 角标
 * 1 样式二：暗金横条 + 胶囊按钮
 * 2 样式三：白底描边 + 左侧色条
 * 角标可设文字或图标图片；文案、金额、操作由后台下发
 */

export const paid_member_badge_icon = 'admin-store-vip';

/** 样式一浅金描边，避免浅金贴在白底上看不清 */
export const paid_member_theme0_border = '#FADFA4';

/** 图标内边距，对齐原来角标的上下 2、左 7、右 6 */
export const paid_member_badge_padding = () => ({
    ...old_padding,
    padding: 2,
    padding_top: 2,
    padding_bottom: 2,
    padding_left: 7,
    padding_right: 6,
});

/** 图标四角圆角，对齐原来角标：左上 2、右上 4、右下 4、左下 2 */
export const paid_member_badge_radius = () => ({
    ...old_radius,
    radius: 2,
    radius_top_left: 2,
    radius_top_right: 4,
    radius_bottom_right: 4,
    radius_bottom_left: 2,
});

/** 右侧按钮四角圆角，四角使用同一个初始值 */
export const paid_member_action_radius = (size: number) => ({
    ...old_radius,
    radius: size,
    radius_top_left: size,
    radius_top_right: size,
    radius_bottom_right: size,
    radius_bottom_left: size,
});

/** 右侧按钮边线粗细，四边默认 1 */
export const paid_member_action_border_size = () => ({
    ...old_padding,
    padding: 1,
    padding_top: 1,
    padding_bottom: 1,
    padding_left: 1,
    padding_right: 1,
});

/** 补齐缺失的按钮边线。已关闭或已清空的值保持不动 */
export const ensure_paid_member_action_border = (style: Record<string, any>, color: string) => {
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
        style.action_border_size = paid_member_action_border_size();
    }
};

/** 切换风格时关掉边线，并写回该风格按钮文字的颜色 */
export const reset_paid_member_action_border = (style: Record<string, any>, color: string) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    style.action_border_is_show = '0';
    style.action_border_style = 'solid';
    style.action_border_color = color;
    if (!style.action_border_size || typeof style.action_border_size !== 'object') {
        style.action_border_size = paid_member_action_border_size();
    } else {
        Object.assign(style.action_border_size, paid_member_action_border_size());
    }
};

/** 按钮内边距。样式一默认无内边距，样式二、三默认上下 5、左右 12 */
export const paid_member_action_pad = (theme: string) => {
    const compact = String(theme) !== '1' && String(theme) !== '2';
    const y = compact ? 0 : 5;
    const x = compact ? 0 : 12;
    return {
        ...old_padding,
        padding: y,
        padding_top: y,
        padding_bottom: y,
        padding_left: x,
        padding_right: x,
    };
};

export const normalize_paid_member_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    const theme = String(content.theme ?? '0');
    content.theme = ['0', '1', '2'].includes(theme) ? theme : '0';
    content.badge_type = String(content.badge_type) === 'icon' ? 'icon' : 'text';
    if (content.badge_text == null) {
        content.badge_text = 'SVIP';
    }
    if (!Array.isArray(content.badge_img)) {
        content.badge_img = [];
    }
    if (content.badge_icon === 'diamond') {
        content.badge_icon = paid_member_badge_icon;
    }
};

export const paid_member_fields = [
    { name: '图标', value: 'badge' },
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
        /** text 文字 / icon 图标或图片 */
        badge_type: string;
        badge_text: string;
        badge_icon: string;
        badge_img: uploadList[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        /** badge 角标（带尖角） / plain 普通 */
        badge_shape: string;
        /** 图标背景，空则无背景 */
        badge_bg: string;
        badge_color: string;
        badge_size: number;
        badge_padding: paddingStyle;
        badge_radius: radiusStyle;
        /** 图标或图片边长 */
        badge_icon_size: number;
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
        action_radius: radiusStyle;
        action_padding: paddingStyle;
        action_border_is_show: string;
        action_border_color: string;
        action_border_style: string;
        action_border_size: paddingStyle;
        /** 按钮样式已按风格统一，避免旧数据把未生效的背景画出来 */
        action_unified: string;
        /** 样式三左侧色条 */
        accent_bar_color: string;
        /** 卡片描边，空字符串表示不要边框 */
        card_border: string;
        /** 默认描边只补一次，之后清空会保留 */
        card_border_ready?: boolean;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailVipTips: PaidMemberComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...paid_member_field_show],
        badge_type: 'text',
        badge_text: 'SVIP',
        badge_icon: '',
        badge_img: [],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 243, 214, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(10),
        content_padding: {
            ...old_padding,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
        },
        badge_shape: 'badge',
        badge_bg: 'rgba(43, 43, 43, 1)',
        badge_color: 'rgba(232, 211, 176, 1)',
        badge_size: 10,
        badge_padding: paid_member_badge_padding(),
        badge_radius: paid_member_badge_radius(),
        badge_icon_size: 14,
        text_color: 'rgba(51, 51, 51, 1)',
        text_size: 12,
        amount_color: 'rgba(255, 90, 70, 1)',
        amount_size: 13,
        amount_weight: 'bold',
        action_color: 'rgba(196, 122, 58, 1)',
        action_size: 12,
        action_icon_size: 11,
        action_bg: '',
        action_radius: paid_member_action_radius(0),
        action_padding: paid_member_action_pad('0'),
        action_border_is_show: '0',
        action_border_color: 'rgba(196, 122, 58, 1)',
        action_border_style: 'solid',
        action_border_size: paid_member_action_border_size(),
        action_unified: '1',
        accent_bar_color: 'rgba(196, 122, 58, 1)',
        card_border: paid_member_theme0_border,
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
    },
};

export default defaultPluginsGoodsDetailVipTips;
