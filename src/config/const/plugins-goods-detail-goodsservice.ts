import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品服务
 * 0 单行展示：一行排开，图标在左、名称在右，可带右侧箭头
 * 1 九宫格：三列，图标在上、名称在下
 * 2 左图右文：两列，图标在左、名称在右
 * 旧主题 3（左文右图）并入左图右文
 * 图标与名称由后台下发，图标只配置大小
 */

export const goods_tips_fields = [
    { name: '图标', value: 'icon' },
    { name: '名称', value: 'text' },
    { name: '箭头', value: 'arrow' },
] as const;

export const goods_tips_field_show = goods_tips_fields.map((i) => i.value);

export const goods_tips_themes = [
    { name: '单行展示', value: '0' },
    { name: '九宫格', value: '1' },
    { name: '左图右文', value: '2' },
] as const;

export const normalize_goods_tips_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    const theme = String(content.theme ?? '0');
    content.theme = theme === '3' ? '2' : ['0', '1', '2'].includes(theme) ? theme : '0';
};

export type GoodsTipsComData = {
    content: {
        content_top: object;
        /** 0 单行展示 1 九宫格 2 左图右文 */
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
        text_color: string;
        text_size: number;
        icon_color: string;
        icon_size: number;
        item_gap: number;
        arrow_color: string;
        arrow_size: number;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailGoodsservice: GoodsTipsComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...goods_tips_field_show],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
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
            padding_right: 10,
        },
        text_color: 'rgba(51, 51, 51, 1)',
        text_size: 12,
        icon_color: 'rgba(255, 77, 130, 1)',
        icon_size: 14,
        item_gap: 14,
        arrow_color: 'rgba(204, 204, 204, 1)',
        arrow_size: 12,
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

export default defaultPluginsGoodsDetailGoodsservice;
