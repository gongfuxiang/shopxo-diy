import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 秒杀倒计时（插件 seckill）
 * 数据来自详情接口 plugins_seckill_data；无进行中活动时手机端不展示。
 */

export const countdown_border_size = () => ({
    ...old_padding,
    padding: 1,
    padding_top: 1,
    padding_bottom: 1,
    padding_left: 1,
    padding_right: 1,
});

export const countdown_timer_pad = () => ({
    ...old_padding,
    padding: 2,
    padding_top: 2,
    padding_bottom: 2,
    padding_left: 5,
    padding_right: 5,
});

export const countdown_wrap_pad = () => ({
    ...old_padding,
    padding: 0,
    padding_top: 0,
    padding_bottom: 0,
    padding_left: 0,
    padding_right: 0,
});

export const ensure_countdown_border = (
    style: Record<string, any>,
    prefix: 'card' | 'timer_wrap' | 'timer',
    color: string
) => {
    if (!style || typeof style !== 'object') return;
    const show = `${prefix}_border_is_show`;
    const c = `${prefix}_border_color`;
    const s = `${prefix}_border_style`;
    const size = `${prefix}_border_size`;
    if (style[show] == null) style[show] = '0';
    if (!style[s]) style[s] = 'solid';
    if (style[c] == null) style[c] = color;
    if (!style[size] || typeof style[size] !== 'object') style[size] = countdown_border_size();
};

export type GoodsDetailSeckillComData = {
    content: {
        content_top: object;
        title_show: string;
        countdown_show: string;
        /** 倒计时数字分隔符，默认冒号，可清空 */
        timer_sep: string;
    };
    style: {
        /** 1=叠加插件详情头图（透明图），背景色仍用 DIY */
        use_plugin_bg: string;
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        card_border_is_show: string;
        card_border_color: string;
        card_border_style: string;
        card_border_size: paddingStyle;
        title_color: string;
        title_size: number;
        title_weight: string;
        timer_label_color: string;
        timer_label_size: number;
        timer_sep_color: string;
        timer_sep_size: number;
        timer_wrap_bg: string;
        timer_wrap_padding: paddingStyle;
        timer_wrap_radius: radiusStyle;
        timer_wrap_border_is_show: string;
        timer_wrap_border_color: string;
        timer_wrap_border_style: string;
        timer_wrap_border_size: paddingStyle;
        timer_color: string;
        timer_size: number;
        timer_bg: string;
        timer_padding: paddingStyle;
        timer_radius: radiusStyle;
        timer_border_is_show: string;
        timer_border_color: string;
        timer_border_style: string;
        timer_border_size: paddingStyle;
        common_style: object;
    };
};

export const normalize_goods_detail_seckill_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') return;
    if (content.title_show == null || content.title_show === '') content.title_show = '1';
    else content.title_show = String(content.title_show) === '0' ? '0' : '1';
    if (content.countdown_show == null || content.countdown_show === '') content.countdown_show = '1';
    else content.countdown_show = String(content.countdown_show) === '0' ? '0' : '1';
    if (content.timer_sep == null) content.timer_sep = ':';
    // 旧字段迁移到 style 由 styles 面板处理
};

export const normalize_goods_detail_seckill_style = (style: Record<string, any>, content?: Record<string, any>) => {
    if (!style || typeof style !== 'object') return;
    if (style.use_plugin_bg == null || style.use_plugin_bg === '') {
        // 兼容旧 content.follow_plugin_style
        const old = content && content.follow_plugin_style;
        style.use_plugin_bg = old == null || old === '' || String(old) !== '0' ? '1' : '0';
    } else {
        style.use_plugin_bg = String(style.use_plugin_bg) === '0' ? '0' : '1';
    }
    ensure_countdown_border(style, 'card', 'rgba(232, 71, 66, 1)');
    ensure_countdown_border(style, 'timer_wrap', 'rgba(255, 255, 255, 0.35)');
    ensure_countdown_border(style, 'timer', 'rgba(232, 71, 66, 1)');
    if (!style.timer_wrap_padding || typeof style.timer_wrap_padding !== 'object') style.timer_wrap_padding = countdown_wrap_pad();
    if (!style.timer_wrap_radius || typeof style.timer_wrap_radius !== 'object') style.timer_wrap_radius = corner_radius(0);
    if (!style.timer_padding || typeof style.timer_padding !== 'object') style.timer_padding = countdown_timer_pad();
    if (!style.timer_radius || typeof style.timer_radius !== 'object') style.timer_radius = corner_radius(4);
    if (style.timer_sep_color == null) style.timer_sep_color = 'rgba(255, 255, 255, 0.9)';
    if (style.timer_sep_size == null) style.timer_sep_size = 12;
    if (style.timer_wrap_bg == null) style.timer_wrap_bg = '';
};

const defaultPluginsGoodsDetailSeckill: GoodsDetailSeckillComData = {
    content: {
        content_top: { ...commonTop },
        title_show: '1',
        countdown_show: '1',
        timer_sep: ':',
    },
    style: {
        use_plugin_bg: '1',
        content_color_list: [{ color: 'rgba(232, 71, 66, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(8),
        content_padding: {
            ...old_padding,
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 12,
            padding_right: 12,
        },
        card_border_is_show: '0',
        card_border_color: 'rgba(232, 71, 66, 1)',
        card_border_style: 'solid',
        card_border_size: countdown_border_size(),
        title_color: 'rgba(255, 255, 255, 1)',
        title_size: 15,
        title_weight: 'bold',
        timer_label_color: 'rgba(255, 255, 255, 0.9)',
        timer_label_size: 12,
        timer_sep_color: 'rgba(255, 255, 255, 0.9)',
        timer_sep_size: 12,
        timer_wrap_bg: '',
        timer_wrap_padding: countdown_wrap_pad(),
        timer_wrap_radius: corner_radius(0),
        timer_wrap_border_is_show: '0',
        timer_wrap_border_color: 'rgba(255, 255, 255, 0.35)',
        timer_wrap_border_style: 'solid',
        timer_wrap_border_size: countdown_border_size(),
        timer_color: 'rgba(232, 71, 66, 1)',
        timer_size: 13,
        timer_bg: 'rgba(255, 255, 255, 1)',
        timer_padding: countdown_timer_pad(),
        timer_radius: corner_radius(4),
        timer_border_is_show: '0',
        timer_border_color: 'rgba(232, 71, 66, 1)',
        timer_border_style: 'solid',
        timer_border_size: countdown_border_size(),
        common_style: {
            ...defaultCommon,
            padding: 10,
            padding_top: 10,
            padding_bottom: 8,
            padding_left: 10,
            padding_right: 10,
            color_list: [{ color: '', color_percentage: undefined }],
        },
    },
};

export default defaultPluginsGoodsDetailSeckill;
