import { corner_radius, old_padding } from '@/utils/common';
import defaultCommon from './index';
import commonTop from './common-top';

/** 切换指示器样式时，把该类型相关配置重新写成默认值，方便还原 */
export function apply_goods_indicator_type_defaults(
    content: Record<string, any> | null | undefined,
    style: Record<string, any> | null | undefined,
    type: string,
    options?: { active_color_key?: 'accent_color' | 'indicator_active_color'; indicator_bottom?: number }
) {
    if (!content || !style) {
        return;
    }
    const t = ['line', 'dot', 'number', 'media'].includes(type) ? type : 'dot';
    const active_key = options?.active_color_key || 'accent_color';
    const bottom = options?.indicator_bottom == null ? 16 : options.indicator_bottom;
    content.indicator_direction = 'horizontal';
    content.indicator_position = t === 'line' ? 'center-bottom' : 'center-bottom';
    if (t === 'media') {
        content.indicator_video_text = '视频';
        content.indicator_album_text = '图集';
    }
    style.indicator_bottom = bottom;
    if (t === 'line' || t === 'dot') {
        style[active_key] = 'rgba(255, 77, 79, 1)';
        style.indicator_color = 'rgba(255, 255, 255, 0.75)';
        return;
    }
    if (t === 'number') {
        style.indicator_num_color = 'rgba(255, 255, 255, 1)';
        style.indicator_num_bg = 'rgba(0, 0, 0, 0.45)';
        style.indicator_num_radius = 10;
        style.indicator_num_size = 12;
        style.indicator_num_padding = { ...old_padding, padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 };
        return;
    }
    style.indicator_media_bg = 'rgba(0, 0, 0, 0.45)';
    style.indicator_media_color = 'rgba(255, 255, 255, 0.9)';
    style.indicator_media_size = 11;
    style.indicator_media_radius = corner_radius(12);
    style.indicator_media_padding = { ...old_padding, padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 2, padding_right: 2 };
    style.indicator_media_border_is_show = '0';
    style.indicator_media_border_color = 'rgba(255, 255, 255, 0.35)';
    style.indicator_media_border_style = 'solid';
    style.indicator_media_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
    style.indicator_media_active_bg = 'rgba(255, 255, 255, 1)';
    style.indicator_media_active_color = 'rgba(51, 51, 51, 1)';
    style.indicator_media_active_size = 11;
    style.indicator_media_active_radius = corner_radius(10);
    style.indicator_media_active_padding = { ...old_padding, padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 };
    style.indicator_media_active_border_is_show = '0';
    style.indicator_media_active_border_color = 'rgba(255, 255, 255, 1)';
    style.indicator_media_active_border_style = 'solid';
    style.indicator_media_active_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
}

/** 颜色：从未设置用兜底；空字符串表示用户已清除，不再补默认色 */
export function indicator_color_value(value: unknown, fallback: string) {
    return value == null ? fallback : String(value);
}

/**
 * 商品详情 · 商品相册
 * 仅主图轮播区域；高度可由用户设置（px）
 */

export const goods_hero_fields = [
    { name: '指示器', value: 'dots' },
] as const;

export const goods_hero_field_show = goods_hero_fields.map((i) => i.value);

/** 指示器：line 整行分段，dot 点线，number 数字 */
export const goods_hero_indicator_types = [
    { name: '线段', value: 'line' },
    { name: '点线', value: 'dot' },
    { name: '数字', value: 'number' },
    { name: '视频图集', value: 'media' },
] as const;

/** 滚动方向，对应小程序 swiper 的 vertical：horizontal 左右，vertical 上下 */
export const goods_hero_scroll_directions = [
    { name: '横向', value: 'horizontal' },
    { name: '纵向', value: 'vertical' },
] as const;

/** 指示器方向：横向沿上下边，纵向沿左右边 */
export const goods_hero_indicator_directions = [
    { name: '横向', value: 'horizontal' },
    { name: '纵向', value: 'vertical' },
] as const;

/** 指示器位置。线段横向只使用上中、下中 */
export const goods_hero_indicator_positions = [
    { name: '左上', value: 'left-top' },
    { name: '上中', value: 'center-top' },
    { name: '右上', value: 'right-top' },
    { name: '左中', value: 'left-center' },
    { name: '右中', value: 'right-center' },
    { name: '左下', value: 'left-bottom' },
    { name: '下中', value: 'center-bottom' },
    { name: '右下', value: 'right-bottom' },
] as const;

export type GoodsHeroComData = {
    content: {
        content_top: object;
        field_show: string[];
        /** 是否显示主图指示器 */
        indicator_show: boolean;
        /** horizontal 左右 / vertical 上下，对应小程序 swiper vertical */
        scroll_direction: string;
        /** 自动轮播 1/0；播放视频时会暂停 */
        is_roll: string;
        /** 自动轮播间隔（秒） */
        interval_time: number;
        /** 滚动切换时长（毫秒） */
        scroll_duration: number;
        /** line 线段 / dot 点线 / number 数字 / media 视频图集 */
        indicator_type: string;
        /** 视频图集：视频一侧的文字 */
        indicator_video_text: string;
        /** 视频图集：图集一侧的文字，后面自动带相册张数 */
        indicator_album_text: string;
        /** horizontal 横向 / vertical 纵向 */
        indicator_direction: string;
        /** left/center/right + top/center/bottom */
        indicator_position: string;
        /** 视频封面图，空则用商品视频封面，再没有用主图 */
        video_poster_img: uploadList[];
        /** 视频播放控件：播放 */
        video_play_icon: string;
        video_play_img: uploadList[];
        /** 视频播放控件：暂停 */
        video_pause_icon: string;
        video_pause_img: uploadList[];
        /** 视频播放控件：有声 */
        video_sound_icon: string;
        video_sound_img: uploadList[];
        /** 视频播放控件：静音 */
        video_mute_icon: string;
        video_mute_img: uploadList[];
    };
    style: {
        /** square 正方形 / screen 屏幕高度比例 / custom 自定义高度 */
        hero_height_mode: string;
        /** 手动高度（px），默认 375 */
        hero_height: number;
        /** 屏幕高度比例（%），默认 50 */
        hero_height_ratio: number;
        content_radius: radiusStyle;
        content_color_list: color_list[];
        content_direction: string;
        /** 指示器选中色（线段、点线） */
        accent_color: string;
        /** 指示器未选中色（线段、点线） */
        indicator_color: string;
        /** 指示器距图片底部（px） */
        indicator_bottom: number;
        /** 数字颜色 */
        indicator_num_color: string;
        /** 数字背景色 */
        indicator_num_bg: string;
        /** 数字背景圆角（px） */
        indicator_num_radius: number;
        /** 数字字号（px） */
        indicator_num_size: number;
        /** 数字四角内边距 */
        indicator_num_padding: paddingStyle;
        /** 视频图集底 */
        indicator_media_bg: string;
        /** 视频图集未选中字色 */
        indicator_media_color: string;
        /** 视频图集字号（px） */
        indicator_media_size: number;
        /** 视频图集外层四角圆角 */
        indicator_media_radius: radiusStyle;
        /** 视频图集外层内边距 */
        indicator_media_padding: paddingStyle;
        /** 视频图集外层边线，默认关闭 */
        indicator_media_border_is_show: string;
        indicator_media_border_color: string;
        indicator_media_border_style: string;
        indicator_media_border_size: paddingStyle;
        /** 视频图集选中底 */
        indicator_media_active_bg: string;
        /** 视频图集选中字色 */
        indicator_media_active_color: string;
        /** 视频图集选中字号（px） */
        indicator_media_active_size: number;
        /** 视频图集选中项四角圆角 */
        indicator_media_active_radius: radiusStyle;
        /** 视频图集选中项内边距 */
        indicator_media_active_padding: paddingStyle;
        /** 视频图集选中边线，默认关闭 */
        indicator_media_active_border_is_show: string;
        indicator_media_active_border_color: string;
        indicator_media_active_border_style: string;
        indicator_media_active_border_size: paddingStyle;
        /** 视频播放控件背景 */
        video_ctrl_bg: string;
        /** 视频播放控件图标颜色 */
        video_ctrl_color: string;
        /** 视频播放控件圆角 */
        video_ctrl_radius: radiusStyle;
        /** 视频播放控件内边距 */
        video_ctrl_padding: paddingStyle;
        /** 视频播放控件图标大小（px） */
        video_ctrl_size: number;
        /** 视频播放控件间距（px） */
        video_ctrl_gap: number;
        common_style: object;
    };
};

const defaultGoodsDetailPhoto: GoodsHeroComData = {
    content: {
        content_top: { ...commonTop },
        field_show: [...goods_hero_field_show],
        indicator_show: true,
        scroll_direction: 'horizontal',
        is_roll: '1',
        interval_time: 3,
        scroll_duration: 400,
        indicator_type: 'dot',
        indicator_video_text: '视频',
        indicator_album_text: '图集',
        indicator_direction: 'horizontal',
        indicator_position: 'center-bottom',
        video_poster_img: [],
        video_play_icon: 'player',
        video_play_img: [],
        video_pause_icon: 'player-pause',
        video_pause_img: [],
        video_sound_icon: 'speaker',
        video_sound_img: [],
        video_mute_icon: 'mute',
        video_mute_img: [],
    },
    style: {
        hero_height_mode: 'square',
        hero_height: 375,
        hero_height_ratio: 50,
        content_radius: corner_radius(0),
        content_color_list: [{ color: 'rgba(244, 252, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        accent_color: 'rgba(255, 77, 79, 1)',
        indicator_color: 'rgba(255, 255, 255, 0.75)',
        indicator_bottom: 16,
        indicator_num_color: 'rgba(255, 255, 255, 1)',
        indicator_num_bg: 'rgba(0, 0, 0, 0.45)',
        indicator_num_radius: 10,
        indicator_num_size: 12,
        indicator_num_padding: { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 },
        indicator_media_bg: 'rgba(0, 0, 0, 0.45)',
        indicator_media_color: 'rgba(255, 255, 255, 0.9)',
        indicator_media_size: 11,
        indicator_media_radius: corner_radius(12),
        indicator_media_padding: { padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 2, padding_right: 2 },
        indicator_media_border_is_show: '0',
        indicator_media_border_color: 'rgba(255, 255, 255, 0.35)',
        indicator_media_border_style: 'solid',
        indicator_media_border_size: { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
        indicator_media_active_bg: 'rgba(255, 255, 255, 1)',
        indicator_media_active_color: 'rgba(51, 51, 51, 1)',
        indicator_media_active_size: 11,
        indicator_media_active_radius: corner_radius(10),
        indicator_media_active_padding: { padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 },
        indicator_media_active_border_is_show: '0',
        indicator_media_active_border_color: 'rgba(255, 255, 255, 1)',
        indicator_media_active_border_style: 'solid',
        indicator_media_active_border_size: { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
        video_ctrl_bg: 'rgba(0, 0, 0, 0.45)',
        video_ctrl_color: 'rgba(255, 255, 255, 1)',
        video_ctrl_radius: corner_radius(14),
        video_ctrl_padding: { padding: 6, padding_top: 6, padding_bottom: 6, padding_left: 6, padding_right: 6 },
        video_ctrl_size: 14,
        video_ctrl_gap: 8,
        common_style: {
            ...defaultCommon,
            padding: 0,
            padding_top: 0,
            padding_bottom: 0,
            padding_left: 0,
            padding_right: 0,
            color_list: [{ color: '', color_percentage: undefined }],
        },
    },
};

export default defaultGoodsDetailPhoto;
