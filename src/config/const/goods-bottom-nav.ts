import { get_math } from '@/utils';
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

export const goods_bottom_icon_fields = [
    { name: '首页', value: 'home', icon: 'home', default_link: { name: '商城首页', page: '/pages/index/index' } },
    { name: '收藏', value: 'favor', icon: 'collect', default_link: {} },
    { name: '购物车', value: 'cart', icon: 'cart', default_link: { name: '购物车', page: '/pages/cart/cart' } },
    { name: '客服', value: 'service', icon: 'service', default_link: {} },
    { name: '分享', value: 'share', icon: 'share', default_link: {} },
] as const;

export const goods_bottom_icon_show = ['home', 'cart', 'share'];

export const create_goods_bottom_icon_item = (
    partial?: Partial<{ id: string; key: string; name: string; icon: string; link: object }>
) => ({
    id: partial?.id || get_math(),
    key: partial?.key || get_math(),
    name: partial?.name ?? '图标',
    icon: partial?.icon ?? 'setup',
    img: [] as uploadList[],
    link: partial?.link ? { ...partial.link } : {},
});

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
        cart_btn_bg: 'rgba(255, 196, 0, 1)',
        buy_btn_bg: 'rgba(255, 105, 0, 1)',
        cart_btn_color: 'rgba(255, 255, 255, 1)',
        buy_btn_color: 'rgba(255, 255, 255, 1)',
        cart_btn_border: '',
        btn_radius: 20,
    };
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
    s.icon_color = 'rgba(51, 51, 51, 1)';
    s.icon_text_color = 'rgba(51, 51, 51, 1)';
    s.icon_size = 20;
    s.icon_text_size = 10;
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
        /** 0默认 1自定义 */
        content_mode: string;
        /** 默认模式：左侧图标展示项 */
        field_show: string[];
        /** 加入购物车按钮 1显示 0隐藏 */
        cart_btn_show: string;
        /** 立即购买固定显示 */
        buy_btn_show: string;
        cart_btn_text: string;
        buy_btn_text: string;
        /** 自定义模式：可增删排序的图标列表 */
        icon_list: {
            id: string;
            key: string;
            name: string;
            icon: string;
            img: uploadList[];
            link: object;
        }[];
    };
    style: {
        cart_btn_bg: string;
        buy_btn_bg: string;
        cart_btn_color: string;
        buy_btn_color: string;
        /** 加购描边色（线框风格用，空则无描边） */
        cart_btn_border: string;
        icon_color: string;
        icon_text_color: string;
        icon_size: number;
        icon_text_size: number;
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
        cart_btn_bg: 'rgba(255, 196, 0, 1)',
        buy_btn_bg: 'rgba(255, 105, 0, 1)',
        cart_btn_color: 'rgba(255, 255, 255, 1)',
        buy_btn_color: 'rgba(255, 255, 255, 1)',
        cart_btn_border: '',
        icon_color: 'rgba(51, 51, 51, 1)',
        icon_text_color: 'rgba(51, 51, 51, 1)',
        icon_size: 20,
        icon_text_size: 10,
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
