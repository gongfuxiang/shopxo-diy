import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { commonStore } from '@/store';
import commonTop from './common-top';
import App from '@/App.vue';
const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
import { get_math } from '@/utils';
import defaultCommon from './index';
import { old_padding, old_radius } from '@/utils/common';
import { isEmpty } from 'lodash';
const common_store = commonStore();
interface hot_word_list {
    id: string;
    value: string;
    color: string;
}
/** 返回 / 触发：默认完整盒子样式 */
export type headerIconBoxStyle = {
    bg: string;
    color: string;
    icon_size: string;
    radius: radiusStyle;
    padding: paddingStyle;
    border_is_show: string;
    border_color: string;
    border_style: string;
    border_size: paddingStyle;
};
/** 返回 / 触发：上滑颜色 + 背景 + 边线（需开启开关才覆盖；空值也会覆盖，便于去掉默认背景等） */
export type headerIconUpSlideStyle = {
    /** 上滑是否覆盖样式 */
    is_enable: string;
    bg: string;
    color: string;
    border_is_show: string;
    border_color: string;
    border_style: string;
    border_size: paddingStyle;
};
const default_border_size = (): paddingStyle => ({
    ...old_padding,
    padding: 1,
    padding_top: 1,
    padding_right: 1,
    padding_bottom: 1,
    padding_left: 1,
});
export const create_header_icon_box = (color = '#333'): headerIconBoxStyle => ({
    bg: '',
    color,
    icon_size: '23',
    radius: {
        ...old_radius,
        radius: 4,
        radius_top_left: 4,
        radius_top_right: 4,
        radius_bottom_left: 4,
        radius_bottom_right: 4,
    },
    padding: {
        ...old_padding,
        padding: 4,
        padding_top: 4,
        padding_right: 4,
        padding_bottom: 4,
        padding_left: 4,
    },
    border_is_show: '0',
    border_color: color,
    border_style: 'solid',
    border_size: default_border_size(),
});
export const create_header_icon_up_slide = (): headerIconUpSlideStyle => ({
    is_enable: '0',
    bg: '',
    color: '',
    border_is_show: '0',
    border_color: '#333',
    border_style: 'solid',
    border_size: default_border_size(),
});
/**
 * 上滑样式合并：开关关则全用默认；开则用上滑配置（含空背景，可去掉默认背景）
 */
export const resolve_header_icon_up_slide = (
    base: { bg?: string; color?: string; border_is_show?: string; border_color?: string; border_style?: string; border_size?: paddingStyle },
    up: Partial<headerIconUpSlideStyle> | null | undefined,
    use_up_scroll: boolean
) => {
    const b = base || {};
    const result = {
        bg: b.bg || '',
        color: b.color || '#333',
        border_is_show: b.border_is_show || '0',
        border_color: b.border_color == null ? '#333' : b.border_color,
        border_style: b.border_style || 'solid',
        border_size: b.border_size,
    };
    if (!use_up_scroll || !up || up.is_enable !== '1') {
        return result;
    }
    // 开启后整份覆盖：空背景=去掉背景；颜色空则沿用默认色避免看不见；边线色空=透明（勿回落成黑）
    result.bg = up.bg ?? '';
    result.color = up.color || result.color;
    result.border_is_show = up.border_is_show || '0';
    result.border_color = up.border_color == null ? result.border_color : up.border_color;
    result.border_style = up.border_style || result.border_style;
    result.border_size = up.border_size || result.border_size;
    return result;
};
/** 老数据：字段是字符串颜色时，迁到新对象的 color */
const pick_legacy_color = (...vals: any[]): string => {
    for (const v of vals) {
        if (typeof v === 'string') {
            return v;
        }
        if (v && typeof v === 'object' && typeof v.color === 'string') {
            return v.color;
        }
    }
    return '';
};
const ensure_box_fields = (box: Record<string, any>, fallback_color = '#333') => {
    const base = create_header_icon_box(fallback_color);
    if (box.bg == null) {
        box.bg = base.bg;
    }
    if (box.color == null || box.color === '') {
        box.color = fallback_color || base.color;
    }
    if (box.icon_size == null || box.icon_size === '') {
        box.icon_size = base.icon_size;
    } else {
        const n = Number(box.icon_size);
        if (!['28', '23', '18'].includes(String(box.icon_size)) && Number.isFinite(n)) {
            box.icon_size = n >= 26 ? '28' : n <= 20 ? '18' : '23';
        } else {
            box.icon_size = String(box.icon_size);
        }
    }
    if (!box.radius || typeof box.radius !== 'object') {
        box.radius = { ...base.radius };
    }
    if (!box.padding || typeof box.padding !== 'object') {
        box.padding = { ...base.padding };
    }
    if (box.border_is_show == null) {
        box.border_is_show = base.border_is_show;
    }
    // 未定义才补默认；null/'' 都视为已清除，不要写回黑色
    if (box.border_color === undefined) {
        box.border_color = base.border_color;
    } else if (box.border_color == null) {
        box.border_color = '';
    }
    if (!box.border_style) {
        box.border_style = base.border_style;
    }
    if (!box.border_size || typeof box.border_size !== 'object') {
        box.border_size = { ...base.border_size };
    }
};
const ensure_up_slide_fields = (up: Record<string, any>) => {
    const base = create_header_icon_up_slide();
    if (up.is_enable == null || up.is_enable === '') {
        up.is_enable = base.is_enable;
    }
    if (up.bg == null) {
        up.bg = base.bg;
    }
    if (up.color == null) {
        up.color = base.color;
    }
    if (up.border_is_show == null) {
        up.border_is_show = base.border_is_show;
    }
    // 未定义才补默认；null/'' 都视为已清除
    if (up.border_color === undefined) {
        up.border_color = base.border_color;
    } else if (up.border_color == null) {
        up.border_color = '';
    }
    if (!up.border_style) {
        up.border_style = base.border_style;
    }
    if (!up.border_size || typeof up.border_size !== 'object') {
        up.border_size = { ...base.border_size };
    }
};
/**
 * 兼容老数据：left_back_btn_color / up_slide_left_back_btn_color 或整段是字符串时，迁入新对象
 * default_merge 会带上默认 left_back_btn 对象，需用扁平老颜色覆盖一次（ready 标记防重复）
 */
export const normalize_header_icon_styles = (style: Record<string, any> | null | undefined) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    const need_back_migrate = style.left_back_btn_ready !== true && style.left_back_btn_ready !== '1';
    // 返回按钮默认
    if (typeof style.left_back_btn === 'string') {
        const c = style.left_back_btn || pick_legacy_color(style.left_back_btn_color) || '#333';
        style.left_back_btn = create_header_icon_box(c);
    } else if (!style.left_back_btn || typeof style.left_back_btn !== 'object') {
        const c = pick_legacy_color(style.left_back_btn_color) || '#333';
        style.left_back_btn = create_header_icon_box(c);
    } else {
        ensure_box_fields(style.left_back_btn, pick_legacy_color(style.left_back_btn.color, style.left_back_btn_color) || '#333');
        if (need_back_migrate) {
            const legacy = pick_legacy_color(style.left_back_btn_color);
            if (legacy) {
                style.left_back_btn.color = legacy;
            }
        }
    }
    style.left_back_btn_ready = '1';

    const need_up_back_migrate = style.up_slide_left_back_btn_ready !== true && style.up_slide_left_back_btn_ready !== '1';
    // 返回按钮上滑
    if (typeof style.up_slide_left_back_btn === 'string') {
        const c = style.up_slide_left_back_btn;
        style.up_slide_left_back_btn = create_header_icon_up_slide();
        style.up_slide_left_back_btn.color = c;
        if (c) {
            style.up_slide_left_back_btn.is_enable = '1';
        }
    } else if (!style.up_slide_left_back_btn || typeof style.up_slide_left_back_btn !== 'object') {
        style.up_slide_left_back_btn = create_header_icon_up_slide();
        const c = pick_legacy_color(style.up_slide_left_back_btn_color);
        if (c) {
            style.up_slide_left_back_btn.color = c;
            style.up_slide_left_back_btn.is_enable = '1';
        }
    } else {
        ensure_up_slide_fields(style.up_slide_left_back_btn);
        if (need_up_back_migrate) {
            const legacy = pick_legacy_color(style.up_slide_left_back_btn_color);
            if (legacy) {
                style.up_slide_left_back_btn.color = legacy;
                style.up_slide_left_back_btn.is_enable = '1';
            }
        }
    }
    style.up_slide_left_back_btn_ready = '1';

    // 触发图标上滑
    if (typeof style.up_slide_left_dropdown === 'string') {
        const c = style.up_slide_left_dropdown;
        style.up_slide_left_dropdown = create_header_icon_up_slide();
        style.up_slide_left_dropdown.color = c;
        if (c) {
            style.up_slide_left_dropdown.is_enable = '1';
        }
    } else if (!style.up_slide_left_dropdown || typeof style.up_slide_left_dropdown !== 'object') {
        style.up_slide_left_dropdown = create_header_icon_up_slide();
    } else {
        ensure_up_slide_fields(style.up_slide_left_dropdown);
    }
    // 同步老字段，避免其它地方仍读字符串时报错 / 丢色
    style.left_back_btn_color = style.left_back_btn.color || '#333';
    style.up_slide_left_back_btn_color = style.up_slide_left_back_btn.color || '';
};
interface DefaultFooterNav {
    content: {
        content_top: object;
        theme: string;
        logo: uploadList[];
        title: string;
        link: object;
        data_alone_row_value: string[];
        is_left_back_btn_show: string;
        indicator_location: string;
        bottom_navigation_show: string;
        positioning_name: string;
        positioning_name_float: string;
        icon_setting: { id: string; img: uploadList[]; link: object; icon: string }[];
        /** 左侧图标下拉：触发图标 */
        left_icon_dropdown_img: uploadList[];
        left_icon_dropdown_icon: string;
        /** 左侧图标下拉列表（图标 / 名称 / 链接） */
        left_icon_setting: { id: string; img: uploadList[]; link: object; icon: string; name: string }[];
        is_location_left_icon_show: string;
        location_left_img: uploadList[];
        location_left_icon: string;
        is_location_right_icon_show: string;
        location_right_img: uploadList[];
        location_right_icon: string;
        is_center: string;
        is_icon_show: string;
        icon_link: object;
        icon_img: uploadList[];
        icon_class: string;
        search_botton_img: uploadList[];
        search_botton_icon: string;
        is_tips_show: string;
        tips: string;
        is_right_icon_show: string,
        right_icon_link: object,
        right_icon_img: uploadList[],
        right_icon_class: string,
        is_search_show: string;
        search_type: string;
        search_tips: string;
        hot_word_list: hot_word_list[];
    };
    style: {
        header_background_type: string;
        header_background_color_list: color_list[];
        header_background_direction: string;
        header_background_img_style: string;
        header_background_img: uploadList[];
        header_background_title_color: string;
        header_background_title_typeface: string;
        header_background_title_size: number;
        function_buttons_type: string;
        data_alone_row_space: number;
        immersive_style: string;
        general_safe_distance_value: string;
        up_slide_logo: uploadList[];
        up_slide_display: string;
        up_slide_icon_color: string;
        up_slide_title_color: string,
        up_slide_location_color : string,
        /** @deprecated 兼容老数据，运行时由 left_back_btn / up_slide_left_back_btn 同步 */
        up_slide_left_back_btn_color: string,
        up_slide_background_color_list: color_list[];
        up_slide_background_direction: string;
        up_slide_background_img_style: string;
        up_slide_background_img: uploadList[];
        /** @deprecated 兼容老数据，运行时由 left_back_btn 同步 */
        left_back_btn_color: string;
        left_back_btn: headerIconBoxStyle;
        up_slide_left_back_btn: headerIconUpSlideStyle;
        up_slide_left_dropdown: headerIconUpSlideStyle;
        icon_color: string;
        right_icon_color: string,
        button_inner_color: string;
        search_botton_color_list: color_list[];
        search_botton_direction: string;
        search_botton_background_img_style: string;
        search_botton_background_img: uploadList[];
        search_button_radius: object;
        search_botton_padding: paddingStyle;
        search_botton_margin: marginStyle,
        search_botton_border_show: string,
        search_botton_border_color: string,
        search_botton_border_style: string,
        search_botton_border_size: paddingStyle;
        location_direction: string;
        location_color_list: color_list[],
        location_background_img_style: string,
        location_background_img: string[],
        location_color: string;
        location_left_icon_size: number;
        location_right_icon_size: number;
        location_border_show: string;
        location_border_color: string;
        location_border_style: string;
        location_border_size: paddingStyle;
        location_radius: radiusStyle;
        location_padding: paddingStyle;
        location_margin: marginStyle;
        img_size: string;
        img_space: string;
        img_color: string;
        /** 左侧下拉触发图标样式 */
        left_dropdown_bg: string;
        left_dropdown_color: string;
        left_dropdown_icon_size: string;
        left_dropdown_radius: radiusStyle;
        left_dropdown_padding: paddingStyle;
        left_dropdown_border_is_show: string;
        left_dropdown_border_color: string;
        left_dropdown_border_style: string;
        left_dropdown_border_size: paddingStyle;
        /** 左侧下拉面板 / 列表样式 */
        left_dropdown_panel_bg: string;
        left_dropdown_panel_width: number;
        left_dropdown_panel_padding: paddingStyle;
        left_dropdown_panel_radius: radiusStyle;
        left_dropdown_panel_border_is_show: string;
        left_dropdown_panel_border_color: string;
        left_dropdown_panel_border_style: string;
        left_dropdown_panel_border_size: paddingStyle;
        left_dropdown_list_color: string;
        left_dropdown_list_size: number;
        left_dropdown_list_icon_size: number;
        left_dropdown_list_space: number;
        left_dropdown_list_gap: number;
        tips_color: string;
        hot_words_color: string;
        search_border: string;
        search_bg_color: string;
        search_border_radius: object;
        search_padding_left: number,
        common_style: object;
    };
}
const defaultFooterNav: DefaultFooterNav = {
    content: {
        content_top: {
            ...commonTop,
        },
        // 页面设置的风格
        theme: '1',
        logo: [],
        // 默认文字
        title: !isEmpty(common_store.common.config.site_name) ? common_store.common.config.site_name : '新建页面',
        // 跳转地址
        link: {},
        // 换行内容
        data_alone_row_value: [],
        is_left_back_btn_show: '1',
        // 对齐方式
        indicator_location: 'center',
        // 右侧图标信息
        icon_setting: [{ id: get_math(), img: [], icon: 'smallbell', link: { name: '我的消息', page: '/pages/message/message' } }],
        // 左侧图标下拉：触发图标（手机端在返回按钮右侧，无返回时最左）
        left_icon_dropdown_img: [],
        left_icon_dropdown_icon: '',
        // 左侧图标下拉列表
        left_icon_setting: [],
        // 定位左侧图标内容
        is_location_left_icon_show: '1',
        location_left_img: [],
        location_left_icon: 'location',
        // 定位内容
        positioning_name: '未选择位置',
        positioning_name_float: '0',
        // 定位右侧图标内容
        is_location_right_icon_show: '1',
        location_right_img: [],
        location_right_icon: 'arrow-bottom',
        // 搜索框处理 内容是否居中显示
        is_center: '0',
        // 是否显示图标
        is_icon_show: '1',
        icon_link: {},
        icon_img: [],
        icon_class: 'search',
        // 搜索提示信息
        tips: '请输入搜索内容',
        // 是否显示右侧icon
        is_right_icon_show: '0',
        right_icon_link: {},
        right_icon_img: [],
        right_icon_class: '',
        // 搜索按钮右侧搜索内容
        is_search_show: '0',
        search_botton_img: [],
        search_botton_icon: '',
        is_tips_show: '1',
        search_type: 'text',
        search_tips: '搜索',
        // 热词数据信息
        hot_word_list: [],
        // 底部导航显示 0 不显示 1 显示
        bottom_navigation_show: '0',
    },
    style: {
        // 头部背景显示
        header_background_type: 'color_image',
        header_background_color_list: [{ color: '#fff', color_percentage: undefined }],
        header_background_direction: '180deg',
        header_background_img_style: '2',
        header_background_img: [],
        header_background_title_color: '#333',
        header_background_title_typeface: 'bold',
        header_background_title_size: 14,
        // 换行间距
        data_alone_row_space: 5,
        // 状态栏风格
        function_buttons_type: '0',
        // 沉浸样式
        immersive_style: '0',
        // 安全距离
        general_safe_distance_value: '0',
        // 上滑显示处理
        up_slide_logo: [],
        up_slide_display: '1',
        up_slide_icon_color: '',
        up_slide_title_color: '',
        up_slide_location_color : '',
        up_slide_left_back_btn_color: '',
        up_slide_background_color_list: [{ color: '#fff', color_percentage: undefined }],
        up_slide_background_direction: '180deg',
        up_slide_background_img_style: '2',
        up_slide_background_img: [],
        // 左侧返回按钮（完整样式；老字段 left_back_btn_color 仍同步）
        left_back_btn_color: '#333',
        left_back_btn: create_header_icon_box('#333'),
        left_back_btn_ready: '1',
        up_slide_left_back_btn: create_header_icon_up_slide(),
        up_slide_left_back_btn_ready: '1',
        up_slide_left_dropdown: create_header_icon_up_slide(),
        icon_color: '#ccc',
        right_icon_color: '#ccc',
        // 定位设置
        location_direction: '90deg',
        location_color_list: [{ color: '', color_percentage: undefined }],
        location_background_img_style: '0',
        location_background_img: [],
        location_color: '#333',
        location_left_icon_size: 12,
        location_right_icon_size: 12,
        location_border_show: '0',
        location_border_color: '#FF3F3F',
        location_border_style: 'solid',
        location_border_size: {
            padding: 0,
            padding_top: 0,
            padding_right: 0,
            padding_bottom: 0,
            padding_left: 0,
        },
        location_radius: {
            radius: 0,
            radius_top_left: 0,
            radius_top_right: 0,
            radius_bottom_left: 0,
            radius_bottom_right: 0,
        },
        location_padding: {
            padding: 0,
            padding_top: 0,
            padding_right: 0,
            padding_bottom: 0,
            padding_left: 0,
        },
        location_margin: {
            margin: 0,
            margin_top: 0,
            margin_right: 10,
            margin_bottom: 0,
            margin_left: 0,
        },
        // 右侧图标大小和间距
        img_size: '23',
        img_space: '15',
        img_color: '#666',
        // 左侧下拉触发图标
        left_dropdown_bg: '',
        left_dropdown_color: '#333',
        left_dropdown_icon_size: '23',
        left_dropdown_radius: {
            radius: 4,
            radius_top_left: 4,
            radius_top_right: 4,
            radius_bottom_left: 4,
            radius_bottom_right: 4,
        },
        left_dropdown_padding: {
            padding: 4,
            padding_top: 4,
            padding_right: 4,
            padding_bottom: 4,
            padding_left: 4,
        },
        left_dropdown_border_is_show: '0',
        left_dropdown_border_color: '#333',
        left_dropdown_border_style: 'solid',
        left_dropdown_border_size: {
            padding: 1,
            padding_top: 1,
            padding_right: 1,
            padding_bottom: 1,
            padding_left: 1,
        },
        // 左侧下拉面板
        left_dropdown_panel_bg: '#ffffff',
        left_dropdown_panel_width: 120,
        left_dropdown_panel_padding: {
            padding: 8,
            padding_top: 8,
            padding_right: 12,
            padding_bottom: 8,
            padding_left: 12,
        },
        left_dropdown_panel_radius: {
            radius: 8,
            radius_top_left: 8,
            radius_top_right: 8,
            radius_bottom_left: 8,
            radius_bottom_right: 8,
        },
        left_dropdown_panel_border_is_show: '0',
        left_dropdown_panel_border_color: 'rgba(0, 0, 0, 0.08)',
        left_dropdown_panel_border_style: 'solid',
        left_dropdown_panel_border_size: {
            padding: 1,
            padding_top: 1,
            padding_right: 1,
            padding_bottom: 1,
            padding_left: 1,
        },
        left_dropdown_list_color: '#333',
        left_dropdown_list_size: 13,
        left_dropdown_list_icon_size: 16,
        left_dropdown_list_space: 12,
        left_dropdown_list_gap: 8,
        // 搜索提示文字颜色
        tips_color: '#ccc',
        // 搜索热词文字颜色
        hot_words_color: '#999',
        // 搜索边框颜色
        search_border: '#E4E4E4',
        // 搜索背景颜色
        search_bg_color: '#fff',
        search_border_radius: {
            radius: 16,
            radius_top_left: 16,
            radius_top_right: 16,
            radius_bottom_left: 16,
            radius_bottom_right: 16,
        },
        search_botton_padding: {
            padding: 0,
            padding_top: 3,
            padding_left: 12,
            padding_right: 12,
            padding_bottom: 3,
        },
        search_botton_margin: {
            margin: 0,
            margin_top: 2,
            margin_right: 2,
            margin_bottom: 2,
            margin_left: 0,
        },
        search_botton_border_size: {
            padding: 0,
            padding_top: 0,
            padding_right: 0,
            padding_bottom: 0,
            padding_left: 0,
        },
        search_botton_border_show: '0',
        search_botton_border_color: '#FF3F3F',
        search_botton_border_style: 'solid',
        // 搜索按钮显示样式
        button_inner_color: '#fff',
        search_botton_color_list: [
            { color: '#FF973D', color_percentage: undefined },
            { color: '#FF3131', color_percentage: undefined },
        ],
        search_botton_direction: '90deg',
        search_botton_background_img_style: '2',
        search_botton_background_img: [],
        search_button_radius: {
            radius: 16,
            radius_top_left: 16,
            radius_top_right: 16,
            radius_bottom_left: 16,
            radius_bottom_right: 16,
        },
        search_padding_left: 15,
        common_style: {
            ...defaultCommon,
            color_list: [{ color: '#f5f5f5', color_percentage: undefined }],
        },
    },
};

export default defaultFooterNav;
