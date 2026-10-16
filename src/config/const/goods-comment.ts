import defaultCommon from './index';
import commonTop from './common-top';
import { old_margin, old_padding } from '@/utils/common';

/**
 * 商品详情 · 商品评价
 * 头部风格 header_theme（均为具名风格，无「默认」）：
 *   0 好评率（标题 | 好评率）
 *   1 查看全部（标题 | 全部）
 *   2 胶囊好评
 *   3 色条标题
 * 列表风格 list_theme：
 *   0 卡片列表
 *   1 分割列表
 *   2 评分概览
 *   3 紧凑卡片
 *   4 时间列表 + 底部入口
 *   5 左右滑动
 * 旧字段 theme 兼容映射到 header_theme + list_theme
 */

export const goods_comment_fields = [
    { name: '标题', value: 'title' },
    { name: '评价数量', value: 'count' },
    { name: '好评率', value: 'rate' },
    { name: '头像', value: 'avatar' },
    { name: '昵称', value: 'nickname' },
    { name: '评分', value: 'score' },
    { name: '评价时间', value: 'time' },
    { name: '评价内容', value: 'content' },
    { name: '评价图片', value: 'images' },
    { name: '我要评价', value: 'action' },
] as const;

export const goods_comment_field_show = goods_comment_fields.map((i) => i.value);

export const goods_comment_header_themes = [
    { name: '好评率', value: '0' },
    { name: '查看全部', value: '1' },
    { name: '胶囊好评', value: '2' },
    { name: '色条标题', value: '3' },
] as const;

export const goods_comment_list_themes = [
    { name: '卡片列表', value: '0' },
    { name: '分割列表', value: '1' },
    { name: '评分概览', value: '2' },
    { name: '紧凑卡片', value: '3' },
    { name: '时间列表', value: '4' },
    { name: '左右滑动', value: '5' },
] as const;

/** 旧版单一 theme → 头部 + 列表 */
export const map_legacy_comment_theme = (theme: string): { header_theme: string; list_theme: string } => {
    const t = String(theme ?? '0');
    const table: Record<string, { header_theme: string; list_theme: string }> = {
        '0': { header_theme: '0', list_theme: '0' },
        '1': { header_theme: '0', list_theme: '1' },
        '2': { header_theme: '1', list_theme: '2' },
        '3': { header_theme: '2', list_theme: '3' },
        '4': { header_theme: '3', list_theme: '4' },
        '5': { header_theme: '0', list_theme: '5' },
    };
    return table[t] || table['0'];
};

export const normalize_goods_comment_themes = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    const has_header = ['0', '1', '2', '3'].includes(String(content.header_theme ?? ''));
    const has_list = ['0', '1', '2', '3', '4', '5'].includes(String(content.list_theme ?? ''));
    if (!has_header || !has_list) {
        const mapped = map_legacy_comment_theme(String(content.theme ?? '0'));
        if (!has_header) {
            content.header_theme = mapped.header_theme;
        }
        if (!has_list) {
            content.list_theme = mapped.list_theme;
        }
    }
    content.header_theme = String(content.header_theme);
    content.list_theme = String(content.list_theme);
    // 兼容旧读取：theme 跟列表风格对齐
    content.theme = content.list_theme;
    if (content.score_panel_show == null || content.score_panel_show === '') {
        content.score_panel_show = '1';
    }
    // 左侧装饰：旧「色条标题」默认开启竖线，可关；可改成图片/图标
    if (content.title_bar_show == null || content.title_bar_show === '') {
        content.title_bar_show = content.header_theme === '3' ? '1' : '0';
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
    // 新增「标题」展示项：旧数据首次归一化时补上，之后尊重用户取消勾选
    if (Array.isArray(content.field_show) && content.title_field_ready !== '1') {
        if (!content.field_show.includes('title')) {
            content.field_show = ['title', ...content.field_show];
        }
        content.title_field_ready = '1';
    }
};

const pad_n = (n: number) => ({
    ...old_padding,
    padding: n,
    padding_top: n,
    padding_bottom: n,
    padding_left: n,
    padding_right: n,
});

/** 切换头部风格时套用该风格最佳默认样式（不改列表区） */
export const apply_best_comment_header_style = (s: Record<string, any>, header_theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const t = String(header_theme ?? '0');
    s.header_gap = 0;
    s.header_bg = '';
    // 左右交给通用外边距 / 用户自设，默认不加
    s.header_padding = {
        ...old_padding,
        padding: 12,
        padding_top: 12,
        padding_bottom: 12,
        padding_left: 0,
        padding_right: 0,
    };
    s.title_color = 'rgba(51, 51, 51, 1)';
    s.title_size = 15;
    s.title_weight = 'bold';
    s.title_bar_color = 'rgba(255, 105, 120, 1)';
    s.title_bar_size = 14;
    s.title_bar_icon_color = 'rgba(255, 105, 120, 1)';
    s.count_color = 'rgba(153, 153, 153, 1)';
    s.count_size = 12;
    s.rate_size = 12;
    s.arrow_size = 12;
    if (t === '1') {
        // 查看全部：弱化右侧
        s.rate_color = 'rgba(153, 153, 153, 1)';
        s.arrow_color = 'rgba(153, 153, 153, 1)';
    } else if (t === '2') {
        // 胶囊好评
        s.rate_color = 'rgba(255, 77, 79, 1)';
        s.arrow_color = 'rgba(255, 77, 79, 1)';
        s.rate_pill_bg = 'rgba(255, 240, 240, 1)';
    } else if (t === '3') {
        // 色条标题：左侧竖线最佳默认（是否显示由 content.title_bar_show 控制）
        s.rate_color = 'rgba(153, 153, 153, 1)';
        s.arrow_color = 'rgba(153, 153, 153, 1)';
    } else {
        // 好评率：标题 + 右侧好评率
        s.rate_color = 'rgba(255, 77, 79, 1)';
        s.arrow_color = 'rgba(255, 77, 79, 1)';
    }
};

/** 切换列表风格时套用该风格最佳默认样式（不改头部区） */
export const apply_best_comment_list_style = (s: Record<string, any>, list_theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const t = String(list_theme ?? '0');
    s.content_radius = 0;
    s.content_direction = '90deg';
    s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
    // 内容区默认仅上下间距；左右不加，由通用外边距 / 用户自设
    s.content_padding = {
        ...old_padding,
        padding: 0,
        padding_top: 10,
        padding_bottom: 14,
        padding_left: 0,
        padding_right: 0,
    };
    if (s.common_style && typeof s.common_style === 'object') {
        s.common_style.color_list = [{ color: 'rgba(245, 245, 245, 1)', color_percentage: undefined }];
    }
    s.nickname_color = 'rgba(51, 51, 51, 1)';
    s.nickname_size = 13;
    s.content_text_color = 'rgba(51, 51, 51, 1)';
    s.content_text_size = 13;
    s.star_inactive_color = 'rgba(220, 220, 220, 1)';
    s.star_size = 12;
    s.img_radius = 6;
    s.img_gap = 6;
    s.more_mask_color = 'rgba(0, 0, 0, 0.45)';
    s.more_text_color = 'rgba(255, 255, 255, 1)';

    if (t === '0') {
        // 卡片列表：内容区无背景，条目白底（透出外层灰底）
        s.content_color_list = [{ color: '', color_percentage: undefined }];
        s.item_bg = 'rgba(255, 255, 255, 1)';
        s.item_radius = 10;
        s.item_gap = 10;
        s.item_padding = pad_n(12);
        s.img_size = 64;
        s.avatar_size = 32;
        s.star_active_color = 'rgba(255, 77, 79, 1)';
    } else if (t === '1') {
        // 分割列表：白底连贯列表
        s.item_bg = '';
        s.item_radius = 0;
        s.item_gap = 0;
        s.item_padding = pad_n(12);
        s.divider_color = 'rgba(240, 240, 240, 1)';
        s.img_size = 56;
        s.avatar_size = 32;
        s.star_active_color = 'rgba(255, 77, 79, 1)';
    } else if (t === '2') {
        // 评分概览：大评分挂标题区；左右内边距不强制
        s.item_bg = '';
        s.item_radius = 0;
        s.item_gap = 12;
        s.item_padding = pad_n(0);
        s.score_panel_bg = 'rgba(255, 245, 245, 1)';
        s.score_num_color = 'rgba(255, 77, 79, 1)';
        s.score_num_size = 28;
        s.img_size = 52;
        s.avatar_size = 28;
        s.star_active_color = 'rgba(255, 77, 79, 1)';
    } else if (t === '3') {
        // 紧凑卡片：内容区无背景，条目白底
        s.content_color_list = [{ color: '', color_percentage: undefined }];
        s.item_bg = 'rgba(255, 255, 255, 1)';
        s.item_radius = 12;
        s.item_gap = 8;
        s.item_padding = pad_n(10);
        s.img_size = 52;
        s.avatar_size = 28;
        s.star_active_color = 'rgba(255, 77, 79, 1)';
    } else if (t === '5') {
        // 左右滑动：内容区无背景，条目白底
        s.content_color_list = [{ color: '', color_percentage: undefined }];
        s.item_bg = 'rgba(255, 255, 255, 1)';
        s.item_radius = 12;
        s.item_gap = 10;
        s.item_padding = pad_n(12);
        s.slide_width = 260;
        s.img_size = 48;
        s.avatar_size = 28;
        s.star_active_color = 'rgba(255, 77, 79, 1)';
    } else {
        // 时间列表 + 底部入口
        s.item_bg = '';
        s.item_radius = 0;
        s.item_gap = 0;
        s.item_padding = pad_n(12);
        s.divider_color = 'rgba(238, 238, 238, 1)';
        s.avatar_size = 28;
        s.img_size = 52;
        s.star_active_color = 'rgba(255, 196, 0, 1)';
        s.time_color = 'rgba(153, 153, 153, 1)';
        s.time_size = 11;
        s.action_color = 'rgba(153, 153, 153, 1)';
        s.action_size = 13;
    }
};

export type GoodsCommentComData = {
    content: {
        content_top: object;
        /** @deprecated 兼容旧数据，等同 list_theme */
        theme: string;
        /** 头部风格 0默认 1查看全部 2胶囊 3色条 */
        header_theme: string;
        /** 列表风格 0卡片 1分割 2评分概览 3紧凑 4时间列表 5滑动 */
        list_theme: string;
        /** 是否显示大评分块（评分概览），1显示 0隐藏 */
        score_panel_show: string;
        /** 标题左侧装饰：1显示 0隐藏 */
        title_bar_show: string;
        /** 左侧装饰类型：line 竖线 | img-icon 图片/图标 */
        title_bar_type: string;
        title_bar_img: uploadList[];
        title_bar_icon: string;
        /** 标题字段已迁移标记，避免旧数据反复补回 */
        title_field_ready: string;
        field_show: string[];
    };
    style: {
        /** 内容区背景 */
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: number;
        /** 内容区外边距（含与头部间距） */
        content_margin: marginStyle;
        /** 内容区内边距 */
        content_padding: paddingStyle;
        /** 头部背景，空则无背景 */
        header_bg: string;
        /** 头部内边距 */
        header_padding: paddingStyle;
        title_color: string;
        title_size: number;
        title_weight: string;
        /** 左侧竖线颜色 */
        title_bar_color: string;
        /** 左侧图片/图标大小 */
        title_bar_size: number;
        /** 左侧图标颜色 */
        title_bar_icon_color: string;
        count_color: string;
        count_size: number;
        rate_color: string;
        rate_size: number;
        arrow_color: string;
        arrow_size: number;
        /** 头部与内容区间距 */
        header_gap: number;
        /** 评价条目背景，空则无背景 */
        item_bg: string;
        item_radius: number;
        item_gap: number;
        /** 评价条目内边距 */
        item_padding: paddingStyle;
        /** 左右滑动：单卡宽度 */
        slide_width: number;
        divider_color: string;
        nickname_color: string;
        nickname_size: number;
        content_text_color: string;
        content_text_size: number;
        star_active_color: string;
        star_inactive_color: string;
        star_size: number;
        avatar_size: number;
        img_size: number;
        img_radius: number;
        img_gap: number;
        more_mask_color: string;
        more_text_color: string;
        /** 评分概览区 / 胶囊底 */
        score_panel_bg: string;
        score_num_color: string;
        score_num_size: number;
        rate_pill_bg: string;
        /** 时间列表：时间 / 底部入口 */
        time_color: string;
        time_size: number;
        action_color: string;
        action_size: number;
        common_style: object;
    };
};

/** 拖入默认 = 当前选中的头部/列表风格最佳样式，避免与切换后效果不一致 */
const build_default_comment_style = () => {
    const style: Record<string, any> = {
        content_background_img: [],
        content_background_img_style: '2',
        title_bar_color: 'rgba(255, 105, 120, 1)',
        title_bar_size: 14,
        title_bar_icon_color: 'rgba(255, 105, 120, 1)',
        slide_width: 260,
        divider_color: 'rgba(240, 240, 240, 1)',
        score_panel_bg: 'rgba(255, 245, 245, 1)',
        score_num_color: 'rgba(255, 77, 79, 1)',
        score_num_size: 28,
        rate_pill_bg: 'rgba(255, 240, 240, 1)',
        time_color: 'rgba(153, 153, 153, 1)',
        time_size: 11,
        action_color: 'rgba(153, 153, 153, 1)',
        action_size: 13,
        common_style: {
            ...defaultCommon,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
            color_list: [{ color: 'rgba(245, 245, 245, 1)', color_percentage: undefined }],
        },
    };
    apply_best_comment_header_style(style, '0');
    apply_best_comment_list_style(style, '0');
    if (!style.content_margin || typeof style.content_margin !== 'object') {
        style.content_margin = { ...old_margin };
    }
    return style;
};

const defaultGoodsComment: GoodsCommentComData = {
    content: {
        content_top: { ...commonTop },
        theme: '0',
        header_theme: '0',
        list_theme: '0',
        score_panel_show: '1',
        title_bar_show: '0',
        title_bar_type: 'line',
        title_bar_img: [],
        title_bar_icon: '',
        title_field_ready: '1',
        field_show: [...goods_comment_field_show],
    },
    style: build_default_comment_style() as GoodsCommentComData['style'],
};

export default defaultGoodsComment;
