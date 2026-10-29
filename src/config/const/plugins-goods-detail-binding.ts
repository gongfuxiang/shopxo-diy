import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding, old_radius } from '@/utils/common';

/**
 * 商品详情 · 组合搭配（插件 binding）
 * 标题对齐商品介绍；按钮对齐超级会员；套餐商品始终展示。
 */

export const goods_binding_fields = [
    { name: '套餐标题', value: 'title' },
    { name: '立省金额', value: 'discount' },
    { name: '购买按钮', value: 'button' },
    { name: '套餐价格', value: 'price' },
    { name: '原价', value: 'origin' },
    { name: '商品标题', value: 'goods_title' },
] as const;

export const goods_binding_field_show = goods_binding_fields.map((i) => i.value);

export const goods_binding_default_icon = 'menu-recommend';

export const binding_action_radius = (size: number) => ({
    ...old_radius,
    radius: size,
    radius_top_left: size,
    radius_top_right: size,
    radius_bottom_right: size,
    radius_bottom_left: size,
});

export const binding_action_border_size = () => ({
    ...old_padding,
    padding: 1,
    padding_top: 1,
    padding_bottom: 1,
    padding_left: 1,
    padding_right: 1,
});

export const binding_action_pad = () => ({
    ...old_padding,
    padding: 5,
    padding_top: 5,
    padding_bottom: 5,
    padding_left: 12,
    padding_right: 12,
});

export const ensure_binding_action_border = (style: Record<string, any>) => {
    if (!style || typeof style !== 'object') return;
    if (style.button_border_is_show == null) style.button_border_is_show = '0';
    if (!style.button_border_style) style.button_border_style = 'solid';
    if (style.button_border_color == null) style.button_border_color = 'rgba(255, 77, 99, 1)';
    if (!style.button_border_size || typeof style.button_border_size !== 'object') {
        style.button_border_size = binding_action_border_size();
    }
};

const set_when_diff = (obj: Record<string, any>, key: string, next: any) => {
    if (obj[key] !== next) {
        obj[key] = next;
    }
};

const same_string_list = (a: unknown, b: string[]) => {
    if (!Array.isArray(a) || a.length !== b.length) return false;
    return a.every((item, index) => String(item) === b[index]);
};

/** 仅补缺省；已就绪时不改写，避免 deep watch 递归更新 */
export const normalize_goods_binding_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') return;
    if (content.title_text == null) content.title_text = '组合搭配';
    if (content.title_show == null || content.title_show === '') {
        content.title_show = '1';
    } else {
        set_when_diff(content, 'title_show', String(content.title_show) === '0' ? '0' : '1');
    }
    if (!['left', 'center', 'right'].includes(String(content.header_align ?? ''))) content.header_align = 'left';
    if (content.title_bar_show == null || content.title_bar_show === '') {
        content.title_bar_show = '1';
    } else {
        set_when_diff(content, 'title_bar_show', String(content.title_bar_show) === '0' ? '0' : '1');
    }
    if (!['line', 'img-icon'].includes(String(content.title_bar_type ?? ''))) content.title_bar_type = 'line';
    if (!Array.isArray(content.title_bar_img)) content.title_bar_img = [];
    if (content.title_bar_icon == null) content.title_bar_icon = '';
    if (content.title_bar_icon === 'setup' && content.title_bar_icon_ready !== '1') {
        content.title_bar_icon = goods_binding_default_icon;
    }
    if (content.title_bar_icon_ready !== '1') content.title_bar_icon_ready = '1';
    // 留空则前端按条目类型显示「查看组合 / 查看搭配」；旧默认「查看搭配」清一次，避免盖住类型文案
    if (content.button_text == null) content.button_text = '';
    if (content.button_text_dual_ready !== '1') {
        if (String(content.button_text) === '查看搭配') content.button_text = '';
        content.button_text_dual_ready = '1';
    }
    if (content.is_roll == null || content.is_roll === '') {
        content.is_roll = '0';
    } else {
        set_when_diff(content, 'is_roll', String(content.is_roll) === '1' ? '1' : '0');
    }
    if (content.interval_time == null || !(Number(content.interval_time) > 0)) content.interval_time = 3;
    if (content.scroll_duration == null || !(Number(content.scroll_duration) > 0)) content.scroll_duration = 400;
    // 兼容旧数据：去掉套餐商品开关；数组相同时不重写，防止预览 watch 死循环
    const allow = new Set(goods_binding_field_show.map(String));
    let next_fields = [...goods_binding_field_show];
    if (Array.isArray(content.field_show)) {
        const filtered = content.field_show.map(String).filter((k) => k !== 'goods' && allow.has(k));
        // 曾误删「套餐标题」开关：旧数据默认补回开启（仅一次）
        if (content.item_title_show_ready !== '1') {
            if (!filtered.includes('title')) filtered.unshift('title');
            content.item_title_show_ready = '1';
        }
        next_fields = filtered.length ? filtered : [...goods_binding_field_show];
    }
    if (!same_string_list(content.field_show, next_fields)) {
        content.field_show = next_fields;
    }
};

export type GoodsBindingComData = {
    content: {
        content_top: object;
        title_text: string;
        title_show: string;
        header_align: string;
        title_bar_show: string;
        title_bar_type: string;
        title_bar_img: uploadList[];
        title_bar_icon: string;
        button_text: string;
        field_show: string[];
        /** 套餐内商品自动滚动 1/0 */
        is_roll: string;
        /** 自动滚动间隔（秒） */
        interval_time: number;
        /** 滚动切换时长（毫秒） */
        scroll_duration: number;
    };
    style: {
        header_bg: string;
        header_padding: paddingStyle;
        header_gap: number;
        title_color: string;
        title_size: number;
        title_weight: string;
        title_bar_color: string;
        title_bar_color_end: string;
        title_bar_size: number;
        title_bar_icon_color: string;
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        /** 套餐卡片之间间距 */
        gap: number;
        /** 套餐内商品之间间距 */
        goods_gap: number;
        discount_color: string;
        discount_size: number;
        price_color: string;
        price_size: number;
        origin_color: string;
        origin_size: number;
        goods_img_size: number;
        goods_img_radius: number;
        /** 每条套餐自身标题 */
        item_title_color: string;
        item_title_size: number;
        goods_title_color: string;
        goods_title_size: number;
        button_bg: string;
        button_color: string;
        button_size: number;
        button_radius: radiusStyle;
        button_padding: paddingStyle;
        button_border_is_show: string;
        button_border_color: string;
        button_border_style: string;
        button_border_size: paddingStyle;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailBinding: GoodsBindingComData = {
    content: {
        content_top: { ...commonTop },
        title_text: '组合搭配',
        title_show: '1',
        header_align: 'left',
        title_bar_show: '1',
        title_bar_type: 'line',
        title_bar_img: [],
        title_bar_icon: '',
        button_text: '',
        field_show: [...goods_binding_field_show],
        is_roll: '0',
        interval_time: 3,
        scroll_duration: 400,
    },
    style: {
        header_bg: '',
        // 标题与内容间距只走 header_gap，头部内边距默认不加，避免和下间距叠在一起
        header_padding: {
            ...old_padding,
            padding: 0,
            padding_top: 0,
            padding_bottom: 0,
            padding_left: 0,
            padding_right: 0,
        },
        header_gap: 8,
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 15,
        title_weight: 'bold',
        title_bar_color: 'rgba(255, 77, 99, 1)',
        title_bar_color_end: 'rgba(255, 176, 192, 1)',
        title_bar_size: 14,
        title_bar_icon_color: 'rgba(255, 77, 99, 1)',
        content_color_list: [
            { color: 'rgba(255, 235, 220, 1)', color_percentage: 0 },
            { color: 'rgba(241, 235, 255, 1)', color_percentage: 100 },
        ],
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
        gap: 10,
        goods_gap: 8,
        discount_color: 'rgba(82, 196, 26, 1)',
        discount_size: 14,
        price_color: 'rgba(255, 77, 99, 1)',
        price_size: 16,
        origin_color: 'rgba(153, 153, 153, 1)',
        origin_size: 12,
        goods_img_size: 64,
        goods_img_radius: 6,
        item_title_color: 'rgba(51, 51, 51, 1)',
        item_title_size: 14,
        goods_title_color: 'rgba(102, 102, 102, 1)',
        goods_title_size: 11,
        button_bg: 'rgba(255, 77, 99, 1)',
        button_color: 'rgba(255, 255, 255, 1)',
        button_size: 12,
        button_radius: binding_action_radius(20),
        button_padding: binding_action_pad(),
        button_border_is_show: '0',
        button_border_color: 'rgba(255, 77, 99, 1)',
        button_border_style: 'solid',
        button_border_size: binding_action_border_size(),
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

export default defaultPluginsGoodsDetailBinding;
