import defaultCommon from './index';
import commonTop from './common-top';
import { old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品服务
 * 0 样式一：通栏信息行
 * 1 样式二：分割线列表
 * 2 样式三：标签胶囊
 * 内容由后台下发，DIY 仅选风格与样式
 */

export const goods_service_fields = [
    { name: '活动', value: 'activity' },
    { name: '选择', value: 'sku' },
    { name: '参数', value: 'params' },
    { name: '服务', value: 'service' },
] as const;

export const goods_service_field_show = goods_service_fields.map((i) => i.value);

export type GoodsServiceComData = {
    content: {
        content_top: object;
        /** 0通栏 1分割线 2标签胶囊 */
        theme: string;
        field_show: string[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: number;
        content_padding: paddingStyle;
        /** 行间距 */
        row_gap: number;
        divider_color: string;
        /** 左侧标签 */
        label_color: string;
        label_size: number;
        label_width: number;
        label_bg: string;
        label_radius: number;
        /** 右侧内容文字 */
        value_color: string;
        value_size: number;
        /** 活动标签 */
        tag_bg: string;
        tag_color: string;
        tag_size: number;
        tag_radius: number;
        /** 行尾箭头 */
        arrow_color: string;
        arrow_size: number;
        common_style: object;
    };
};

const defaultGoodsService: GoodsServiceComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...goods_service_field_show],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: 16,
        content_padding: {
            ...old_padding,
            padding: 14,
            padding_top: 14,
            padding_bottom: 14,
            padding_left: 14,
            padding_right: 14,
        },
        row_gap: 14,
        divider_color: 'rgba(240, 240, 240, 1)',
        label_color: 'rgba(153, 153, 153, 1)',
        label_size: 13,
        label_width: 36,
        label_bg: 'rgba(245, 245, 245, 1)',
        label_radius: 4,
        value_color: 'rgba(51, 51, 51, 1)',
        value_size: 13,
        tag_bg: 'rgba(255, 240, 240, 1)',
        tag_color: 'rgba(255, 77, 79, 1)',
        tag_size: 11,
        tag_radius: 12,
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

export default defaultGoodsService;
