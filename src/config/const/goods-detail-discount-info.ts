import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, fill_corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 优惠信息（基础组件）
 * 各优惠插件的名称汇总成一行。风格只做展示：边框、文字、逗号。
 * 右侧查看是展示开关。点击弹窗由手机端处理。
 */

/** 右侧「查看」和箭头的默认灰 */
export const goods_discount_info_view_gray = 'rgba(153, 153, 153, 1)';
/** 旧默认色，打开已有页面时换成灰色 */
const goods_discount_info_view_pink = 'rgba(255, 77, 109, 1)';

export const goods_discount_info_themes = [
    { name: '边框', value: '0' },
    { name: '文字', value: '1' },
    { name: '逗号', value: '2' },
] as const;

/** 设计器预览数据。真实优惠由各优惠插件按当前商品下发 */
export const goods_discount_info_list = [
    { name: '干活干活', desc: '优惠券' },
    { name: '可重复', desc: '优惠券，可重复使用' },
    { name: '店铺满1000减100', desc: '店铺满减' },
    { name: '满100减5元', desc: '满减优惠' },
    { name: '满20减5', desc: '满减优惠' },
    { name: '满300减10', desc: '满减优惠' },
    { name: '测试券', desc: '优惠券' },
];

const item_padding_default = () => ({
    ...old_padding,
    padding: 0,
    padding_top: 3,
    padding_bottom: 3,
    padding_left: 8,
    padding_right: 8,
});

export const normalize_goods_discount_info_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    const theme = String(content.theme ?? '');
    if (!['0', '1', '2'].includes(theme)) {
        content.theme = '0';
    } else if (content.theme !== theme) {
        content.theme = theme;
    }
    if (content.view_show !== '0' && content.view_show !== '1') {
        content.view_show = '1';
    }
    if (content.view_text == null) {
        content.view_text = '查看';
    }
    if (content.view_icon == null) {
        content.view_icon = 'arrow-right';
    }
    if (!Array.isArray(content.view_img)) {
        content.view_img = [];
    }
    if (!Array.isArray(content.data)) {
        content.data = goods_discount_info_list.map((item) => ({ ...item }));
    }
};

export const normalize_goods_discount_info_style = (style: Record<string, any>) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    if (!style.item_padding || typeof style.item_padding !== 'object') {
        const x = Number(style.item_pad_x);
        const y = Number(style.item_pad_y);
        const pad_x = Number.isFinite(x) ? x : 8;
        const pad_y = Number.isFinite(y) ? y : 3;
        style.item_padding = {
            ...old_padding,
            padding: 0,
            padding_top: pad_y,
            padding_bottom: pad_y,
            padding_left: pad_x,
            padding_right: pad_x,
        };
    }
    fill_corner_radius(style, 'item_radius', 4);
    if (style.view_bg == null) {
        style.view_bg = '';
    }
    if (!style.view_padding || typeof style.view_padding !== 'object') {
        style.view_padding = { ...old_padding };
    }
    // 旧默认粉色只迁移一次，之后手动改回粉色会保留
    if (style.view_gray_ready !== true) {
        if (style.view_color == null || style.view_color === goods_discount_info_view_pink) {
            style.view_color = goods_discount_info_view_gray;
        }
        if (style.arrow_color == null || style.arrow_color === goods_discount_info_view_pink) {
            style.arrow_color = goods_discount_info_view_gray;
        }
        style.view_gray_ready = true;
    } else {
        if (style.view_color == null) {
            style.view_color = goods_discount_info_view_gray;
        }
        if (style.arrow_color == null) {
            style.arrow_color = goods_discount_info_view_gray;
        }
    }
};

export type GoodsDiscountInfoComData = {
    content: {
        content_top: object;
        /** 0 边框 1 文字 2 逗号 */
        theme: string;
        /** 1 显示右侧查看和箭头 */
        view_show: string;
        view_text: string;
        /** 空字符串表示用户清掉，不再回填箭头 */
        view_icon: string;
        view_img: uploadList[];
        data: Array<{ name: string; desc?: string }>;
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
        item_gap: number;
        item_bg: string;
        item_border: string;
        item_radius: radiusStyle;
        item_padding: paddingStyle;
        view_color: string;
        view_bg: string;
        view_padding: paddingStyle;
        arrow_color: string;
        /** 旧默认粉色已迁到灰色后为 true，避免反复覆盖手动设置 */
        view_gray_ready?: boolean;
        arrow_size: number;
        common_style: object;
    };
};

const defaultGoodsDetailDiscountInfo: GoodsDiscountInfoComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        view_show: '1',
        view_text: '查看',
        view_icon: 'arrow-right',
        view_img: [],
        data: goods_discount_info_list.map((item) => ({ ...item })),
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(8),
        content_padding: {
            ...old_padding,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
        },
        text_color: 'rgba(255, 77, 109, 1)',
        text_size: 12,
        item_gap: 8,
        item_bg: 'rgba(255, 255, 255, 1)',
        item_border: 'rgba(255, 77, 109, 1)',
        item_radius: corner_radius(4),
        item_padding: item_padding_default(),
        view_color: goods_discount_info_view_gray,
        view_bg: '',
        view_padding: { ...old_padding },
        arrow_color: goods_discount_info_view_gray,
        view_gray_ready: true,
        arrow_size: 10,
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

export default defaultGoodsDetailDiscountInfo;
