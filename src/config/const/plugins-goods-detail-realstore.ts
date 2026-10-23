import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding, old_radius } from '@/utils/common';

/**
 * 商品详情 · 多门店店铺
 * 头部风格对齐问答 / 商品评价：
 *   0 更多（灰色，无底）
 *   1 查看全部
 *   2 胶囊更多
 * 门店数据由后台下发。
 */

export const goods_realstore_fields = [
    { name: '标题', value: 'title' },
    { name: '查看更多', value: 'more' },
    { name: '门店Logo', value: 'logo' },
    { name: '门店名称', value: 'name' },
    { name: '营业状态', value: 'state' },
    { name: '营业时间', value: 'hours' },
    { name: '地址', value: 'address' },
    { name: '电话', value: 'phone' },
    { name: '导航', value: 'nav' },
] as const;

export const goods_realstore_field_show = goods_realstore_fields.map((i) => i.value);

export const goods_realstore_header_themes = [
    { name: '更多', value: '0' },
    { name: '查看全部', value: '1' },
    { name: '胶囊更多', value: '2' },
] as const;

const radius_n = (n: number) => ({
    ...old_radius,
    radius: n,
    radius_top_left: n,
    radius_top_right: n,
    radius_bottom_right: n,
    radius_bottom_left: n,
});

const pad_sides = (top: number, right: number, bottom: number, left: number) => ({
    ...old_padding,
    padding: top,
    padding_top: top,
    padding_right: right,
    padding_bottom: bottom,
    padding_left: left,
});

/** 更多 / 胶囊更多共用右侧块。胶囊默认粉底红字 */
export const realstore_right_box_defaults = (capsule: boolean) => ({
    more_pill_bg: capsule ? 'rgba(255, 240, 240, 1)' : '',
    more_radius: radius_n(capsule ? 20 : 0),
    more_padding: pad_sides(0, capsule ? 10 : 0, 0, capsule ? 10 : 0),
});

export const normalize_goods_realstore_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    if (!['0', '1', '2'].includes(String(content.header_theme ?? ''))) {
        content.header_theme = '0';
    } else {
        content.header_theme = String(content.header_theme);
    }
    if (!['left', 'center', 'right'].includes(String(content.header_align ?? ''))) {
        content.header_align = 'left';
    }
    if (content.title_bar_show == null || content.title_bar_show === '') {
        content.title_bar_show = '1';
    }
    if (!['line', 'img-icon'].includes(String(content.title_bar_type ?? ''))) {
        content.title_bar_type = 'line';
    }
    if (!Array.isArray(content.title_bar_img)) {
        content.title_bar_img = [];
    }
    if (content.title_bar_icon == null) {
        content.title_bar_icon = '';
    }
    if (content.title_bar_icon === 'setup' && content.title_bar_icon_ready !== '1') {
        content.title_bar_icon = 'menu-recommend';
    }
    if (content.title_bar_icon_ready !== '1') {
        content.title_bar_icon_ready = '1';
    }
    if (content.title_text == null) {
        content.title_text = '相关门店';
    }
    if (content.right_text == null) {
        content.right_text = String(content.header_theme) === '1' ? '查看全部' : '更多';
    }
};

/** 切换头部风格时套用该风格的默认样式 */
export const apply_best_realstore_header_style = (s: Record<string, any>, header_theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const t = String(header_theme ?? '0');
    s.header_gap = 10;
    s.header_bg = '';
    s.header_color_list = [{ color: '', color_percentage: undefined }];
    s.header_direction = '90deg';
    s.header_background_img = [];
    s.header_background_img_style = '2';
    s.header_radius = { ...old_radius };
    s.header_padding = {
        ...old_padding,
        padding: 0,
        padding_top: 0,
        padding_bottom: 0,
        padding_left: 0,
        padding_right: 0,
    };
    s.title_color = 'rgba(51, 51, 51, 1)';
    s.title_size = 15;
    s.title_weight = 'bold';
    s.title_bar_color = 'rgba(255, 105, 120, 1)';
    s.title_bar_color_end = 'rgba(255, 176, 192, 1)';
    s.title_bar_size = 14;
    s.title_bar_icon_color = 'rgba(255, 105, 120, 1)';
    s.more_size = 12;
    s.arrow_size = 12;
    if (t === '1') {
        s.more_color = 'rgba(153, 153, 153, 1)';
        s.arrow_color = 'rgba(153, 153, 153, 1)';
    } else if (t === '2') {
        s.more_color = 'rgba(255, 77, 79, 1)';
        s.arrow_color = 'rgba(255, 77, 79, 1)';
        Object.assign(s, realstore_right_box_defaults(true));
    } else {
        s.more_color = 'rgba(153, 153, 153, 1)';
        s.arrow_color = 'rgba(153, 153, 153, 1)';
        Object.assign(s, realstore_right_box_defaults(false));
    }
};

export type GoodsRealstoreComData = {
    content: {
        content_top: object;
        header_theme: string;
        title_text: string;
        right_text: string;
        header_align: string;
        title_bar_show: string;
        title_bar_type: string;
        title_bar_img: uploadList[];
        title_bar_icon: string;
        field_show: string[];
    };
    style: {
        header_bg: string;
        header_color_list: color_list[];
        header_direction: string;
        header_background_img: uploadList[];
        header_background_img_style: string;
        header_radius: radiusStyle;
        header_padding: paddingStyle;
        header_gap: number;
        title_color: string;
        title_size: number;
        title_weight: string;
        title_bar_color: string;
        title_bar_color_end: string;
        title_bar_size: number;
        title_bar_icon_color: string;
        more_color: string;
        more_size: number;
        more_pill_bg: string;
        more_radius: radiusStyle;
        more_padding: paddingStyle;
        arrow_color: string;
        arrow_size: number;
        card_color_list: color_list[];
        card_direction: string;
        card_background_img: uploadList[];
        card_background_img_style: string;
        card_radius: radiusStyle;
        card_padding: paddingStyle;
        card_gap: number;
        logo_size: number;
        logo_radius: number;
        name_color: string;
        name_typeface: string;
        name_size: number;
        state_color: string;
        hours_color: string;
        info_size: number;
        address_color: string;
        icon_color: string;
        action_color: string;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailRealstore: GoodsRealstoreComData = {
    content: {
        content_top: { ...commonTop },
        header_theme: '0',
        title_text: '相关门店',
        right_text: '更多',
        header_align: 'left',
        title_bar_show: '1',
        title_bar_type: 'line',
        title_bar_img: [],
        title_bar_icon: '',
        field_show: [...goods_realstore_field_show],
    },
    style: {
        header_bg: '',
        header_color_list: [{ color: '', color_percentage: undefined }],
        header_direction: '90deg',
        header_background_img: [],
        header_background_img_style: '2',
        header_radius: { ...old_radius },
        header_padding: { ...old_padding },
        header_gap: 10,
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 15,
        title_weight: 'bold',
        title_bar_color: 'rgba(255, 105, 120, 1)',
        title_bar_color_end: 'rgba(255, 176, 192, 1)',
        title_bar_size: 14,
        title_bar_icon_color: 'rgba(255, 105, 120, 1)',
        more_color: 'rgba(153, 153, 153, 1)',
        more_size: 12,
        ...realstore_right_box_defaults(false),
        arrow_color: 'rgba(153, 153, 153, 1)',
        arrow_size: 12,
        card_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        card_direction: '90deg',
        card_background_img: [],
        card_background_img_style: '2',
        card_radius: corner_radius(10),
        card_padding: {
            ...old_padding,
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 12,
            padding_right: 12,
        },
        card_gap: 10,
        logo_size: 40,
        logo_radius: 20,
        name_color: 'rgba(51, 51, 51, 1)',
        name_typeface: 'bold',
        name_size: 14,
        state_color: 'rgba(82, 196, 26, 1)',
        hours_color: 'rgba(153, 153, 153, 1)',
        info_size: 12,
        address_color: 'rgba(153, 153, 153, 1)',
        icon_color: 'rgba(192, 196, 204, 1)',
        action_color: 'rgba(232, 93, 76, 1)',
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

export default defaultPluginsGoodsDetailRealstore;
