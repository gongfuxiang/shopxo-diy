import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品介绍
 * 运行时对齐经典商品详情：顶部相册（common_is_goods_detail_content_show_photo）、
 * 手机独立详情 / Web 详情（common_app_is_use_mobile_detail）；正文由商品数据下发
 * DIY 可配：标题文案/显隐、对齐、左侧长条或图片图标、头部背景、通用样式
 * 默认值须写入数据并视为已选中，禁止「数据空、展示层兜底」
 */

/** 图片/图标模式的默认选中图标 */
export const goods_intro_default_icon = 'menu-recommend';

export const goods_intro_aligns = [
    { name: '居左', value: 'left' },
    { name: '居中', value: 'center' },
    { name: '居右', value: 'right' },
] as const;

export const normalize_goods_intro_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    // 仅补缺省字段，不覆盖用户已清空的值
    if (content.title_text == null) {
        content.title_text = '商品详情';
    }
    if (content.title_show == null || content.title_show === '') {
        if (Array.isArray(content.field_show) && !content.field_show.includes('title')) {
            content.title_show = '0';
        } else {
            content.title_show = '1';
        }
    } else {
        const next_title_show = String(content.title_show) === '0' ? '0' : '1';
        if (content.title_show !== next_title_show) {
            content.title_show = next_title_show;
        }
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
        content.title_bar_icon = goods_intro_default_icon;
    }
    if (content.title_bar_icon_ready !== '1') {
        content.title_bar_icon_ready = '1';
    }
    // 默认图标仅在内容面板切换「图片/图标」时写入，避免预览 normalize 把用户清空的图标又填回
};

export type GoodsIntroComData = {
    content: {
        content_top: object;
        title_text: string;
        /** 是否显示标题 1显示 0隐藏（可只留左侧装饰） */
        title_show: string;
        /** left|center|right */
        header_align: string;
        title_bar_show: string;
        title_bar_type: string;
        title_bar_img: uploadList[];
        title_bar_icon: string;
    };
    style: {
        header_bg: string;
        header_padding: paddingStyle;
        header_gap: number;
        title_color: string;
        title_size: number;
        title_weight: string;
        title_bar_color: string;
        title_bar_color_end: string;
        title_bar_size: number;
        title_bar_icon_color: string;
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        content_padding: paddingStyle;
        common_style: object;
    };
};

const defaultGoodsDetailDetail: GoodsIntroComData = {
    content: {
        content_top: { ...commonTop },
        title_text: '商品详情',
        title_show: '1',
        header_align: 'left',
        title_bar_show: '1',
        title_bar_type: 'line',
        title_bar_img: [],
        title_bar_icon: '',
    },
    style: {
        header_bg: '',
        // 标题与内容区间距走 header_gap；头部内边距默认 0；内容区内边距默认四边 10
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
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: corner_radius(10),
        content_padding: {
            ...old_padding,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
        },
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

export default defaultGoodsDetailDetail;
