import { get_cookie, get_math } from '@/utils';
import { commonStore } from '@/store';
import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_margin, old_padding } from '@/utils/common';

/** 横向导航默认背景，目录和组件标识 line-nav 一致 */
const LINE_NAV_BG_PATH = '/static/diy/images/components/model-line-nav/content-bg.png';

const line_nav_host = () => {
    try {
        const host = commonStore().common.config.attachment_host;
        if (host) {
            return String(host).replace(/\/$/, '');
        }
    } catch {
        /* pinia 还没就绪时走下面的兜底 */
    }
    const cookie = get_cookie('attachment_host');
    if (cookie && cookie !== 'null') {
        return String(cookie).replace(/\/$/, '');
    }
    if (import.meta.env.VITE_APP_BASE_API == '/dev-admin') {
        return 'http://shopxo.com';
    }
    return '';
};

/** 带附件域名的默认背景，手机端按这个地址取图 */
export const line_nav_background = (): uploadList[] => {
    return [{ url: `${line_nav_host()}${LINE_NAV_BG_PATH}`, title: '横向导航背景' }];
};

/** 还没设过背景图时补上默认图。用户清空后 content_bg_img_ready 为 1，不再补回 */
export const ensure_line_nav_background = (style: Record<string, any> | null | undefined) => {
    if (!style || style.content_bg_img_ready === '1') {
        return;
    }
    const img = style.content_background_img;
    const empty = !Array.isArray(img) || img.length === 0;
    if (!empty) {
        style.content_bg_img_ready = '1';
        return;
    }
    if (!line_nav_host()) {
        return;
    }
    style.content_background_img = line_nav_background();
    style.content_background_img_style = '4';
    style.content_bg_img_ready = '1';
};

export type LineNavItem = {
    id: string;
    title: string;
    img: uploadList[];
    icon: string;
    link: object;
};

export type LineNavComData = {
    content: {
        content_top: object;
        /** left 左右(图标左) | top 上下(图标上) */
        layout: string;
        /** 每行显示数量，超出换行 */
        column: number;
        /** 是否显示列间竖线 */
        divider_v_show: string;
        /** 是否显示行间横线 */
        divider_h_show: string;
        nav_list: LineNavItem[];
    };
    style: {
        item_color: string;
        item_size: number;
        item_weight: string;
        icon_size: number;
        /** 图标字体颜色（上传图时不影响） */
        icon_color: string;
        /** 图标与文字间距 */
        icon_text_gap: number;
        /** 入口项内边距 */
        item_padding: paddingStyle;
        /** 竖线 */
        divider_v_color: string;
        divider_v_width: number;
        divider_v_margin: marginStyle;
        /** 横线 */
        divider_h_color: string;
        divider_h_height: number;
        divider_h_margin: marginStyle;
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        /** 默认背景已写入。用户清空后保持空 */
        content_bg_img_ready?: string;
        /** 内容四角圆角 */
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        common_style: object;
    };
};

/** 超级会员 · 会员码 */
const VIP_MEMBER_CODE_LINK = { name: '会员码', page: '/pages/plugins/vip/member-code/member-code' };
/** 钱包 · 付款码 */
const WALLET_PAYMENT_CODE_LINK = { name: '付款码', page: '/pages/plugins/wallet/payment-code/payment-code' };

/** 默认「会员码 / 付款码」没填过链接时补上插件页面。page 为 '' 表示用户清空，保持为空 */
export const ensure_line_nav_links = (list: any[] | null | undefined) => {
    if (!Array.isArray(list)) {
        return;
    }
    list.forEach((item) => {
        if (!item || typeof item !== 'object') {
            return;
        }
        const link = item.link && typeof item.link === 'object' ? item.link : null;
        const page = link && 'page' in link ? link.page : undefined;
        if (page != null && page !== undefined) {
            return;
        }
        const title = String(item.title || '');
        if (title === '会员码') {
            item.link = { ...VIP_MEMBER_CODE_LINK };
        } else if (title === '付款码' || title === '支付码') {
            item.link = { ...WALLET_PAYMENT_CODE_LINK };
        }
    });
};

const default_list = (): LineNavItem[] => [
    { id: get_math(), title: '会员码', img: [], icon: 'qrcode', link: { ...VIP_MEMBER_CODE_LINK } },
    { id: get_math(), title: '付款码', img: [], icon: 'scan', link: { ...WALLET_PAYMENT_CODE_LINK } },
];

const defaultLineNav: LineNavComData = {
    content: {
        content_top: { ...commonTop },
        layout: 'left',
        column: 2,
        divider_v_show: '1',
        divider_h_show: '1',
        nav_list: default_list(),
    },
    style: {
        item_color: 'rgba(232, 220, 196, 1)',
        item_size: 13,
        item_weight: '400',
        icon_size: 18,
        icon_color: 'rgba(232, 220, 196, 1)',
        icon_text_gap: 8,
        item_padding: {
            ...old_padding,
            padding_left: 8,
            padding_right: 8,
        },
        divider_v_color: 'rgba(232, 220, 196, 0.35)',
        divider_v_width: 1,
        divider_v_margin: {
            ...old_margin,
            margin_top: 4,
            margin_bottom: 4,
        },
        divider_h_color: 'rgba(232, 220, 196, 0.35)',
        divider_h_height: 1,
        divider_h_margin: {
            ...old_margin,
            margin_left: 12,
            margin_right: 12,
        },
        /** 默认深色底，对齐设计稿 */
        content_color_list: [{ color: 'rgba(44, 51, 68, 1)', color_percentage: undefined }],
        content_direction: '180deg',
        content_background_img: [],
        content_background_img_style: '4',
        content_radius: corner_radius(12),
        content_padding: {
            padding: 14,
            padding_top: 14,
            padding_bottom: 14,
            padding_left: 12,
            padding_right: 12,
        },
        common_style: {
            ...defaultCommon,
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 12,
            padding_right: 12,
            color_list: [{ color: '', color_percentage: undefined }],
        },
    },
};

export default defaultLineNav;
