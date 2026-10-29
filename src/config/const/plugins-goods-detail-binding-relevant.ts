import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 组合关联（插件 binding）
 * 标题对齐商品介绍；关联商品始终展示；可配封面大小与商品标题。
 */

export const goods_binding_relevant_fields = [{ name: '商品标题', value: 'goods_title' }] as const;

export const goods_binding_relevant_field_show = goods_binding_relevant_fields.map((i) => i.value);

export const goods_binding_relevant_default_icon = 'menu-recommend';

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
export const normalize_goods_binding_relevant_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') return;
    if (content.title_text == null) content.title_text = '组合关联';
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
        content.title_bar_icon = goods_binding_relevant_default_icon;
    }
    if (content.title_bar_icon_ready !== '1') content.title_bar_icon_ready = '1';
    if (content.is_roll == null || content.is_roll === '') {
        content.is_roll = '0';
    } else {
        set_when_diff(content, 'is_roll', String(content.is_roll) === '1' ? '1' : '0');
    }
    if (content.interval_time == null || !(Number(content.interval_time) > 0)) content.interval_time = 3;
    if (content.scroll_duration == null || !(Number(content.scroll_duration) > 0)) content.scroll_duration = 400;
    const allow = new Set(goods_binding_relevant_field_show.map(String));
    let next_fields = [...goods_binding_relevant_field_show];
    if (Array.isArray(content.field_show)) {
        const filtered = content.field_show.map(String).filter((k) => k !== 'goods' && k !== 'title' && allow.has(k));
        next_fields = filtered.length ? filtered : [...goods_binding_relevant_field_show];
    }
    if (!same_string_list(content.field_show, next_fields)) {
        content.field_show = next_fields;
    }
};

export type GoodsBindingRelevantComData = {
    content: {
        content_top: object;
        title_text: string;
        title_show: string;
        header_align: string;
        title_bar_show: string;
        title_bar_type: string;
        title_bar_img: uploadList[];
        title_bar_icon: string;
        field_show: string[];
        /** 关联商品自动滚动 1/0 */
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
        /** 商品之间间距 */
        gap: number;
        goods_img_size: number;
        goods_img_radius: number;
        goods_title_color: string;
        goods_title_size: number;
        goods_price_color: string;
        goods_price_size: number;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailBindingRelevant: GoodsBindingRelevantComData = {
    content: {
        content_top: { ...commonTop },
        title_text: '组合关联',
        title_show: '1',
        header_align: 'left',
        title_bar_show: '1',
        title_bar_type: 'line',
        title_bar_img: [],
        title_bar_icon: '',
        field_show: [...goods_binding_relevant_field_show],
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
        gap: 10,
        goods_img_size: 90,
        goods_img_radius: 6,
        goods_title_color: 'rgba(51, 51, 51, 1)',
        goods_title_size: 12,
        goods_price_color: 'rgba(255, 77, 99, 1)',
        goods_price_size: 13,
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

export default defaultPluginsGoodsDetailBindingRelevant;
