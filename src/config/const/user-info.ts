import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, fill_corner_radius, old_margin, old_padding } from '@/utils/common';

/** 用户信息入口卡片 */
export type UserInfoEntrance = {
    id: string;
    title: string;
    desc: string;
    img: uploadList[];
    icon?: string;
    link: object;
};

interface DefaultUserInfo {
    content: {
        content_top: object;
        /** 样式：0样式一(原) 1样式二 2样式三 3样式四 4样式五 5样式六 */
        theme: string;
        config: string[];
        icon_setting: { id: string; img: uploadList[]; link: object; icon: string }[];
        /** 会员中心 / 积分商城 双入口（样式二~六） */
        entrance_list: UserInfoEntrance[];
        /** 入口布局：1一行一个 2一行两个 */
        entrance_layout: string;
        /** 入口图标位置：left | right */
        entrance_icon_position: string;
        /** 样式五右侧卡片（最多 1 个，空数组表示已删除） */
        side_list: UserInfoEntrance[];
    };
    style: {
        user_avatar_size: string;
        user_name_color: string;
        user_name_weight: string;
        user_name_size: number;
        number_code_color_list: color_list[];
        number_code_color: string;
        number_code_direction: string;
        number_code_weight: string;
        number_code_size: number;
        /** ID 金色块内边距、四角圆角 */
        number_code_padding: paddingStyle;
        number_code_radius: radiusStyle;
        img_size: string;
        img_space: string;
        stats_name_color: string;
        stats_name_weight: string;
        stats_name_size: number;
        stats_number_color: string;
        stats_number_weight: string;
        stats_number_size: number;
        /** 入口标题颜色 */
        entrance_title_color: string;
        entrance_title_size: number;
        /** 入口副文案颜色 */
        entrance_desc_color: string;
        entrance_desc_size: number;
        /** 统计区背景、背景图、四角圆角、内边距 */
        stats_color_list: color_list[];
        stats_direction: string;
        stats_background_img: uploadList[];
        stats_background_img_style: string;
        stats_padding: paddingStyle;
        stats_radius: radiusStyle;
        /** 双入口卡片四角圆角 */
        entrance_radius: radiusStyle;
        /** 入口卡片背景（支持渐变） */
        entrance_color_list: color_list[];
        entrance_direction: string;
        entrance_background_img: uploadList[];
        entrance_background_img_style: string;
        entrance_padding: paddingStyle;
        /** 样式四/五/六基础信息卡片背景 */
        profile_color_list: color_list[];
        profile_direction: string;
        profile_background_img: uploadList[];
        profile_background_img_style: string;
        profile_padding: paddingStyle;
        profile_radius: radiusStyle;
        /** 样式五右侧卡片 */
        side_title_color: string;
        side_title_size: number;
        side_desc_color: string;
        side_desc_size: number;
        side_color_list: color_list[];
        side_direction: string;
        side_background_img: uploadList[];
        side_background_img_style: string;
        side_padding: paddingStyle;
        side_radius: radiusStyle;
        /** 入口分割线（竖线宽 / 横线高为粗细；用 margin 压缩可视长度） */
        entrance_divider_v_color: string;
        entrance_divider_v_width: number;
        entrance_divider_v_margin: marginStyle;
        entrance_divider_h_color: string;
        entrance_divider_h_height: number;
        entrance_divider_h_margin: marginStyle;
        /** 内容区背景、背景图、内边距、四角圆角 */
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_padding: paddingStyle;
        content_radius: radiusStyle;
        common_style: object;
    };
}

type ThemeColor = { color: string; color_percentage?: undefined };

/** 各风格默认底色和文字色。样式一用白底深色字，其余风格各自换浅色底 */
export const user_info_theme_palette = (theme: string) => {
    const dark = {
        user_name_color: 'rgba(51, 51, 51, 1)',
        number_code_color: 'rgba(120, 72, 16, 1)',
        stats_name_color: 'rgba(153, 153, 153, 1)',
        stats_number_color: 'rgba(51, 51, 51, 1)',
    };
    const map: Record<string, { direction: string; color_list: ThemeColor[] } & typeof dark & { number_code_color_list?: ThemeColor[] }> = {
        '0': {
            direction: '90deg',
            color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
            ...dark,
            number_code_color_list: [
                { color: 'rgba(255, 196, 84, 1)', color_percentage: undefined },
                { color: 'rgba(255, 228, 160, 1)', color_percentage: undefined },
            ],
        },
        '1': {
            direction: '180deg',
            color_list: [
                { color: 'rgba(255, 244, 236, 1)', color_percentage: undefined },
                { color: 'rgba(255, 226, 210, 1)', color_percentage: undefined },
            ],
            ...dark,
        },
        '2': {
            direction: '180deg',
            color_list: [
                { color: 'rgba(236, 244, 252, 1)', color_percentage: undefined },
                { color: 'rgba(214, 230, 246, 1)', color_percentage: undefined },
            ],
            ...dark,
        },
        '3': {
            direction: '180deg',
            color_list: [
                { color: 'rgba(245, 240, 252, 1)', color_percentage: undefined },
                { color: 'rgba(232, 222, 248, 1)', color_percentage: undefined },
            ],
            ...dark,
        },
        '4': {
            direction: '90deg',
            color_list: [{ color: 'rgba(245, 246, 248, 1)', color_percentage: undefined }],
            ...dark,
        },
        '5': {
            direction: '180deg',
            color_list: [
                { color: 'rgba(236, 246, 243, 1)', color_percentage: undefined },
                { color: 'rgba(220, 236, 230, 1)', color_percentage: undefined },
            ],
            ...dark,
        },
    };
    return map[theme] || map['0'];
};

export const user_info_id_padding = () => ({
    ...old_padding,
    padding: 4,
    padding_top: 4,
    padding_bottom: 4,
    padding_left: 8,
    padding_right: 8,
});

const empty_color_list = () => [{ color: '', color_percentage: undefined }];

const gold_id_chip = () => [
    { color: 'rgba(255, 196, 84, 1)', color_percentage: undefined },
    { color: 'rgba(255, 228, 160, 1)', color_percentage: undefined },
];

/** 各风格的会员码默认都用样式一的金色块 */
export const user_info_id_theme_default = (_theme?: string) => ({
    number_code_color: 'rgba(120, 72, 16, 1)',
    number_code_direction: '90deg',
    number_code_color_list: gold_id_chip(),
    number_code_weight: 'bold',
    number_code_size: 12,
    number_code_padding: user_info_id_padding(),
    number_code_radius: corner_radius(4),
});

const box_is_zero = (box: any, keys: string[]) => {
    if (!box || typeof box !== 'object') {
        return true;
    }
    return keys.every((key) => box[key] == null || box[key] === '' || Number(box[key]) === 0);
};

/**
 * 其它风格以前默认是无底无内边距。还停在那套时换成样式一的金色块。
 * 用户改过或清空过的不覆盖。只处理一次。
 */
export const unify_user_info_id_chip = (style: any) => {
    if (!style || typeof style !== 'object' || style.id_chip_unified === '1') {
        return;
    }
    const list = style.number_code_color_list;
    const empty_bg = Array.isArray(list) && list.length === 1 && (list[0]?.color === '' || list[0]?.color == null);
    const plain_text = style.number_code_color === 'rgba(51, 51, 51, 1)';
    const pad_zero = box_is_zero(style.number_code_padding, ['padding_top', 'padding_right', 'padding_bottom', 'padding_left']);
    const radius_zero = box_is_zero(style.number_code_radius, ['radius_top_left', 'radius_top_right', 'radius_bottom_right', 'radius_bottom_left']);
    if (empty_bg && plain_text && pad_zero && radius_zero) {
        const defaults = user_info_id_theme_default();
        style.number_code_color = defaults.number_code_color;
        style.number_code_direction = defaults.number_code_direction;
        style.number_code_color_list = defaults.number_code_color_list.map((item) => ({ ...item }));
        assign_style_box(style, 'number_code_padding', defaults.number_code_padding);
        assign_style_box(style, 'number_code_radius', defaults.number_code_radius);
        style.number_code_weight = defaults.number_code_weight;
        if (style.number_code_size == null || Number(style.number_code_size) <= 10) {
            style.number_code_size = defaults.number_code_size;
        }
    }
    style.id_chip_unified = '1';
};

const assign_style_box = (host: any, key: string, next: Record<string, number>) => {
    if (host[key] && typeof host[key] === 'object') {
        Object.assign(host[key], next);
        return;
    }
    host[key] = { ...next };
};

/** 没配过内边距和圆角时按当前风格补上，已有对象不覆盖，清空后的空字符串保留 */
export const ensure_user_info_id_box = (style: any, theme = '0') => {
    if (!style || typeof style !== 'object') {
        return;
    }
    const defaults = user_info_id_theme_default(theme);
    if (!style.number_code_padding || typeof style.number_code_padding !== 'object') {
        style.number_code_padding = { ...defaults.number_code_padding };
    }
    if (style.number_code_radius == null || style.number_code_radius === '' || typeof style.number_code_radius === 'number') {
        style.number_code_radius = { ...defaults.number_code_radius };
    }
    if (!Array.isArray(style.number_code_color_list)) {
        style.number_code_color_list = defaults.number_code_color_list.map((item) => ({ ...item }));
        style.number_code_direction = defaults.number_code_direction;
    }
};

export const ensure_user_info_content_box = (style: any) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    if (!Array.isArray(style.content_color_list)) {
        style.content_color_list = empty_color_list();
    }
    if (style.content_direction == null) {
        style.content_direction = '180deg';
    }
    if (!Array.isArray(style.content_background_img)) {
        style.content_background_img = [];
    }
    if (style.content_background_img_style == null) {
        style.content_background_img_style = '2';
    }
    if (!style.content_padding || typeof style.content_padding !== 'object') {
        style.content_padding = {
            padding: 16,
            padding_top: 16,
            padding_bottom: 16,
            padding_left: 16,
            padding_right: 16,
        };
    }
    fill_corner_radius(style, 'content_radius', 0);
};

/** 还是浅灰或原来的浅杏底时，换成金色渐变。透明和空颜色是用户清空，不再填回去 */
export const emphasize_user_info_id = (style: any) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    const chip = style.number_code_color_list;
    if (!Array.isArray(chip) || chip.length < 1) {
        return;
    }
    const a = chip[0]?.color;
    const b = chip[1]?.color;
    const pale =
        (a === 'rgba(245, 245, 245, 1)' && b === 'rgba(245, 245, 245, 1)') ||
        (a === 'rgba(254, 184, 143, 1)' && b === 'rgba(255, 227, 220, 1)');
    if (!pale) {
        return;
    }
    style.number_code_color_list = gold_id_chip();
    style.number_code_direction = '90deg';
    const color = style.number_code_color;
    if (color === 'rgba(51, 51, 51, 1)' || color === 'rgba(102, 102, 102, 1)' || color === 'rgba(255, 255, 255, 1)' || color === 'rgba(255, 255, 255, 0.85)') {
        style.number_code_color = 'rgba(120, 72, 16, 1)';
    }
};

/** 仍是旧的统一粉橙底时，换成当前风格的默认色 */
export const is_old_user_info_bg = (style: any) => {
    const list = style?.common_style?.color_list;
    if (!Array.isArray(list) || list.length !== 2) {
        return false;
    }
    return list[0]?.color === 'rgba(255, 214, 194, 1)' && list[1]?.color === 'rgba(255, 186, 176, 1)';
};

/** 样式一上一版浅蓝底，改回白底 */
export const is_style1_blue_bg = (style: any) => {
    const list = style?.common_style?.color_list;
    if (!Array.isArray(list) || list.length !== 2) {
        return false;
    }
    return list[0]?.color === 'rgba(236, 243, 250, 1)' && list[1]?.color === 'rgba(220, 232, 245, 1)';
};

/** 风格底色改放到内容设置。通用上还是这份默认色时清掉，内容是空的就补到内容上 */
export const place_theme_bg_on_content = (style: any, theme: string) => {
    if (!style || typeof style !== 'object' || style.content_bg_place_ready === '1') {
        return;
    }
    const palette = user_info_theme_palette(String(theme ?? '0'));
    const common_list = style.common_style?.color_list;
    if (same_color_list(common_list, palette.color_list)) {
        const content = style.content_color_list;
        const content_empty = !Array.isArray(content) || content.length === 0 || content.every((item: { color?: string }) => !item?.color);
        if (content_empty) {
            style.content_color_list = palette.color_list.map((item) => ({ ...item }));
            style.content_direction = palette.direction;
        }
        style.common_style.color_list = empty_color_list();
    }
    style.content_bg_place_ready = '1';
};

const block_padding = (top: number, right: number, bottom: number, left: number) => ({
    ...old_padding,
    padding: top,
    padding_top: top,
    padding_right: right,
    padding_bottom: bottom,
    padding_left: left,
});

const white_color_list = () => [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined as undefined }];

export type UserInfoBlock = 'stats' | 'entrance' | 'profile' | 'side';

/** 各块默认背景。样式一只给统计浅灰底；样式五/六的基础信息和右侧卡片默认白底 */
export const user_info_block_default = (theme: string, block: UserInfoBlock) => {
    const key = String(theme ?? '0');
    const empty = {
        color_list: empty_color_list(),
        direction: '90deg',
        padding: block_padding(0, 0, 0, 0),
        radius: corner_radius(0),
    };
    if (block === 'stats') {
        if (key === '0') {
            return {
                color_list: [{ color: 'rgba(247, 248, 250, 1)', color_percentage: undefined as undefined }],
                direction: '90deg',
                padding: block_padding(12, 8, 12, 8),
                radius: corner_radius(8),
            };
        }
        return empty;
    }
    if (block === 'profile') {
        if (key === '4') {
            return { color_list: white_color_list(), direction: '90deg', padding: block_padding(12, 12, 12, 12), radius: corner_radius(12) };
        }
        if (key === '5') {
            return { color_list: white_color_list(), direction: '90deg', padding: block_padding(0, 0, 0, 0), radius: corner_radius(12) };
        }
        return empty;
    }
    if (block === 'side') {
        return { color_list: white_color_list(), direction: '90deg', padding: block_padding(12, 12, 12, 12), radius: corner_radius(12) };
    }
    return { color_list: white_color_list(), direction: '180deg', padding: block_padding(12, 12, 12, 12), radius: corner_radius(12) };
};

const ensure_block_bg = (style: any, prefix: string, defaults: ReturnType<typeof user_info_block_default>) => {
    if (!Array.isArray(style[`${prefix}_color_list`]) || style[`${prefix}_color_list`].length === 0) {
        style[`${prefix}_color_list`] = defaults.color_list.map((item) => ({ ...item }));
    }
    if (style[`${prefix}_direction`] == null) {
        style[`${prefix}_direction`] = defaults.direction;
    }
    if (!Array.isArray(style[`${prefix}_background_img`])) {
        style[`${prefix}_background_img`] = [];
    }
    if (style[`${prefix}_background_img_style`] == null) {
        style[`${prefix}_background_img_style`] = '2';
    }
    if (!style[`${prefix}_padding`] || typeof style[`${prefix}_padding`] !== 'object') {
        style[`${prefix}_padding`] = { ...defaults.padding };
    }
    fill_corner_radius(style, `${prefix}_radius`, defaults.radius.radius);
};

const apply_block_bg = (style: any, prefix: string, defaults: ReturnType<typeof user_info_block_default>) => {
    style[`${prefix}_direction`] = defaults.direction;
    style[`${prefix}_color_list`] = defaults.color_list.map((item) => ({ ...item }));
    style[`${prefix}_background_img`] = [];
    style[`${prefix}_background_img_style`] = '2';
    assign_style_box(style, `${prefix}_padding`, defaults.padding);
    assign_style_box(style, `${prefix}_radius`, defaults.radius);
};

/** 缺结构时补上。已有颜色、空字符串和空图片保留 */
export const ensure_user_info_blocks = (style: any, theme = '0') => {
    if (!style || typeof style !== 'object') {
        return;
    }
    const key = String(theme ?? '0');
    ensure_block_bg(style, 'stats', user_info_block_default(key, 'stats'));
    ensure_block_bg(style, 'entrance', user_info_block_default(key, 'entrance'));
    ensure_block_bg(style, 'profile', user_info_block_default(key, 'profile'));
    ensure_block_bg(style, 'side', user_info_block_default(key, 'side'));
    if (style.side_title_color == null) {
        style.side_title_color = style.entrance_title_color ?? 'rgba(51, 51, 51, 1)';
    }
    if (style.side_title_size == null) {
        style.side_title_size = style.entrance_title_size ?? 14;
    }
    if (style.side_desc_color == null) {
        style.side_desc_color = style.entrance_desc_color ?? 'rgba(234, 126, 63, 1)';
    }
    if (style.side_desc_size == null) {
        style.side_desc_size = style.entrance_desc_size ?? 11;
    }
};

const same_color_list = (current: any, next: { color: string }[]) => {
    if (!Array.isArray(current) || current.length !== next.length) {
        return false;
    }
    return next.every((item, index) => current[index]?.color === item.color);
};

export const apply_user_info_theme_palette = (style: any, theme: string) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    const palette = user_info_theme_palette(String(theme ?? '0'));
    if (!style.common_style || typeof style.common_style !== 'object') {
        style.common_style = {};
    }
    style.content_direction = palette.direction;
    style.content_color_list = palette.color_list.map((item) => ({ ...item }));
    style.content_background_img = [];
    style.content_background_img_style = '2';
    style.content_bg_place_ready = '1';
    if (!same_color_list(style.common_style.color_list, empty_color_list())) {
        style.common_style.color_list = empty_color_list();
    }
    if (style.user_name_color !== palette.user_name_color) {
        style.user_name_color = palette.user_name_color;
    }
    const id_default = user_info_id_theme_default(String(theme ?? '0'));
    if (style.number_code_color !== id_default.number_code_color) {
        style.number_code_color = id_default.number_code_color;
    }
    if (style.number_code_direction !== id_default.number_code_direction) {
        style.number_code_direction = id_default.number_code_direction;
    }
    if (!same_color_list(style.number_code_color_list, id_default.number_code_color_list)) {
        style.number_code_color_list = id_default.number_code_color_list.map((item) => ({ ...item }));
    }
    assign_style_box(style, 'number_code_padding', id_default.number_code_padding);
    assign_style_box(style, 'number_code_radius', id_default.number_code_radius);
    if (style.number_code_weight !== id_default.number_code_weight) {
        style.number_code_weight = id_default.number_code_weight;
    }
    if (style.number_code_size == null || Number(style.number_code_size) <= 10) {
        style.number_code_size = id_default.number_code_size;
    }
    if (style.stats_name_color !== palette.stats_name_color) {
        style.stats_name_color = palette.stats_name_color;
    }
    if (style.stats_number_color !== palette.stats_number_color) {
        style.stats_number_color = palette.stats_number_color;
    }
    const theme_key = String(theme ?? '0');
    apply_block_bg(style, 'stats', user_info_block_default(theme_key, 'stats'));
    apply_block_bg(style, 'profile', user_info_block_default(theme_key, 'profile'));
    apply_block_bg(style, 'side', user_info_block_default(theme_key, 'side'));
};

/** 超级会员 · 会员中心 */
const VIP_USER_LINK = { name: '会员中心', page: '/pages/plugins/vip/user/user' };
/** 积分商城 · 积分首页 */
const POINTS_HOME_LINK = { name: '积分首页', page: '/pages/plugins/points/index/index' };

const entrance_link_page = (link: any) => (link && typeof link === 'object' && 'page' in link ? link.page : undefined);

/** 默认入口标题对应的页面。改过标题的不填 */
export const user_info_entrance_link = (title: string) => {
    if (title === '会员中心') {
        return { ...VIP_USER_LINK };
    }
    if (title === '积分商城') {
        return { ...POINTS_HOME_LINK };
    }
    return null;
};

/**
 * 默认「会员中心 / 积分商城」还没选过链接时补上对应页面。
 * page 为 '' 表示用户清空，保持为空。只补一次，之后再清空不会写回。
 */
export const ensure_user_info_entrance_links = (content: Record<string, any> | null | undefined) => {
    if (!content || content.entrance_link_ready === '1') {
        return;
    }
    const fill = (list: any) => {
        if (!Array.isArray(list)) {
            return;
        }
        list.forEach((item) => {
            if (!item || typeof item !== 'object' || entrance_link_page(item.link) != null) {
                return;
            }
            const link = user_info_entrance_link(String(item.title || ''));
            if (link) {
                item.link = link;
            }
        });
    };
    fill(content.entrance_list);
    fill(content.side_list);
    if (content.side_card && typeof content.side_card === 'object' && entrance_link_page(content.side_card.link) == null) {
        const link = user_info_entrance_link(String(content.side_card.title || ''));
        if (link) {
            content.side_card.link = link;
        }
    }
    content.entrance_link_ready = '1';
};

const defaultEntrance = (): UserInfoEntrance[] => [
    { id: '1', title: '会员中心', desc: '查看新权益', img: [], icon: 'gift', link: { ...VIP_USER_LINK } },
    { id: '2', title: '积分商城', desc: '限量兑神券', img: [], icon: 'shop', link: { ...POINTS_HOME_LINK } },
];

const defaultUserInfo: DefaultUserInfo = {
    content: {
        content_top: {
            ...commonTop,
        },
        theme: '0',
        config: ['order_count', 'goods_favor_count', 'goods_browse_count', 'integral_number', 'number_code'],
        icon_setting: [
            { id: '1', img: [], icon: 'setup', link: { name: '设置中心', page: '/pages/setup/setup' } },
            { id: '2', img: [], icon: 'smallbell', link: { name: '我的消息', page: '/pages/message/message' } },
        ],
        entrance_list: defaultEntrance(),
        entrance_layout: '2',
        entrance_icon_position: 'right',
        side_list: [{ id: 'side', title: '积分商城', desc: '积分可换好物', img: [], icon: 'shop', link: { ...POINTS_HOME_LINK } }],
    },
    style: {
        user_avatar_size: '60',
        user_name_color: 'rgba(51, 51, 51, 1)',
        user_name_weight: 'bold',
        user_name_size: 16,
        number_code_color_list: [
            { color: 'rgba(255, 196, 84, 1)', color_percentage: undefined },
            { color: 'rgba(255, 228, 160, 1)', color_percentage: undefined },
        ],
        number_code_color: 'rgba(120, 72, 16, 1)',
        number_code_direction: '90deg',
        number_code_weight: 'bold',
        number_code_size: 12,
        number_code_padding: {
            ...old_padding,
            padding: 4,
            padding_top: 4,
            padding_bottom: 4,
            padding_left: 8,
            padding_right: 8,
        },
        number_code_radius: corner_radius(4),
        img_size: '23',
        img_space: '25',
        stats_name_color: 'rgba(153, 153, 153, 1)',
        stats_name_weight: '400',
        stats_name_size: 12,
        stats_number_color: 'rgba(51, 51, 51, 1)',
        stats_number_weight: 'bold',
        stats_number_size: 16,
        stats_color_list: [{ color: 'rgba(247, 248, 250, 1)', color_percentage: undefined }],
        stats_direction: '90deg',
        stats_background_img: [],
        stats_background_img_style: '2',
        stats_padding: { ...old_padding, padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 8, padding_right: 8 },
        stats_radius: corner_radius(8),
        entrance_title_color: 'rgba(51, 51, 51, 1)',
        entrance_title_size: 14,
        entrance_desc_color: 'rgba(234, 126, 63, 1)',
        entrance_desc_size: 11,
        entrance_radius: corner_radius(12),
        entrance_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        entrance_direction: '180deg',
        entrance_background_img: [],
        entrance_background_img_style: '2',
        entrance_padding: { ...old_padding, padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 12, padding_right: 12 },
        profile_color_list: [{ color: '', color_percentage: undefined }],
        profile_direction: '90deg',
        profile_background_img: [],
        profile_background_img_style: '2',
        profile_padding: { ...old_padding },
        profile_radius: corner_radius(0),
        side_title_color: 'rgba(51, 51, 51, 1)',
        side_title_size: 14,
        side_desc_color: 'rgba(234, 126, 63, 1)',
        side_desc_size: 11,
        side_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        side_direction: '90deg',
        side_background_img: [],
        side_background_img_style: '2',
        side_padding: { ...old_padding, padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 12, padding_right: 12 },
        side_radius: corner_radius(12),
        entrance_divider_v_color: 'rgba(240, 240, 240, 1)',
        entrance_divider_v_width: 1,
        entrance_divider_v_margin: { ...old_margin, margin_top: 24, margin_bottom: 24, margin_left: 12, margin_right: 12 },
        entrance_divider_h_color: 'rgba(240, 240, 240, 1)',
        entrance_divider_h_height: 1,
        entrance_divider_h_margin: { ...old_margin, margin_top: 12, margin_bottom: 12 },
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_padding: {
            padding: 16,
            padding_top: 16,
            padding_bottom: 16,
            padding_left: 16,
            padding_right: 16,
        },
        content_radius: corner_radius(0),
        common_style: {
            ...defaultCommon,
            direction: '90deg',
            color_list: [{ color: '', color_percentage: undefined }],
        },
    },
};

export default defaultUserInfo;
