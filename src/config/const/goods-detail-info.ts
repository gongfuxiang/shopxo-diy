import defaultCommon from './index';
import commonTop from './common-top';
import { corner_radius, old_margin, old_padding, old_radius } from '@/utils/common';

/** 商品信息卡片默认只圆上面两角，下面贴着页面 */
export const goods_info_card_radius = (n: number) => {
    const top = Number.isFinite(n) ? n : 16;
    return {
        ...old_radius,
        radius: top,
        radius_top_left: top,
        radius_top_right: top,
        radius_bottom_left: 0,
        radius_bottom_right: 0,
    };
};

export const fill_goods_info_card_radius = (style: Record<string, any> | null | undefined) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    if (style.content_radius && typeof style.content_radius === 'object') {
        return;
    }
    const n = Number(style.content_radius);
    style.content_radius = goods_info_card_radius(Number.isFinite(n) ? n : 16);
};

/** 通用内边距不设默认。旧数据四边都是 10 时清成 0，只处理一次 */
export const clear_goods_info_outer_padding_default = (style: Record<string, any> | null | undefined) => {
    const common = style?.common_style;
    if (!common || typeof common !== 'object' || common.outer_padding_ready === true) {
        return;
    }
    const sides = ['padding_top', 'padding_bottom', 'padding_left', 'padding_right'] as const;
    const is_old_ten = sides.every((key) => Number(common[key]) === 10) && (common.padding == null || Number(common.padding) === 10);
    if (is_old_ten) {
        common.padding = 0;
        sides.forEach((key) => {
            common[key] = 0;
        });
    }
    common.outer_padding_ready = true;
};

/**
 * 商品详情 · 商品信息
 * 0 样式一：顶部缩略图规格 + 售价卡
 * 1 样式二：顶部横条规格 + 售价卡
 * 2 样式三：售价卡 + 底部图文规格
 * 3 样式四：浮层胶囊规格 + 售价卡
 * 4 样式五：标题与标签 + 售价/分享收藏 + 规格
 * 商品数据由后台下发，DIY 仅选风格与样式；主图始终展示
 */

/** 零售风格（0–3）可显隐字段 */
export const goods_info_retail_fields = [
    { name: '售价', value: 'price' },
    { name: '售价标签', value: 'price_label' },
    { name: '原价', value: 'market_price' },
    { name: '标题', value: 'title' },
    { name: '简述', value: 'brief' },
    { name: '浏览量', value: 'views' },
    { name: '库存', value: 'stock' },
    { name: '销量', value: 'sales' },
    { name: '标签', value: 'tags' },
    { name: '规格', value: 'sku' },
] as const;

/** 样式五与零售相同，另加分享、收藏 */
export const goods_info_wholesale_fields = [
    ...goods_info_retail_fields,
    { name: '分享', value: 'share' },
    { name: '收藏', value: 'collect' },
] as const;

export const goods_info_retail_field_show = goods_info_retail_fields.map((i) => i.value);
export const goods_info_wholesale_field_show = goods_info_wholesale_fields.map((i) => i.value);

/** 主图指示器：line 整行分段，dot 点线，number 数字 */
export const goods_info_indicator_types = [
    { name: '线段', value: 'line' },
    { name: '点线', value: 'dot' },
    { name: '数字', value: 'number' },
    { name: '视频图集', value: 'media' },
] as const;

/** 滚动方向，对应小程序 swiper 的 vertical：horizontal 左右，vertical 上下 */
export const goods_info_scroll_directions = [
    { name: '横向', value: 'horizontal' },
    { name: '纵向', value: 'vertical' },
] as const;

/** 指示器方向：横向沿上下边，纵向沿左右边 */
export const goods_info_indicator_directions = [
    { name: '横向', value: 'horizontal' },
    { name: '纵向', value: 'vertical' },
] as const;

/** 指示器位置。线段横向只使用上中、下中 */
export const goods_info_indicator_positions = [
    { name: '左上', value: 'left-top' },
    { name: '上中', value: 'center-top' },
    { name: '右上', value: 'right-top' },
    { name: '左中', value: 'left-center' },
    { name: '右中', value: 'right-center' },
    { name: '左下', value: 'left-bottom' },
    { name: '下中', value: 'center-bottom' },
    { name: '右下', value: 'right-bottom' },
] as const;

export type GoodsInfoComData = {
    content: {
        content_top: object;
        theme: string;
        /** 除主图外各区块是否展示 */
        field_show: string[];
        /** 是否显示主图指示器 */
        indicator_show: boolean;
        /** horizontal 左右 / vertical 上下，对应小程序 swiper vertical */
        scroll_direction: string;
        /** 自动轮播 1/0；播放视频时会暂停 */
        is_roll: string;
        /** 自动轮播间隔（秒） */
        interval_time: number;
        /** 滚动切换时长（毫秒） */
        scroll_duration: number;
        /** line 线段 / dot 点线 / number 数字 / media 视频图集 */
        indicator_type: string;
        /** 视频图集：视频一侧的文字 */
        indicator_video_text: string;
        /** 视频图集：图集一侧的文字，后面自动带相册张数 */
        indicator_album_text: string;
        /** horizontal 横向 / vertical 纵向 */
        indicator_direction: string;
        /** left/center/right + top/center/bottom */
        indicator_position: string;
        /** before 标题前面 / row 独立行 */
        tag_position: string;
        /** 分割线是否显示，管辅助信息上面那根 */
        divider_show: boolean;
        /** 样式三、样式五规格上面那根分割线 */
        sku_divider_show: boolean;
        /** 样式五分享、收藏 */
        share_text: string;
        share_icon: string;
        share_img: uploadList[];
        collect_text: string;
        collect_icon: string;
        collect_img: uploadList[];
        /** 视频封面图，空则用商品视频封面，再没有用主图 */
        video_poster_img: uploadList[];
        /** 视频播放控件：播放 */
        video_play_icon: string;
        video_play_img: uploadList[];
        /** 视频播放控件：暂停 */
        video_pause_icon: string;
        video_pause_img: uploadList[];
        /** 视频播放控件：有声 */
        video_sound_icon: string;
        video_sound_img: uploadList[];
        /** 视频播放控件：静音 */
        video_mute_icon: string;
        video_mute_img: uploadList[];
    };
    style: {
        /** square 正方形 / screen 屏幕高度比例 / custom 自定义高度 */
        hero_height_mode: string;
        /** 相册手动高度（px） */
        hero_height: number;
        /** 相册屏幕高度比例（%） */
        hero_height_ratio: number;
        /** 相册四角圆角，与卡片圆角分开 */
        hero_radius: radiusStyle;
        /** 相册占位底色 */
        hero_color_list: color_list[];
        hero_direction: string;
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle; // 卡片圆角，默认上圆角 16、下直角
        /** 卡片外边距 */
        content_margin: marginStyle;
        content_padding: paddingStyle;
        /** 主色，价格数字颜色 */
        accent_color: string;
        /** 指示器选中色（线段、点线），空则跟随主色/折扣色 */
        indicator_active_color: string;
        /** 指示器未选中色（线段、点线） */
        indicator_color: string;
        /** 指示器在卡片/规格之上的底部间距（px） */
        indicator_bottom: number;
        /** 数字颜色 */
        indicator_num_color: string;
        /** 数字背景色 */
        indicator_num_bg: string;
        /** 数字背景圆角（px） */
        indicator_num_radius: number;
        /** 数字字号（px） */
        indicator_num_size: number;
        /** 数字四角内边距 */
        indicator_num_padding: paddingStyle;
        /** 视频图集底 */
        indicator_media_bg: string;
        /** 视频图集未选中字色 */
        indicator_media_color: string;
        /** 视频图集字号（px） */
        indicator_media_size: number;
        /** 视频图集外层四角圆角 */
        indicator_media_radius: radiusStyle;
        /** 视频图集外层内边距 */
        indicator_media_padding: paddingStyle;
        /** 视频图集外层边线，默认关闭 */
        indicator_media_border_is_show: string;
        indicator_media_border_color: string;
        indicator_media_border_style: string;
        indicator_media_border_size: paddingStyle;
        /** 视频图集选中底 */
        indicator_media_active_bg: string;
        /** 视频图集选中字色 */
        indicator_media_active_color: string;
        /** 视频图集选中字号（px） */
        indicator_media_active_size: number;
        /** 视频图集选中项四角圆角 */
        indicator_media_active_radius: radiusStyle;
        /** 视频图集选中项内边距 */
        indicator_media_active_padding: paddingStyle;
        /** 视频图集选中边线，默认关闭 */
        indicator_media_active_border_is_show: string;
        indicator_media_active_border_color: string;
        indicator_media_active_border_style: string;
        indicator_media_active_border_size: paddingStyle;
        /** 视频播放控件背景 */
        video_ctrl_bg: string;
        /** 视频播放控件图标颜色 */
        video_ctrl_color: string;
        /** 视频播放控件圆角 */
        video_ctrl_radius: radiusStyle;
        /** 视频播放控件内边距 */
        video_ctrl_padding: paddingStyle;
        /** 视频播放控件图标大小（px） */
        video_ctrl_size: number;
        /** 视频播放控件间距（px） */
        video_ctrl_gap: number;
        price_label_color: string;
        price_label_size: number;
        /** 售价标签四角内边距（价格前的文字） */
        price_label_padding: paddingStyle;
        price_color: string;
        price_size: number;
        /** 价格符号 ¥ */
        price_symbol_color: string;
        price_symbol_size: number;
        market_price_color: string;
        market_price_size: number;
        /** 原价与售价之间的间距（px） */
        market_price_gap: number;
        /** SVIP 角标 */
        svip_tag_bg: string;
        svip_tag_color: string;
        svip_price_bg: string;
        svip_price_color: string;
        svip_size: number;
        /** SVIP 左侧图标（图片优先，否则用 icon 字体，都无则显示文字 SVIP） */
        svip_icon_img: uploadList[];
        svip_icon: string;
        title_color: string;
        title_size: number;
        title_weight: string;
        meta_color: string;
        meta_size: number;
        brief_gap: number;
        meta_gap: number;
        /** 样式三、样式五规格分割线颜色和间距 */
        sku_divider_color: string;
        sku_gap: number;
        /** 样式五规格行左侧标题 */
        sku_title_color: string;
        sku_title_size: number;
        tag_color: string;
        tag_border_color: string;
        tag_bg_color: string;
        tag_size: number;
        /** 标签四角圆角 */
        tag_radius: radiusStyle;
        /** 标签四角内边距 */
        tag_padding: paddingStyle;
        sku_text_color: string;
        sku_text_size: number;
        sku_active_color: string;
        sku_active_size: number;
        sku_bg_color: string;
        sku_count_color: string;
        sku_count_size: number;
        sku_arrow_color: string;
        sku_arrow_size: number;
        /** 样式五规格行箭头，默认灰色 */
        sku5_arrow_color: string;
        /** 规格缩略图边长 */
        sku_img_size: number;
        /** 样式四浮层规格 */
        sku_float_bg: string;
        sku_float_active_bg: string;
        sku_float_text_color: string;
        sku_float_desc_color: string;
        /** 样式五 */
        discount_color: string;
        discount_size: number;
        member_tag_bg: string;
        member_tag_color: string;
        member_tag_size: number;
        /** 售价标签四角圆角 */
        member_tag_radius: radiusStyle;
        /** 售价标签四角内边距 */
        member_tag_padding: paddingStyle;
        coupon_bg: string;
        coupon_color: string;
        coupon_size: number;
        action_color: string;
        action_size: number;
        action_icon_size: number;
        divider_color: string;
        common_style: object;
    };
};

const defaultGoodsDetailInfo: GoodsInfoComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        field_show: [...goods_info_retail_field_show],
        indicator_show: true,
        scroll_direction: 'horizontal',
        is_roll: '1',
        interval_time: 3,
        scroll_duration: 400,
        indicator_type: 'dot',
        indicator_video_text: '视频',
        indicator_album_text: '图集',
        indicator_direction: 'horizontal',
        indicator_position: 'center-bottom',
        tag_position: 'before',
        divider_show: true,
        sku_divider_show: true,
        share_text: '分享',
        share_icon: 'share-circle',
        share_img: [],
        collect_text: '收藏',
        collect_icon: 'collect',
        collect_img: [],
        video_poster_img: [],
        video_play_icon: 'player',
        video_play_img: [],
        video_pause_icon: 'player-pause',
        video_pause_img: [],
        video_sound_icon: 'speaker',
        video_sound_img: [],
        video_mute_icon: 'mute',
        video_mute_img: [],
    },
    style: {
        hero_height_mode: 'square',
        hero_height: 375,
        hero_height_ratio: 50,
        hero_radius: corner_radius(0),
        hero_color_list: [{ color: 'rgba(244, 252, 255, 1)', color_percentage: undefined }],
        hero_direction: '90deg',
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: goods_info_card_radius(16),
        content_margin: { ...old_margin },
        content_padding: {
            ...old_padding,
            padding: 14,
            padding_top: 14,
            padding_bottom: 14,
            padding_left: 14,
            padding_right: 14,
        },
        accent_color: 'rgba(255, 77, 79, 1)',
        indicator_active_color: 'rgba(255, 77, 79, 1)',
        indicator_color: 'rgba(255, 255, 255, 0.75)',
        indicator_bottom: 20,
        indicator_num_color: 'rgba(255, 255, 255, 1)',
        indicator_num_bg: 'rgba(0, 0, 0, 0.45)',
        indicator_num_radius: 10,
        indicator_num_size: 12,
        indicator_num_padding: { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 },
        indicator_media_bg: 'rgba(0, 0, 0, 0.45)',
        indicator_media_color: 'rgba(255, 255, 255, 0.9)',
        indicator_media_size: 11,
        indicator_media_radius: corner_radius(12),
        indicator_media_padding: { padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 2, padding_right: 2 },
        indicator_media_border_is_show: '0',
        indicator_media_border_color: 'rgba(255, 255, 255, 0.35)',
        indicator_media_border_style: 'solid',
        indicator_media_border_size: { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
        indicator_media_active_bg: 'rgba(255, 255, 255, 1)',
        indicator_media_active_color: 'rgba(51, 51, 51, 1)',
        indicator_media_active_size: 11,
        indicator_media_active_radius: corner_radius(10),
        indicator_media_active_padding: { padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 },
        indicator_media_active_border_is_show: '0',
        indicator_media_active_border_color: 'rgba(255, 255, 255, 1)',
        indicator_media_active_border_style: 'solid',
        indicator_media_active_border_size: { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
        video_ctrl_bg: 'rgba(0, 0, 0, 0.45)',
        video_ctrl_color: 'rgba(255, 255, 255, 1)',
        video_ctrl_radius: corner_radius(14),
        video_ctrl_padding: { padding: 6, padding_top: 6, padding_bottom: 6, padding_left: 6, padding_right: 6 },
        video_ctrl_size: 14,
        video_ctrl_gap: 8,
        price_label_color: 'rgba(255, 77, 79, 1)',
        price_label_size: 11,
        price_label_padding: { padding: 0, padding_top: 0, padding_bottom: 0, padding_left: 0, padding_right: 0 },
        price_color: 'rgba(255, 77, 79, 1)',
        price_size: 22,
        price_symbol_color: 'rgba(255, 77, 79, 1)',
        price_symbol_size: 14,
        market_price_color: 'rgba(153, 153, 153, 1)',
        market_price_size: 12,
        market_price_gap: 8,
        svip_tag_bg: 'rgba(43, 43, 43, 1)',
        svip_tag_color: 'rgba(232, 211, 176, 1)',
        svip_price_bg: 'rgba(245, 230, 200, 1)',
        svip_price_color: 'rgba(51, 51, 51, 1)',
        svip_size: 10,
        svip_icon_img: [],
        svip_icon: '',
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 14,
        title_weight: 'bold',
        meta_color: 'rgba(153, 153, 153, 1)',
        meta_size: 11,
        sku_title_color: 'rgba(153, 153, 153, 1)',
        sku_title_size: 11,
        brief_gap: 6,
        meta_gap: 8,
        sku_divider_color: 'rgba(247, 247, 247, 1)',
        sku_gap: 12,
        tag_color: 'rgba(255, 77, 79, 1)',
        tag_border_color: 'rgba(255, 77, 79, 1)',
        tag_bg_color: 'rgba(255, 255, 255, 1)',
        tag_size: 10,
        tag_radius: { radius: 3, radius_top_left: 3, radius_top_right: 3, radius_bottom_left: 3, radius_bottom_right: 3 },
        tag_padding: { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 6, padding_right: 6 },
        sku_text_color: 'rgba(51, 51, 51, 1)',
        sku_text_size: 12,
        sku_active_color: 'rgba(255, 77, 79, 1)',
        sku_active_size: 12,
        sku_bg_color: 'rgba(245, 245, 245, 1)',
        sku_count_color: 'rgba(255, 77, 79, 1)',
        sku_count_size: 11,
        sku_arrow_color: 'rgba(255, 77, 79, 1)',
        sku_arrow_size: 12,
        sku5_arrow_color: 'rgba(153, 153, 153, 1)',
        sku_img_size: 44,
        sku_float_bg: 'rgba(0, 0, 0, 0.45)',
        sku_float_active_bg: 'rgba(255, 255, 255, 1)',
        sku_float_text_color: 'rgba(255, 255, 255, 1)',
        sku_float_desc_color: 'rgba(255, 255, 255, 0.75)',
        discount_color: 'rgba(255, 77, 79, 1)',
        discount_size: 22,
        member_tag_bg: 'rgba(255, 77, 79, 1)',
        member_tag_color: 'rgba(255, 255, 255, 1)',
        member_tag_size: 10,
        member_tag_radius: { radius: 4, radius_top_left: 4, radius_top_right: 4, radius_bottom_left: 4, radius_bottom_right: 4 },
        member_tag_padding: { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 6, padding_right: 6 },
        coupon_bg: 'rgba(255, 77, 79, 1)',
        coupon_color: 'rgba(255, 255, 255, 1)',
        coupon_size: 10,
        action_color: 'rgba(153, 153, 153, 1)',
        action_size: 10,
        action_icon_size: 18,
        divider_color: 'rgba(247, 247, 247, 1)',
        common_style: {
            ...defaultCommon,
            color_list: [{ color: '', color_percentage: undefined }],
        },
    },
};

export default defaultGoodsDetailInfo;
