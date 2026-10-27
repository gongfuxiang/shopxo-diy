import { get_math } from '@/utils';
import { corner_radius, fill_corner_radius, old_margin } from '@/utils/common';
import defaultCommon from './index';
import commonTop from './common-top';

/** 标题装饰切到图片/图标时写入，用户清空后不再填回 */
export const service_nav_default_icon = 'menu-recommend';

/**
 * 旧数据：0 宫格、1 列表。现在：0 列表、1 九宫格。
 * 只换一次，已保存的页面看起来不变。
 */
export const normalize_service_nav_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    if (content.service_theme_ready !== '1') {
        content.theme = String(content.theme) === '1' ? '0' : '1';
        content.service_theme_ready = '1';
    }
    if (content.theme !== '0' && content.theme !== '1') {
        content.theme = '0';
    }
    if (content.title_show == null || content.title_show === '') {
        content.title_show = '1';
    }
    content.title_show = String(content.title_show) === '0' ? '0' : '1';
    if (content.title == null) {
        content.title = '我的服务';
    }
    if (!['left', 'center', 'right'].includes(String(content.title_align ?? ''))) {
        content.title_align = 'left';
    }
    if (content.title_bar_show == null || content.title_bar_show === '') {
        content.title_bar_show = '0';
    }
    // 装饰竖条已去掉。旧数据开着竖条时关掉，避免开关被当成图片/图标
    if (content.title_bar_type === 'line') {
        content.title_bar_show = '0';
    }
    content.title_bar_show = String(content.title_bar_show) === '1' ? '1' : '0';
    content.title_bar_type = 'img-icon';
    if (!Array.isArray(content.title_bar_img)) {
        content.title_bar_img = [];
    }
    if (content.title_bar_icon == null) {
        content.title_bar_icon = '';
    }
    if (content.column == null) {
        content.column = 4;
    }
    if (content.display_style == null) {
        content.display_style = 'fixed';
    }
    if (content.row == null) {
        content.row = 1;
    }
    if (content.arrow_show == null || content.arrow_show === '') {
        content.arrow_show = '1';
    }
    content.arrow_show = String(content.arrow_show) === '0' ? '0' : '1';
    if (!Array.isArray(content.arrow_img)) {
        content.arrow_img = [];
    }
    // 空字符串是用户清掉的，不能再写回默认箭头
    if (content.arrow_icon == null) {
        content.arrow_icon = content.arrow_show === '1' && content.arrow_img.length === 0 ? 'arrow-right' : '';
    }
    if (!Array.isArray(content.service_list)) {
        content.service_list = [];
    }
    content.service_list.forEach((item: any) => {
        if (!item || typeof item !== 'object') {
            return;
        }
        if (!Array.isArray(item.img)) {
            item.img = [];
        }
        // 只补从未设置过的图标。空字符串是用户清掉的，保持为空
        if (item.icon == null && item.img.length === 0) {
            item.icon = 'setup';
        }
        if (item.right_text == null) {
            item.right_text = '';
        }
    });
    ensure_service_nav_links(content);
};

export const normalize_service_nav_style = (style: Record<string, any>) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    fill_corner_radius(style, 'content_radius', 10);
    if (style.title_bar_color == null) {
        style.title_bar_color = 'rgba(255, 77, 99, 1)';
    }
    if (style.title_bar_color_end == null) {
        style.title_bar_color_end = 'rgba(255, 176, 192, 1)';
    }
    if (style.title_bar_size == null) {
        style.title_bar_size = 14;
    }
    if (style.title_bar_icon_color == null) {
        style.title_bar_icon_color = 'rgba(255, 77, 99, 1)';
    }
    if (style.icon_text_gap == null || style.icon_text_gap === '') {
        style.icon_text_gap = 12;
    }
    if (!style.divider_margin || typeof style.divider_margin !== 'object' || !('margin_top' in style.divider_margin)) {
        const n = typeof style.divider_margin === 'number' ? style.divider_margin : 0;
        style.divider_margin = { ...old_margin, margin: n, margin_top: n, margin_bottom: n, margin_left: n, margin_right: n };
    }
};

export type ServiceNavItem = {
    id: string;
    title: string;
    /** 列表风格：箭头左侧文案，每项单独设置 */
    right_text: string;
    img: uploadList[];
    icon: string;
    link: object;
};

interface DefaultServiceNav {
    content: {
        content_top: object;
        /** 0列表 1九宫格 */
        theme: string;
        service_theme_ready: string;
        /** 是否显示标题 */
        title_show: string;
        title: string;
        /** left | center | right */
        title_align: string;
        /** 标题左侧装饰 */
        title_bar_show: string;
        /** line | img-icon */
        title_bar_type: string;
        title_bar_img: uploadList[];
        title_bar_icon: string;
        /** 样式一每行数量 */
        column: number;
        /** 样式一：fixed 固定显示 | slide 分页滑动（对齐导航组） */
        display_style: string;
        /** 样式一分页滑动时显示行数 */
        row: number;
        /** 列表右侧图标开关（样式二） */
        arrow_show: string;
        /** 右侧图标图片 */
        arrow_img: uploadList[];
        /** 右侧图标 class，默认 arrow-right */
        arrow_icon: string;
        service_list: ServiceNavItem[];
    };
    style: {
        title_color: string;
        title_size: number;
        title_bar_color: string;
        title_bar_color_end: string;
        title_bar_size: number;
        title_bar_icon_color: string;
        item_color: string;
        item_size: number;
        icon_size: number;
        /** 图标字体颜色（上传图时不影响） */
        icon_color: string;
        /** 图标和文字之间的间距 */
        icon_text_gap: number;
        /** 服务项内边距（上下左右） */
        item_padding: paddingStyle;
        arrow_color: string;
        arrow_size: number;
        /** 列表风格：箭头左侧文案统一样式 */
        right_text_color: string;
        right_text_size: number;
        divider_color: string;
        /** 列表分割线高度（厚度） */
        divider_height: number;
        /** solid 实线 / dashed 虚线 / dotted 点线 */
        divider_style: string;
        /** 列表分割线边距（左右控制宽度） */
        divider_margin: marginStyle;
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        /** 分页滑动：自动轮播 */
        is_roll: string;
        interval_time: number;
        /** translation 平移 | cut-screen 切屏 */
        rolling_fashion: string;
        /** 指示器 */
        is_show: string;
        indicator_style: string;
        indicator_new_location: string;
        indicator_location: string;
        indicator_size: number;
        indicator_bottom: number;
        indicator_radius: radiusStyle;
        actived_color: string;
        color: string;
        common_style: object;
    };
}

type ServiceNavPreset = {
    title: string;
    icon: string;
    page: string;
    /** 旧默认标题，链接还是空时按这个补地址 */
    alias?: string[];
};

/** 每个用户中心一条。page 为 '' 表示用户清空，不再写回 */
const service_nav_presets: ServiceNavPreset[] = [
    { title: '我的收藏', icon: 'collect', page: '/pages/user-favor/user-favor' },
    { title: '我的地址', icon: 'address', page: '/pages/user-address/user-address' },
    { title: '我的足迹', icon: 'historical-records', page: '/pages/user-goods-browse/user-goods-browse' },
    { title: '我的积分', icon: 'points-terse', page: '/pages/user-integral/user-integral' },
    { title: '我的消息', icon: 'smallbell', page: '/pages/message/message' },
    { title: '我的卡券', icon: 'gift', page: '/pages/plugins/coupon/user/user', alias: ['我的优惠券', '我的卡劵'] },
    { title: '我的会员', icon: 'membership-linear', page: '/pages/plugins/vip/user/user', alias: ['我的等级'] },
    { title: '我的分销', icon: 'share', page: '/pages/plugins/distribution/user/user', alias: ['我的推广'] },
    { title: '我的钱包', icon: 'wallet-recharge', page: '/pages/plugins/wallet/user/user', alias: ['我的余额'] },
    { title: '优购返现', icon: 'cash', page: '/pages/plugins/excellentbuyreturntocash/profit/profit', alias: ['消费收益'] },
    { title: '我的发票', icon: 'log-list', page: '/pages/plugins/invoice/invoice/invoice' },
    { title: '我的签到', icon: 'sign-in', page: '/pages/plugins/signin/user/user' },
    { title: '礼品卡', icon: 'gift-fine', page: '/pages/plugins/giftcard/index/index', alias: ['我的礼品卡'] },
    { title: '我的留言', icon: 'message-square', page: '/pages/plugins/ask/user-list/user-list', alias: ['问答/留言'] },
    { title: '虚拟币', icon: 'points-terse', page: '/pages/plugins/coin/user/user', alias: ['我的虚拟币'] },
    { title: '配送员', icon: 'delivery', page: '/pages/plugins/delivery/order/order' },
    { title: '订单核销', icon: 'scan', page: '/pages/plugins/realstore/check/check' },
    { title: '门店订单', icon: 'shop-order', page: '/pages/plugins/realstore/orderallot-list/orderallot-list' },
    { title: '店铺收藏', icon: 'collect', page: '/pages/plugins/shop/favor/favor' },
    { title: '我的文档', icon: 'text', page: '/pages/plugins/doc/user/user' },
    { title: '我的博文', icon: 'edit', page: '/pages/plugins/blog/user-list/user-list' },
    { title: '投诉举报', icon: 'complaint', page: '/pages/plugins/complaint/user/user' },
    { title: '商品反馈', icon: 'wait-comment', page: '/pages/plugins/orderfeed/user/user' },
    { title: '我的砍价', icon: 'bargain', page: '/pages/plugins/bargain/order/order' },
    { title: '我的拼团', icon: 'user-group', page: '/pages/plugins/groupbuy/order/order' },
    { title: '预售订单', icon: 'calendar', page: '/pages/plugins/presale/order/order' },
    { title: '我的送礼', icon: 'gift', page: '/pages/plugins/givegift/gift/gift' },
    { title: '实名认证', icon: 'admin-auth', page: '/pages/plugins/certificate/userauth/userauth' },
    { title: '我的中奖', icon: 'star', page: '/pages/plugins/lottery/record/record' },
    { title: '就诊人', icon: 'doctor', page: '/pages/plugins/hospital/patient-list/patient-list' },
];

const old_default_titles = ['我的优惠券', '我的地址', '我的足迹', '我的等级', '我的收藏', '我的积分', '我的余额', '礼品卡', '我的推广', '消费收益'];

const link_of = (preset: ServiceNavPreset) => ({ name: preset.title, page: preset.page });

const preset_by_title = (title: string) =>
    service_nav_presets.find((item) => item.title === title || (item.alias || []).includes(title));

const link_page = (link: any) => (link && typeof link === 'object' && 'page' in link ? link.page : undefined);

/** 还是最初那 10 条空链接时，换成各插件用户中心。改过标题或填过链接的列表只补空地址 */
export const ensure_service_nav_links = (content: Record<string, any> | null | undefined) => {
    if (!content || typeof content !== 'object' || !Array.isArray(content.service_list)) {
        return;
    }
    const list = content.service_list;
    const stock =
        content.service_links_ready !== '1' &&
        list.length > 0 &&
        list.every((item: any) => old_default_titles.includes(String(item?.title || ''))) &&
        list.every((item: any) => link_page(item?.link) == null);
    if (stock) {
        content.service_list = service_nav_presets.map((item) => ({
            id: get_math(),
            title: item.title,
            right_text: '',
            img: [],
            icon: item.icon,
            link: link_of(item),
        }));
        content.service_links_ready = '1';
        content.service_icon_ready = '1';
        content.service_icon_line_ready = '1';
        return;
    }
    list.forEach((item: any) => {
        if (!item || typeof item !== 'object') {
            return;
        }
        if (link_page(item.link) != null) {
            return;
        }
        const preset = preset_by_title(String(item.title || ''));
        if (preset) {
            item.link = link_of(preset);
        }
    });
    content.service_links_ready = '1';
    if (content.service_icon_ready !== '1') {
        list.forEach((item: any) => {
            if (!item || typeof item !== 'object') {
                return;
            }
            const has_img = Array.isArray(item.img) && item.img.length > 0;
            if (has_img || (item.icon != null && item.icon !== '' && item.icon !== 'setup')) {
                return;
            }
            const preset = preset_by_title(String(item.title || ''));
            if (preset) {
                item.icon = preset.icon;
            }
        });
        content.service_icon_ready = '1';
    }
    // 上一轮自动填过的实心图标，换成同含义的线框。用户另选的图标不动
    const filled_icons = ['wallet', 'file', 'folder', 'ask', 'points', 'admin-article', 'comment'];
    if (content.service_icon_line_ready !== '1') {
        list.forEach((item: any) => {
            if (!item || typeof item !== 'object') {
                return;
            }
            const has_img = Array.isArray(item.img) && item.img.length > 0;
            if (has_img) {
                return;
            }
            const preset = preset_by_title(String(item.title || ''));
            if (!preset) {
                return;
            }
            if (item.icon == null || item.icon === 'setup' || filled_icons.includes(item.icon)) {
                item.icon = preset.icon;
            }
        });
        content.service_icon_line_ready = '1';
    }
};

const default_list = (): ServiceNavItem[] =>
    service_nav_presets.map((item) => ({
        id: get_math(),
        title: item.title,
        right_text: '',
        img: [],
        icon: item.icon,
        link: link_of(item),
    }));

const defaultServiceNav: DefaultServiceNav = {
    content: {
        content_top: {
            ...commonTop,
        },
        theme: '0',
        service_theme_ready: '1',
        title_show: '1',
        title: '我的服务',
        title_align: 'left',
        title_bar_show: '0',
        title_bar_type: 'img-icon',
        title_bar_img: [],
        title_bar_icon: '',
        column: 4,
        display_style: 'fixed',
        row: 1,
        arrow_show: '1',
        arrow_img: [],
        arrow_icon: 'arrow-right',
        service_list: default_list(),
    },
    style: {
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 15,
        title_bar_color: 'rgba(255, 77, 99, 1)',
        title_bar_color_end: 'rgba(255, 176, 192, 1)',
        title_bar_size: 14,
        title_bar_icon_color: 'rgba(255, 77, 99, 1)',
        item_color: 'rgba(51, 51, 51, 1)',
        item_size: 12,
        icon_size: 28,
        icon_color: 'rgba(51, 51, 51, 1)',
        icon_text_gap: 12,
        item_padding: {
            padding: 0,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 0,
            padding_right: 0,
        },
        arrow_color: 'rgba(153, 153, 153, 1)',
        arrow_size: 12,
        right_text_color: 'rgba(153, 153, 153, 1)',
        right_text_size: 12,
        divider_color: 'rgba(240, 240, 240, 1)',
        divider_height: 1,
        divider_style: 'solid',
        divider_margin: {
            margin: 0,
            margin_top: 0,
            margin_bottom: 0,
            margin_left: 0,
            margin_right: 0,
        },
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '0',
        content_radius: corner_radius(10),
        content_padding: {
            padding: 14,
            padding_top: 14,
            padding_bottom: 14,
            padding_left: 14,
            padding_right: 14,
        },
        is_roll: '1',
        interval_time: 3,
        rolling_fashion: 'translation',
        is_show: '1',
        indicator_style: 'dot',
        indicator_new_location: 'bottom',
        indicator_location: 'center',
        indicator_size: 5,
        indicator_bottom: 16,
        indicator_radius: {
            radius: 4,
            radius_top_left: 4,
            radius_top_right: 4,
            radius_bottom_left: 4,
            radius_bottom_right: 4,
        },
        actived_color: '#2A94FF',
        color: '#DDDDDD',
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

export default defaultServiceNav;
