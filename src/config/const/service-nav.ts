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

const default_icons = ['gift', 'address', 'historical-records', 'membership-linear', 'collect', 'points-terse', 'transfer', 'gift-fine', 'share', 'cash'];

const default_titles = ['我的优惠券', '我的地址', '我的足迹', '我的等级', '我的收藏', '我的积分', '我的余额', '礼品卡', '我的推广', '消费收益'];

const default_list = (): ServiceNavItem[] =>
    default_titles.map((title, index) => ({
        id: get_math(),
        title,
        right_text: '',
        img: [],
        icon: default_icons[index] || 'setup',
        link: {},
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
