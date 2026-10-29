import { old_padding } from '@/utils/common';

/** 卡片四边边线粗细。已有对象不覆盖 */
export const tips_border_size = (n = 1) => ({
    ...old_padding,
    padding: n,
    padding_top: n,
    padding_bottom: n,
    padding_left: n,
    padding_right: n,
});

/** 补齐卡片边线。数字粗细转成四边；用户关掉或清空的值保持不动 */
export const ensure_tips_card_border = (style: Record<string, any> | null | undefined, fallbackShow: string, fallbackColor: string, fallbackStyle: string) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    if (style.card_border_is_show == null) {
        style.card_border_is_show = style.card_border_show == null || style.card_border_show === '' ? fallbackShow : String(style.card_border_show);
    }
    if (!style.card_border_style) {
        style.card_border_style = fallbackStyle;
    }
    if (style.card_border_color == null) {
        style.card_border_color = fallbackColor;
    }
    if (!style.card_border_size || typeof style.card_border_size !== 'object') {
        const n = Number(style.card_border_size);
        const size = Number.isFinite(n) && n > 0 ? n : 1;
        style.card_border_size = tips_border_size(size);
    }
};

/** 补齐分割线。只填从未设置过的项 */
export const ensure_tips_line = (style: Record<string, any> | null | undefined, fallbackShow: string, fallbackColor: string, fallbackStyle: string) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    if (style.line_is_show == null) {
        style.line_is_show = fallbackShow;
    }
    if (!style.line_style) {
        style.line_style = fallbackStyle;
    }
    if (style.line_color == null) {
        style.line_color = fallbackColor;
    }
    if (style.line_size == null || style.line_size === '') {
        style.line_size = 1;
    }
};
