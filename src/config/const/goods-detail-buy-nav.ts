import { get_math } from '@/utils';
import { corner_radius, old_padding, old_radius } from '@/utils/common';
import defaultCommon from './index';

/**
 * 商品详情 · 底部操作栏
 * theme 风格：
 *   0 胶囊悬浮（白底悬浮胶囊 + 黄/橙双按钮）
 *   1 贴底通栏（贴底白栏 + 圆角双按钮）
 *   2 双色连体（加购/购买无缝连体）
 *   3 线框加购（加购描边 + 购买实心）
 *   4 沉底圆角（仅顶圆角贴底 + 红系双按钮）
 */

export const goods_bottom_themes = [
    { name: '胶囊悬浮', value: '0' },
    { name: '贴底通栏', value: '1' },
    { name: '双色连体', value: '2' },
    { name: '线框加购', value: '3' },
    { name: '沉底圆角', value: '4' },
] as const;

/** 仅商品详情购买导航可选，page 为操作标识，不跳转页面 */
export const goods_detail_action_links = [
    { name: '商品详情收藏操作', page: 'goods-detail://favor', key: 'favor' },
    { name: '商品详情客服入口', page: 'goods-detail://chat', key: 'service' },
    { name: '商品详情分享操作', page: 'goods-detail://share', key: 'share' },
] as const;

const goods_detail_action_link = (key: (typeof goods_detail_action_links)[number]['key']) => {
    const item = goods_detail_action_links.find((row) => row.key === key);
    return item ? { name: item.name, page: item.page } : {};
};

export const goods_bottom_icon_fields = [
    { name: '首页', value: 'home', icon: 'home', default_link: { name: '商城首页', page: '/pages/index/index' } },
    { name: '客服', value: 'service', icon: 'customer-service', default_link: goods_detail_action_link('service') },
    { name: '购物车', value: 'cart', icon: 'cart', default_link: { name: '购物车单页', page: '/pages/cart-page/cart-page' } },
    { name: '收藏', value: 'favor', icon: 'collect', default_link: goods_detail_action_link('favor') },
    { name: '分享', value: 'share', icon: 'share', default_link: goods_detail_action_link('share') },
] as const;

/** 与商品详情系统购买导航一致：首页、客服、购物车 */
export const goods_bottom_icon_show = ['home', 'service', 'cart'];

/** 系统主题红：加购搭配色、立即购买主色 */
export const goods_bottom_system_cart_bg = 'rgba(246, 193, 51, 1)';
export const goods_bottom_system_buy_bg = 'rgba(255, 0, 54, 1)';

const goods_bottom_old_cart_bg = 'rgba(255, 196, 0, 1)';
const goods_bottom_old_buy_bg = 'rgba(255, 105, 0, 1)';

/** 仍是旧默认黄/橙时，改成系统金黄 + 主红。只改这一对，其它风格不动。 */
export const ensure_goods_bottom_btn_colors = (style: Record<string, any> | null | undefined) => {
    if (!style || typeof style !== 'object' || style.btn_color_ready === '1') {
        return;
    }
    const cart = style.cart_btn_bg == null || style.cart_btn_bg === '' ? goods_bottom_old_cart_bg : String(style.cart_btn_bg);
    const buy = style.buy_btn_bg == null || style.buy_btn_bg === '' ? goods_bottom_old_buy_bg : String(style.buy_btn_bg);
    if (cart === goods_bottom_old_cart_bg && buy === goods_bottom_old_buy_bg) {
        style.cart_btn_bg = goods_bottom_system_cart_bg;
        style.buy_btn_bg = goods_bottom_system_buy_bg;
    }
    style.btn_color_ready = '1';
};

export const create_goods_bottom_icon_item = (
    partial?: Partial<{ id: string; key: string; name: string; icon: string; link: object; is_show: string }>
) => ({
    id: partial?.id || get_math(),
    key: partial?.key || get_math(),
    name: partial?.name ?? '图标',
    icon: partial?.icon ?? 'setup',
    img: [] as uploadList[],
    link: partial?.link ? { ...partial.link } : {},
    is_show: partial?.is_show == null || partial.is_show === '' ? '1' : String(partial.is_show),
});

const preset_keys = new Set(goods_bottom_icon_fields.map((item) => item.value));

const normalize_icon_row = (row: any, is_show?: string) => {
    const img = Array.isArray(row?.img) ? row.img : [];
    const show = is_show != null ? String(is_show) : row?.is_show == null || row?.is_show === '' ? '1' : String(row.is_show);
    return {
        ...row,
        id: row?.id || get_math(),
        key: row?.key || get_math(),
        name: row?.name == null ? '图标' : row.name,
        icon: row?.icon || (img.length === 0 ? 'setup' : ''),
        img,
        link: row?.link && typeof row.link === 'object' ? row.link : {},
        is_show: show === '0' ? '0' : '1',
    };
};

/**
 * 购买导航内容补齐。
 * nav_mode 空：旧页面保持自定义；新建页在创建时写成跟随系统。
 * 左侧项只整理一次，之后删除或关闭的项不再补回。
 */
export const ensure_goods_bottom_content = (content: Record<string, any> | null | undefined) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    if (content.nav_mode == null || content.nav_mode === '') {
        content.nav_mode = '1';
    }
    content.nav_mode = String(content.nav_mode) === '1' ? '1' : '0';
    if (!['0', '1', '2', '3', '4'].includes(String(content.theme ?? ''))) {
        content.theme = '0';
    }
    content.theme = String(content.theme);
    if (content.cart_btn_show == null || content.cart_btn_show === '') {
        content.cart_btn_show = '1';
    }
    content.cart_btn_show = String(content.cart_btn_show) === '0' ? '0' : '1';
    if (content.buy_btn_show == null || content.buy_btn_show === '') {
        content.buy_btn_show = '1';
    }
    content.buy_btn_show = String(content.buy_btn_show) === '0' ? '0' : '1';
    if (content.cart_btn_text == null) {
        content.cart_btn_text = '加入购物车';
    }
    if (content.buy_btn_text == null) {
        content.buy_btn_text = '立即购买';
    }
    if (content.nav_items_ready === '1' && Array.isArray(content.icon_list)) {
        fill_goods_bottom_action_links(content);
        return;
    }
    const show = Array.isArray(content.field_show) ? content.field_show.map(String) : [...goods_bottom_icon_show];
    const old = Array.isArray(content.icon_list) ? content.icon_list : [];
    const was_custom = String(content.content_mode) === '1';
    if (was_custom && old.length > 0) {
        content.icon_list = old.map((row: any) => normalize_icon_row(row));
    } else {
        const presets = goods_bottom_icon_fields.map((item) => {
            const found = old.find((row: any) => String(row?.key) === item.value);
            const visible = show.includes(item.value) ? '1' : '0';
            if (found) {
                return normalize_icon_row(found, found.is_show == null || found.is_show === '' ? visible : String(found.is_show));
            }
            return create_goods_bottom_icon_item({
                key: item.value,
                name: item.name,
                icon: item.icon,
                link: { ...item.default_link },
                is_show: visible,
            });
        });
        const extras = old
            .filter((row: any) => !preset_keys.has(String(row?.key)))
            .map((row: any) => normalize_icon_row(row));
        content.icon_list = [...presets, ...extras];
    }
    content.nav_items_ready = '1';
    fill_goods_bottom_action_links(content);
};

/** 收藏、客服、分享默认绑商品详情操作。只补一次，清空后的空链接不再填回。 */
const fill_goods_bottom_action_links = (content: Record<string, any>) => {
    if (content.action_link_ready === '1' || !Array.isArray(content.icon_list)) {
        return;
    }
    content.icon_list.forEach((row: any) => {
        const preset = goods_detail_action_links.find((item) => item.key === String(row?.key));
        if (!preset) {
            return;
        }
        const page = row?.link && typeof row.link === 'object' ? row.link.page : '';
        if (page == null || page === '') {
            row.link = { name: preset.name, page: preset.page };
        }
    });
    content.action_link_ready = '1';
};

const zero_padding = () => ({ ...old_padding });

const border_size_one = () => ({
    ...old_padding,
    padding: 1,
    padding_top: 1,
    padding_bottom: 1,
    padding_left: 1,
    padding_right: 1,
});

const split_radius = (n: number, side: 'left' | 'right') => ({
    ...old_radius,
    radius: n,
    radius_top_left: side === 'left' ? n : 0,
    radius_top_right: side === 'right' ? n : 0,
    radius_bottom_right: side === 'right' ? n : 0,
    radius_bottom_left: side === 'left' ? n : 0,
});

const assign_into = (host: Record<string, any>, key: string, next: Record<string, any>) => {
    if (!host[key] || typeof host[key] !== 'object') {
        host[key] = { ...next };
    } else {
        Object.assign(host[key], next);
    }
};

/** 各风格按钮色默认值（样式面板重置用） */
export const goods_bottom_theme_btn_defaults = (theme: string) => {
    const t = String(theme ?? '0');
    if (t === '1') {
        return {
            cart_btn_bg: 'rgba(255, 77, 79, 0.12)',
            buy_btn_bg: 'rgba(255, 77, 79, 1)',
            cart_btn_color: 'rgba(255, 77, 79, 1)',
            buy_btn_color: 'rgba(255, 255, 255, 1)',
            cart_btn_border: '',
            btn_radius: 22,
        };
    }
    if (t === '2') {
        return {
            cart_btn_bg: 'rgba(255, 196, 0, 1)',
            buy_btn_bg: 'rgba(255, 77, 79, 1)',
            cart_btn_color: 'rgba(255, 255, 255, 1)',
            buy_btn_color: 'rgba(255, 255, 255, 1)',
            cart_btn_border: '',
            btn_radius: 22,
        };
    }
    if (t === '3') {
        return {
            cart_btn_bg: 'rgba(255, 255, 255, 1)',
            buy_btn_bg: 'rgba(255, 77, 79, 1)',
            cart_btn_color: 'rgba(255, 77, 79, 1)',
            buy_btn_color: 'rgba(255, 255, 255, 1)',
            cart_btn_border: 'rgba(255, 77, 79, 1)',
            btn_radius: 22,
        };
    }
    if (t === '4') {
        return {
            cart_btn_bg: 'rgba(255, 140, 50, 1)',
            buy_btn_bg: 'rgba(255, 77, 79, 1)',
            cart_btn_color: 'rgba(255, 255, 255, 1)',
            buy_btn_color: 'rgba(255, 255, 255, 1)',
            cart_btn_border: '',
            btn_radius: 10,
        };
    }
    return {
        cart_btn_bg: goods_bottom_system_cart_bg,
        buy_btn_bg: goods_bottom_system_buy_bg,
        cart_btn_color: 'rgba(255, 255, 255, 1)',
        buy_btn_color: 'rgba(255, 255, 255, 1)',
        cart_btn_border: '',
        btn_radius: 20,
    };
};

/** 风格对应的按钮圆角、内边距、边线。写进原对象，避免圆角组件拿不到后续替换。 */
export const write_goods_bottom_btn_box = (style: Record<string, any>, theme: string) => {
    const t = String(theme ?? '0');
    const btn = goods_bottom_theme_btn_defaults(t);
    const n = btn.btn_radius;
    assign_into(style, 'cart_radius', t === '2' ? split_radius(n, 'left') : corner_radius(n));
    assign_into(style, 'buy_radius', t === '2' ? split_radius(n, 'right') : corner_radius(n));
    assign_into(style, 'cart_padding', zero_padding());
    assign_into(style, 'buy_padding', zero_padding());
    const cart_border_on = t === '3';
    style.cart_border_is_show = cart_border_on ? '1' : '0';
    style.cart_border_style = 'solid';
    style.cart_border_color = cart_border_on ? btn.cart_btn_border : btn.cart_btn_color;
    assign_into(style, 'cart_border_size', border_size_one());
    style.buy_border_is_show = '0';
    style.buy_border_style = 'solid';
    style.buy_border_color = btn.buy_btn_color;
    assign_into(style, 'buy_border_size', border_size_one());
};

const fill_missing_btn_box = (style: Record<string, any>, theme: string) => {
    const btn = goods_bottom_theme_btn_defaults(theme);
    if (!style.cart_radius || typeof style.cart_radius !== 'object') {
        assign_into(style, 'cart_radius', corner_radius(btn.btn_radius));
    }
    if (!style.buy_radius || typeof style.buy_radius !== 'object') {
        assign_into(style, 'buy_radius', corner_radius(btn.btn_radius));
    }
    if (!style.cart_padding || typeof style.cart_padding !== 'object') {
        assign_into(style, 'cart_padding', zero_padding());
    }
    if (!style.buy_padding || typeof style.buy_padding !== 'object') {
        assign_into(style, 'buy_padding', zero_padding());
    }
    if (style.cart_border_is_show == null) {
        style.cart_border_is_show = '0';
    }
    if (!style.cart_border_style) {
        style.cart_border_style = 'solid';
    }
    if (style.cart_border_color == null) {
        style.cart_border_color = btn.cart_btn_color;
    }
    if (!style.cart_border_size || typeof style.cart_border_size !== 'object') {
        assign_into(style, 'cart_border_size', border_size_one());
    }
    if (style.buy_border_is_show == null) {
        style.buy_border_is_show = '0';
    }
    if (!style.buy_border_style) {
        style.buy_border_style = 'solid';
    }
    if (style.buy_border_color == null) {
        style.buy_border_color = btn.buy_btn_color;
    }
    if (!style.buy_border_size || typeof style.buy_border_size !== 'object') {
        assign_into(style, 'buy_border_size', border_size_one());
    }
};

/**
 * 旧数据只有统一圆角和加购描边色。整理一次后，关闭的边线保持关闭。
 * 不放进默认对象，避免合并时把旧页面标成已整理。
 */
export const ensure_goods_bottom_btn_box = (style: Record<string, any> | null | undefined, theme: string) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    if (style.btn_box_ready === '1') {
        fill_missing_btn_box(style, theme);
        return;
    }
    const legacy_radius = style.btn_radius == null || style.btn_radius === '' ? null : Number(style.btn_radius);
    const legacy_border = style.cart_btn_border == null ? null : String(style.cart_btn_border);
    write_goods_bottom_btn_box(style, theme);
    if (legacy_radius != null && Number.isFinite(legacy_radius)) {
        const t = String(theme ?? '0');
        assign_into(style, 'cart_radius', t === '2' ? split_radius(legacy_radius, 'left') : corner_radius(legacy_radius));
        assign_into(style, 'buy_radius', t === '2' ? split_radius(legacy_radius, 'right') : corner_radius(legacy_radius));
    }
    if (legacy_border != null) {
        style.cart_border_is_show = legacy_border ? '1' : '0';
        if (legacy_border) {
            style.cart_border_color = legacy_border;
        }
    }
    style.btn_box_ready = '1';
};

/** 切换风格时套用最佳默认样式（保留用户之后的细调） */
export const apply_best_goods_bottom_style = (s: Record<string, any>, theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const t = String(theme ?? '0');
    if (!s.common_style || typeof s.common_style !== 'object') {
        s.common_style = { ...defaultCommon };
    }
    const c = s.common_style;
    const btn = goods_bottom_theme_btn_defaults(t);
    Object.assign(s, btn);
    write_goods_bottom_btn_box(s, t);
    s.btn_box_ready = '1';
    s.icon_color = 'rgba(51, 51, 51, 1)';
    s.icon_text_color = 'rgba(51, 51, 51, 1)';
    s.icon_size = 20;
    s.icon_text_size = 10;
    s.favor_active_icon_color = goods_bottom_system_buy_bg;
    s.favor_active_text_color = goods_bottom_system_buy_bg;
    if (s.favor_active_icon == null) {
        s.favor_active_icon = 'heart';
    }
    if (!Array.isArray(s.favor_active_img)) {
        s.favor_active_img = [];
    }
    c.color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];

    if (t === '1') {
        // 贴底通栏
        Object.assign(c, {
            padding: 8,
            padding_top: 8,
            padding_bottom: 8,
            padding_left: 12,
            padding_right: 12,
            margin: 0,
            margin_top: 0,
            margin_bottom: 0,
            margin_left: 0,
            margin_right: 0,
            radius: 0,
            radius_top_left: 0,
            radius_top_right: 0,
            radius_bottom_left: 0,
            radius_bottom_right: 0,
            box_shadow_color: 'rgba(0, 0, 0, 0.06)',
            box_shadow_x: 0,
            box_shadow_y: -2,
            box_shadow_blur: 10,
            box_shadow_spread: 0,
        });
    } else if (t === '2' || t === '3') {
        // 双色连体 / 线框加购：悬浮圆角底栏
        Object.assign(c, {
            padding: 8,
            padding_top: 8,
            padding_bottom: 8,
            padding_left: 10,
            padding_right: 10,
            margin: 0,
            margin_top: 0,
            margin_bottom: 12,
            margin_left: 12,
            margin_right: 12,
            radius: 28,
            radius_top_left: 28,
            radius_top_right: 28,
            radius_bottom_left: 28,
            radius_bottom_right: 28,
            box_shadow_color: 'rgba(0, 0, 0, 0.08)',
            box_shadow_x: 0,
            box_shadow_y: 4,
            box_shadow_blur: 16,
            box_shadow_spread: 0,
        });
    } else if (t === '4') {
        // 沉底圆角
        Object.assign(c, {
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 12,
            padding_right: 12,
            margin: 0,
            margin_top: 0,
            margin_bottom: 0,
            margin_left: 0,
            margin_right: 0,
            radius: 16,
            radius_top_left: 16,
            radius_top_right: 16,
            radius_bottom_left: 0,
            radius_bottom_right: 0,
            box_shadow_color: 'rgba(0, 0, 0, 0.08)',
            box_shadow_x: 0,
            box_shadow_y: -4,
            box_shadow_blur: 16,
            box_shadow_spread: 0,
        });
    } else {
        // 胶囊悬浮（默认）
        Object.assign(c, {
            padding: 8,
            padding_top: 8,
            padding_bottom: 8,
            padding_left: 10,
            padding_right: 10,
            margin: 0,
            margin_top: 0,
            margin_bottom: 12,
            margin_left: 12,
            margin_right: 12,
            radius: 30,
            radius_top_left: 30,
            radius_top_right: 30,
            radius_bottom_left: 30,
            radius_bottom_right: 30,
            box_shadow_color: 'rgba(0, 0, 0, 0.08)',
            box_shadow_x: 0,
            box_shadow_y: 4,
            box_shadow_blur: 16,
            box_shadow_spread: 0,
        });
    }
};

export type GoodsBottomNavComData = {
    content: {
        /** 底部栏风格 */
        theme: string;
        /** 0跟随系统 1自定义。空表示旧数据，打开后按自定义处理 */
        nav_mode?: string;
        /** 旧字段：0默认勾选 1自定义列表 */
        content_mode: string;
        /** 旧字段：默认模式左侧展示项 */
        field_show: string[];
        /** 旧字段，不再控制显示。按钮是否出现以商品购买导航为准 */
        cart_btn_show: string;
        /** 旧字段，不再控制显示。按钮是否出现以商品购买导航为准 */
        buy_btn_show: string;
        cart_btn_text: string;
        buy_btn_text: string;
        /** 左侧导航只整理过一次 */
        nav_items_ready?: string;
        /** 左侧导航：每项单独开关、名称、图标，可继续添加 */
        icon_list: {
            id: string;
            key: string;
            name: string;
            icon: string;
            img: uploadList[];
            link: object;
            is_show: string;
        }[];
    };
    style: {
        cart_btn_bg: string;
        buy_btn_bg: string;
        cart_btn_color: string;
        buy_btn_color: string;
        /** 旧字段：加购描边色。新边线用 cart_border_* */
        cart_btn_border: string;
        cart_radius?: radiusStyle;
        buy_radius?: radiusStyle;
        cart_padding?: paddingStyle;
        buy_padding?: paddingStyle;
        cart_border_is_show?: string;
        cart_border_color?: string;
        cart_border_style?: string;
        cart_border_size?: paddingStyle;
        buy_border_is_show?: string;
        buy_border_color?: string;
        buy_border_style?: string;
        buy_border_size?: paddingStyle;
        icon_color: string;
        icon_text_color: string;
        icon_size: number;
        icon_text_size: number;
        /** 收藏成功后的图标，空字符串表示沿用该项自己的图标 */
        favor_active_icon?: string;
        favor_active_img?: uploadList[];
        favor_active_icon_color?: string;
        favor_active_text_color?: string;
        btn_radius: number;
        common_style: object;
    };
};

const build_icon_list = () =>
    goods_bottom_icon_fields
        .filter((item) => goods_bottom_icon_show.includes(item.value as (typeof goods_bottom_icon_show)[number]))
        .map((item) =>
            create_goods_bottom_icon_item({
                key: item.value,
                name: item.name,
                icon: item.icon,
                link: { ...item.default_link },
            })
        );

const defaultGoodsBottomNav: GoodsBottomNavComData = {
    content: {
        theme: '0',
        content_mode: '0',
        field_show: [...goods_bottom_icon_show],
        cart_btn_show: '1',
        buy_btn_show: '1',
        cart_btn_text: '加入购物车',
        buy_btn_text: '立即购买',
        icon_list: build_icon_list(),
    },
    style: {
        cart_btn_bg: goods_bottom_system_cart_bg,
        buy_btn_bg: goods_bottom_system_buy_bg,
        cart_btn_color: 'rgba(255, 255, 255, 1)',
        buy_btn_color: 'rgba(255, 255, 255, 1)',
        cart_btn_border: '',
        cart_radius: corner_radius(20),
        buy_radius: corner_radius(20),
        cart_padding: { ...old_padding },
        buy_padding: { ...old_padding },
        cart_border_is_show: '0',
        cart_border_color: 'rgba(255, 255, 255, 1)',
        cart_border_style: 'solid',
        cart_border_size: {
            ...old_padding,
            padding: 1,
            padding_top: 1,
            padding_bottom: 1,
            padding_left: 1,
            padding_right: 1,
        },
        buy_border_is_show: '0',
        buy_border_color: 'rgba(255, 255, 255, 1)',
        buy_border_style: 'solid',
        buy_border_size: {
            ...old_padding,
            padding: 1,
            padding_top: 1,
            padding_bottom: 1,
            padding_left: 1,
            padding_right: 1,
        },
        icon_color: 'rgba(51, 51, 51, 1)',
        icon_text_color: 'rgba(51, 51, 51, 1)',
        icon_size: 20,
        icon_text_size: 10,
        favor_active_icon: 'heart',
        favor_active_img: [],
        favor_active_icon_color: goods_bottom_system_buy_bg,
        favor_active_text_color: goods_bottom_system_buy_bg,
        btn_radius: 20,
        common_style: {
            ...defaultCommon,
            padding: 8,
            padding_top: 8,
            padding_bottom: 8,
            padding_left: 10,
            padding_right: 10,
            margin: 0,
            margin_top: 0,
            margin_bottom: 12,
            margin_left: 12,
            margin_right: 12,
            radius: 30,
            radius_top_left: 30,
            radius_top_right: 30,
            radius_bottom_left: 30,
            radius_bottom_right: 30,
            box_shadow_color: 'rgba(0, 0, 0, 0.08)',
            box_shadow_x: 0,
            box_shadow_y: 4,
            box_shadow_blur: 16,
            box_shadow_spread: 0,
            color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        },
    },
};

export default defaultGoodsBottomNav;
