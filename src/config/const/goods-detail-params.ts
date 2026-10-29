import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品参数
 * 0 样式一：通栏信息行（参数摘要 + 箭头）
 * 1 样式二：参数列表，左侧名称、右侧参数值
 * 旧样式三（标签胶囊）并入样式二
 * 参数文案由后台下发，DIY 仅选风格与样式
 */

export const goods_service_fields = [{ name: '参数', value: 'params' }] as const;

export const goods_service_field_show = goods_service_fields.map((i) => i.value);

export const goods_service_aligns = [
    { name: '居左', value: 'left' },
    { name: '居中', value: 'center' },
    { name: '居右', value: 'right' },
] as const;

export const normalize_goods_service_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    const theme = String(content.theme ?? '0');
    content.theme = theme === '1' || theme === '2' ? '1' : '0';
    if (content.title_text == null) {
        content.title_text = '商品参数';
    }
    if (content.title_show == null || content.title_show === '') {
        content.title_show = '1';
    }
    content.title_show = String(content.title_show) === '0' ? '0' : '1';
    if (!['left', 'center', 'right'].includes(String(content.header_align ?? ''))) {
        content.header_align = 'left';
    }
    if (content.title_bar_show == null || content.title_bar_show === '') {
        content.title_bar_show = '1';
    }
    content.title_bar_show = String(content.title_bar_show) === '0' ? '0' : '1';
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
    const next_fields = [...goods_service_field_show];
    const current_fields = Array.isArray(content.field_show) ? content.field_show.map(String) : [];
    if (current_fields.length !== next_fields.length || current_fields.some((key, index) => key !== next_fields[index])) {
        content.field_show = next_fields;
    }
    if (content.limit_show == null || content.limit_show === '') {
        content.limit_show = '1';
    }
    content.limit_show = String(content.limit_show) === '0' ? '0' : '1';
    const limit_count = Number(content.limit_count);
    if (!Number.isFinite(limit_count) || limit_count < 1) {
        content.limit_count = 3;
    }
    if (content.more_text == null) {
        content.more_text = '查看全部';
    }
    if (content.more_icon == null) {
        content.more_icon = 'arrow-right';
    }
    if (!Array.isArray(content.more_img)) {
        content.more_img = [];
    }
};

export type GoodsServiceComData = {
    content: {
        content_top: object;
        /** 0 样式一通栏 1 样式二列表 */
        theme: string;
        field_show: string[];
        title_text: string;
        title_show: string;
        header_align: string;
        title_bar_show: string;
        title_bar_type: string;
        title_bar_img: uploadList[];
        title_bar_icon: string;
        /** 样式二：1 限制展示数量 0 全部展示 */
        limit_show: string;
        /** 样式二限制时的展示条数 */
        limit_count: number;
        /** 样式二限制时的查看全部文案 */
        more_text: string;
        /** 查看全部箭头图标 */
        more_icon: string;
        more_img: uploadList[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        /** 行间距 */
        row_gap: number;
        divider_color: string;
        /** 左侧名称 */
        label_color: string;
        label_size: number;
        label_width: number;
        label_bg: string;
        label_radius: number;
        /** 右侧参数值 */
        value_color: string;
        value_size: number;
        /** 样式二查看全部 */
        more_color: string;
        more_size: number;
        /** 样式二查看全部右箭头 */
        more_arrow_color: string;
        more_arrow_size: number;
        /** 样式一行尾箭头 */
        arrow_color: string;
        arrow_size: number;
        header_padding: paddingStyle;
        header_gap: number;
        title_color: string;
        title_size: number;
        title_weight: string;
        title_bar_color: string;
        title_bar_color_end: string;
        title_bar_size: number;
        title_bar_icon_color: string;
        common_style: object;
    };
};

const defaultGoodsDetailParams: GoodsServiceComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...goods_service_field_show],
        title_text: '商品参数',
        title_show: '1',
        header_align: 'left',
        title_bar_show: '1',
        title_bar_type: 'line',
        title_bar_img: [],
        title_bar_icon: '',
        limit_show: '1',
        limit_count: 3,
        more_text: '查看全部',
        more_icon: 'arrow-right',
        more_img: [],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(16),
        content_padding: {
            ...old_padding,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
        },
        row_gap: 14,
        divider_color: 'rgba(240, 240, 240, 1)',
        label_color: 'rgba(153, 153, 153, 1)',
        label_size: 13,
        label_width: 36,
        label_bg: 'rgba(245, 245, 245, 1)',
        label_radius: 4,
        value_color: 'rgba(51, 51, 51, 1)',
        value_size: 13,
        arrow_color: 'rgba(204, 204, 204, 1)',
        arrow_size: 12,
        more_color: 'rgba(153, 153, 153, 1)',
        more_size: 13,
        more_arrow_color: 'rgba(153, 153, 153, 1)',
        more_arrow_size: 12,
        // 标题与内容区间距走 header_gap；内容区内边距默认四边 10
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

export default defaultGoodsDetailParams;
