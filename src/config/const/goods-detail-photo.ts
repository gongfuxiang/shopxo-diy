import { corner_radius } from '@/utils/common';
import defaultCommon from './index';
import commonTop from './common-top';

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
        /** line 线段 / dot 点线 / number 数字 */
        indicator_type: string;
        /** horizontal 横向 / vertical 纵向 */
        indicator_direction: string;
        /** left/center/right + top/center/bottom */
        indicator_position: string;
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
        common_style: object;
    };
};

const defaultGoodsDetailPhoto: GoodsHeroComData = {
    content: {
        content_top: { ...commonTop },
        field_show: [...goods_hero_field_show],
        indicator_show: true,
        scroll_direction: 'horizontal',
        indicator_type: 'dot',
        indicator_direction: 'horizontal',
        indicator_position: 'center-bottom',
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
