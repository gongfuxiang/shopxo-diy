import defaultCommon from './index';
import commonTop from './common-top';

/**
 * 商品详情 · 商品主图
 * 仅主图轮播区域；高度可由用户设置（px）
 */

export const goods_hero_fields = [
    { name: '指示器', value: 'dots' },
] as const;

export const goods_hero_field_show = goods_hero_fields.map((i) => i.value);

export type GoodsHeroComData = {
    content: {
        content_top: object;
        field_show: string[];
    };
    style: {
        /** 主图高度（px），默认 375 */
        hero_height: number;
        content_radius: number;
        content_color_list: color_list[];
        content_direction: string;
        /** 指示器选中色 */
        accent_color: string;
        /** 指示器未选中色 */
        indicator_color: string;
        common_style: object;
    };
};

const defaultGoodsHero: GoodsHeroComData = {
    content: {
        content_top: { ...commonTop },
        field_show: [...goods_hero_field_show],
    },
    style: {
        hero_height: 375,
        content_radius: 0,
        content_color_list: [{ color: 'rgba(244, 252, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        accent_color: 'rgba(255, 77, 79, 1)',
        indicator_color: 'rgba(255, 255, 255, 0.75)',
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

export default defaultGoodsHero;
