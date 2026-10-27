import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_margin, old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品基础（价格 / 标题 / 标签）
 * 样式一、样式二只区分排版，数据和样式与商品信息的价格区一致
 * theme：
 *   0 样式一（售价 / 原价 / 标题 / 标签 / 辅助信息）
 *   1 样式二（标题与标签 + 售价标签 / 分享 / 收藏）
 */

export const goods_price_themes = [
    { name: '样式一', value: '0' },
    { name: '样式二', value: '1' },
] as const;

/** 与商品信息零售可显隐字段一致（不含规格） */
export const goods_price_retail_fields = [
    { name: '售价', value: 'price' },
    { name: '售价标签', value: 'price_label' },
    { name: '原价', value: 'market_price' },
    { name: '标题', value: 'title' },
    { name: '简述', value: 'brief' },
    { name: '浏览量', value: 'views' },
    { name: '库存', value: 'stock' },
    { name: '销量', value: 'sales' },
    { name: '标签', value: 'tags' },
] as const;

/** 样式二与样式一相同，另加分享、收藏 */
export const goods_price_wholesale_fields = [
    ...goods_price_retail_fields,
    { name: '分享', value: 'share' },
    { name: '收藏', value: 'collect' },
] as const;

export const goods_price_retail_field_show = goods_price_retail_fields.map((i) => i.value);
export const goods_price_wholesale_field_show = goods_price_wholesale_fields.map((i) => i.value);

export const goods_price_theme_fields = (theme: string): string[] =>
    String(theme) === '1' ? [...goods_price_wholesale_field_show] : [...goods_price_retail_field_show];

const legacy_field = new Set(['tiers', 'coupons', 'actions', 'origin_price']);

/** 旧字段迁到与商品信息相同的键；空数组表示全部不显示 */
export const normalize_goods_price_fields = (theme: string, field_show: unknown, content?: Record<string, any>): string[] => {
    const wholesale = String(theme) === '1';
    const allow = new Set((wholesale ? goods_price_wholesale_field_show : goods_price_retail_field_show).map(String));
    const defaults = goods_price_theme_fields(theme);
    if (!Array.isArray(field_show)) {
        return defaults;
    }
    const raw = field_show.map(String);
    if (raw.length === 0) {
        if (content) {
            content.brief_ready = '1';
        }
        return [];
    }
    const had_coupons = raw.includes('coupons');
    const had_actions = raw.includes('actions');
    const had_price = raw.includes('price');
    const mapped = raw.map((k) => (k === 'origin_price' ? 'views' : k === 'tiers' ? 'title' : k === 'coupons' ? 'tags' : k));
    const filtered = mapped.filter((k) => allow.has(k));
    if (wholesale && had_coupons && !filtered.includes('tags')) {
        filtered.push('tags');
    }
    if (wholesale && had_actions) {
        if (!filtered.includes('share')) filtered.push('share');
        if (!filtered.includes('collect')) filtered.push('collect');
        if (had_price && !filtered.includes('price_label')) filtered.push('price_label');
    }
    if (wholesale && content && content.wholesale_meta_ready !== true) {
        if (!['views', 'stock', 'sales'].some((k) => filtered.includes(k))) {
            filtered.push('views', 'stock', 'sales');
        }
        content.wholesale_meta_ready = true;
    }
    const keep = filtered.length > 0 || raw.every((k) => allow.has(k) || legacy_field.has(k));
    const next = [...new Set(keep ? filtered : defaults)];
    if (content && content.brief_ready !== '1') {
        if (next.length > 0 && !next.includes('brief')) {
            next.push('brief');
        }
        content.brief_ready = '1';
    }
    return next;
};
const tag_radius = { radius: 3, radius_top_left: 3, radius_top_right: 3, radius_bottom_left: 3, radius_bottom_right: 3 };
const tag_padding = { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 6, padding_right: 6 };
const member_tag_radius = { radius: 4, radius_top_left: 4, radius_top_right: 4, radius_bottom_left: 4, radius_bottom_right: 4 };
const member_tag_padding = { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 6, padding_right: 6 };
const price_label_padding = { padding: 0, padding_top: 0, padding_bottom: 0, padding_left: 0, padding_right: 0 };
const red = 'rgba(255, 77, 79, 1)';
const gray = 'rgba(153, 153, 153, 1)';

export const apply_best_goods_price_style = (s: Record<string, any>, theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const wholesale = String(theme) === '1';
    s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
    s.content_direction = '90deg';
    s.content_radius = corner_radius(16);
    if (!s.content_margin || typeof s.content_margin !== 'object') {
        s.content_margin = { ...old_margin };
    }
    s.content_padding = {
        ...old_padding,
        padding: 14,
        padding_top: 14,
        padding_bottom: 14,
        padding_left: 14,
        padding_right: 14,
    };
    s.accent_color = red;
    s.price_color = red;
    s.price_size = 22;
    s.price_symbol_color = red;
    s.price_symbol_size = 14;
    s.market_price_color = gray;
    s.market_price_size = 12;
    s.market_price_gap = 8;
    s.title_color = 'rgba(51, 51, 51, 1)';
    s.title_size = 14;
    s.title_weight = 'bold';
    s.meta_color = gray;
    s.meta_size = 11;
    s.divider_color = 'rgba(247, 247, 247, 1)';
    s.brief_color = gray;
    s.brief_size = 12;
    s.brief_gap = 6;
    s.meta_gap = 8;
    s.tag_color = red;
    s.tag_border_color = red;
    s.tag_bg_color = 'rgba(255, 255, 255, 1)';
    s.tag_size = 10;
    s.tag_radius = { ...tag_radius };
    s.tag_padding = { ...tag_padding };
    if (wholesale) {
        s.member_tag_bg = red;
        s.member_tag_color = 'rgba(255, 255, 255, 1)';
        s.member_tag_size = 10;
        s.member_tag_radius = { ...member_tag_radius };
        s.member_tag_padding = { ...member_tag_padding };
        s.action_color = gray;
        s.action_size = 10;
        s.action_icon_size = 18;
    } else {
        s.price_label_color = red;
        s.price_label_size = 11;
        s.price_label_padding = { ...price_label_padding };
    }
};

export type GoodsPriceComData = {
    content: {
        content_top: object;
        theme: string;
        field_show: string[];
        /** before 标题前面 / row 独立行 */
        tag_position: string;
        divider_show: boolean;
        share_text: string;
        share_icon: string;
        share_img: uploadList[];
        collect_text: string;
        collect_icon: string;
        collect_img: uploadList[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_margin: marginStyle;
        content_padding: paddingStyle;
        /** 售价数字颜色，与商品信息一致 */
        accent_color: string;
        price_label_color: string;
        price_label_size: number;
        price_label_padding: paddingStyle;
        price_color: string;
        price_size: number;
        price_symbol_color: string;
        price_symbol_size: number;
        market_price_color: string;
        market_price_size: number;
        /** 原价与售价之间的间距（px） */
        market_price_gap: number;
        title_color: string;
        title_size: number;
        title_weight: string;
        meta_color: string;
        meta_size: number;
        tag_color: string;
        brief_color: string;
        brief_size: number;
        brief_gap: number;
        meta_gap: number;
        tag_border_color: string;
        tag_bg_color: string;
        tag_size: number;
        tag_radius: radiusStyle;
        tag_padding: paddingStyle;
        member_tag_bg: string;
        member_tag_color: string;
        member_tag_size: number;
        member_tag_radius: radiusStyle;
        member_tag_padding: paddingStyle;
        action_color: string;
        action_size: number;
        action_icon_size: number;
        divider_color: string;
        common_style: object;
    };
};

const defaultGoodsDetailBase: GoodsPriceComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...goods_price_retail_field_show],
        tag_position: 'before',
        divider_show: true,
        share_text: '分享',
        share_icon: 'share-circle',
        share_img: [],
        collect_text: '收藏',
        collect_icon: 'collect',
        collect_img: [],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(16),
        content_margin: { ...old_margin },
        content_padding: {
            ...old_padding,
            padding: 14,
            padding_top: 14,
            padding_bottom: 14,
            padding_left: 14,
            padding_right: 14,
        },
        accent_color: red,
        price_label_color: red,
        price_label_size: 11,
        price_label_padding: { ...price_label_padding },
        price_color: red,
        price_size: 22,
        price_symbol_color: red,
        price_symbol_size: 14,
        market_price_color: gray,
        market_price_size: 12,
        market_price_gap: 8,
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 14,
        title_weight: 'bold',
        meta_color: gray,
        meta_size: 11,
        tag_color: red,
        brief_color: gray,
        brief_size: 12,
        brief_gap: 6,
        meta_gap: 8,
        tag_border_color: red,
        tag_bg_color: 'rgba(255, 255, 255, 1)',
        tag_size: 10,
        tag_radius: { ...tag_radius },
        tag_padding: { ...tag_padding },
        member_tag_bg: red,
        member_tag_color: 'rgba(255, 255, 255, 1)',
        member_tag_size: 10,
        member_tag_radius: { ...member_tag_radius },
        member_tag_padding: { ...member_tag_padding },
        action_color: gray,
        action_size: 10,
        action_icon_size: 18,
        divider_color: 'rgba(247, 247, 247, 1)',
        common_style: {
            ...defaultCommon,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
            color_list: [{ color: 'rgba(245, 245, 245, 1)', color_percentage: undefined }],
        },
    },
};

export default defaultGoodsDetailBase;
