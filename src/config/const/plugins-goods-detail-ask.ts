import defaultCommon from './index';
import commonTop from './common-top';
import { old_margin, old_padding, old_radius } from '@/utils/common';

/**
 * 商品详情 · 问答（头部/列表风格对齐评价：视觉差异，不只改文案）
 * 头部风格 header_theme（对齐商品评价）：
 *   0 去提问（标题 | 去提问，默认灰色无底）
 *   1 查看全部
 *   2 胶囊提问
 * 列表风格 list_theme：
 *   0 分割列表
 *   1 卡片列表
 *   2 左右滑动
 * 底部提问独立开关，不再作为列表风格
 * 旧字段 theme（line|card|slide / 0|1|2|3）兼容映射到 header_theme + list_theme
 */

export const goods_qa_fields = [
    { name: '标题', value: 'title' },
    { name: '数量', value: 'count' },
    { name: '查看全部', value: 'more' },
] as const;

export const goods_qa_field_show = goods_qa_fields.map((i) => i.value);

export const goods_qa_header_themes = [
    { name: '去提问', value: '0' },
    { name: '查看全部', value: '1' },
    { name: '胶囊提问', value: '2' },
] as const;

export const goods_qa_list_themes = [
    { name: '分割列表', value: '0' },
    { name: '卡片列表', value: '1' },
    { name: '左右滑动', value: '2' },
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

/** 四角同一数值，旧的单个圆角转成这个 */
export const qa_corner_radius = (n: number) => radius_n(Number.isFinite(n) ? n : 0);

/** 去提问 / 胶囊提问共用右侧块。胶囊默认粉底红字圆角 */
export const qa_right_box_defaults = (capsule: boolean) => ({
    more_pill_bg: capsule ? 'rgba(255, 240, 240, 1)' : '',
    more_radius: radius_n(capsule ? 20 : 0),
    more_padding: pad_sides(0, capsule ? 10 : 0, 0, capsule ? 10 : 0),
});

/** 列表风格 → 旧 theme 字符串（兼容） */
export const list_theme_to_legacy_qa = (list_theme: string): string => {
    const t = String(list_theme ?? '0');
    if (t === '1') return 'card';
    if (t === '2') return 'slide';
    // 0 分割 / 3 底栏提问 均落 line
    return 'line';
};

/** 旧 theme → 头部 + 列表（头部默认胶囊入口） */
export const map_legacy_qa_theme = (theme: string): { header_theme: string; list_theme: string } => {
    const t = String(theme ?? 'line');
    if (t === 'card' || t === '2') {
        return { header_theme: '0', list_theme: '1' };
    }
    if (t === 'slide' || t === '3') {
        return { header_theme: '0', list_theme: '2' };
    }
    // line / 0 / 1 / 其它 → 胶囊入口 + 分割列表
    return { header_theme: '0', list_theme: '0' };
};

/** @deprecated 兼容旧读取，归一到 line|card|slide */
export const normalize_goods_qa_theme = (raw: unknown): string => {
    const t = String(raw ?? 'line');
    if (t === 'line' || t === 'card' || t === 'slide') {
        return t;
    }
    if (t === '0' || t === '1') {
        return 'line';
    }
    if (t === '2') {
        return 'card';
    }
    if (t === '3') {
        return 'slide';
    }
    // 若传入的是 list_theme 数字
    return list_theme_to_legacy_qa(t);
};

export const normalize_goods_qa_content = (content: Record<string, any>) => {
    if (!content || typeof content !== 'object') {
        return;
    }
    const has_list = ['0', '1', '2', '3'].includes(String(content.list_theme ?? ''));
    const legacy_theme = normalize_goods_qa_theme(content.theme);

    // 首次拆分：纠正 default_merge 写入的默认 header/list 与旧 theme 不一致
    if (content.qa_theme_split_ready !== '1') {
        const mapped = map_legacy_qa_theme(String(content.theme ?? 'line'));
        const has_header_any = content.header_theme != null && content.header_theme !== '';
        if (!has_header_any || !has_list) {
            if (!has_header_any) content.header_theme = mapped.header_theme;
            if (!has_list) content.list_theme = mapped.list_theme;
        } else if (list_theme_to_legacy_qa(String(content.list_theme)) !== legacy_theme) {
            // merge 带了默认 list_theme，但旧数据 theme 是 card/slide → 以旧 theme 为准
            content.header_theme = mapped.header_theme;
            content.list_theme = mapped.list_theme;
        }
        content.qa_theme_split_ready = '1';
    } else if (!has_list) {
        const mapped = map_legacy_qa_theme(String(content.theme ?? 'line'));
        content.list_theme = mapped.list_theme;
    }

    content.header_theme = String(content.header_theme ?? '0');
    content.list_theme = String(content.list_theme);
    // 兼容旧读取：theme 跟列表风格对齐为 line|card|slide
    content.theme = list_theme_to_legacy_qa(content.list_theme);

    // 仅保留胶囊/色条：旧 0问答入口、1查看全部、2胶囊、3色条 → 新 0胶囊、1色条
    if (content.qa_header_v4_ready !== '1') {
        const h = String(content.header_theme ?? '0');
        if (h === '3') {
            content.header_theme = '1';
        } else if (h === '2') {
            // v3 后 2=胶囊；若仍开着竖线则视为色条
            content.header_theme = String(content.title_bar_show ?? '0') === '1' ? '1' : '0';
        } else {
            // 旧 0 问答入口 / 1 查看全部 → 胶囊
            content.header_theme = '0';
        }
        content.qa_header_v4_ready = '1';
        content.qa_header_v3_ready = '1';
        content.qa_header_plain_ready = '1';
    }
    if (content.qa_header_v5_ready !== '1') {
        const h = String(content.header_theme ?? '0');
        if (h === '0') {
            content.header_theme = '2';
        } else if (h === '1') {
            content.header_theme = '1';
        } else if (h !== '2') {
            content.header_theme = '0';
        }
        content.qa_header_v5_ready = '1';
    }
    if (!['0', '1', '2'].includes(String(content.header_theme))) {
        content.header_theme = '0';
    }
    if (content.right_text == null) {
        content.right_text = String(content.header_theme) === '1' ? '查看全部' : '去提问';
    }
    if (content.title_text == null) {
        content.title_text = '商品问答';
    }
    if (!['left', 'center', 'right'].includes(String(content.header_align ?? ''))) {
        content.header_align = 'left';
    }
    if (content.qa_ask_ready !== '1') {
        content.ask_show = String(content.list_theme) === '3' ? '1' : '0';
        content.qa_ask_ready = '1';
    }
    if (String(content.list_theme) === '3' || !['0', '1', '2'].includes(String(content.list_theme))) {
        content.list_theme = '0';
    }
    if (content.ask_text == null) {
        content.ask_text = '我要提问';
    }
    if (content.ask_icon == null) {
        content.ask_icon = 'arrow-right';
    }
    if (!Array.isArray(content.ask_img)) {
        content.ask_img = [];
    }
    content.ask_show = String(content.ask_show) === '0' ? '0' : '1';

    // 侧边装饰默认开启（竖线 / 图片图标）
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
    if (Array.isArray(content.field_show)) {
        // 仅在有变化时写回，避免 deep watch 因新数组引用死循环
        if (content.field_show.some((k: string) => k === 'empty' || k === 'action')) {
            content.field_show = content.field_show.filter((k: string) => k !== 'empty' && k !== 'action');
        }
        if (content.title_field_ready !== '1') {
            if (!content.field_show.includes('title')) {
                content.field_show = ['title', ...content.field_show];
            }
            content.title_field_ready = '1';
        }
        // 允许全部取消勾选；缺省/非法数组由调用方或 default_merge 处理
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
export const apply_best_qa_header_style = (s: Record<string, any>, header_theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const t = String(header_theme ?? '0');
    // 标题与内容间距只走 header_gap；头部内边距默认不加
    s.header_gap = 8;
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
    s.count_color = 'rgba(153, 153, 153, 1)';
    s.count_size = 12;
    s.more_size = 12;
    s.arrow_size = 12;
    if (t === '1') {
        s.more_color = 'rgba(153, 153, 153, 1)';
        s.arrow_color = 'rgba(153, 153, 153, 1)';
    } else if (t === '2') {
        s.more_color = 'rgba(255, 77, 79, 1)';
        s.arrow_color = 'rgba(255, 77, 79, 1)';
        Object.assign(s, qa_right_box_defaults(true));
    } else {
        s.more_color = 'rgba(153, 153, 153, 1)';
        s.arrow_color = 'rgba(153, 153, 153, 1)';
        Object.assign(s, qa_right_box_defaults(false));
    }
};

/** 切换列表风格时套用该风格最佳默认样式（不改头部区） */
export const apply_best_qa_list_style = (s: Record<string, any>, list_theme: string) => {
    if (!s || typeof s !== 'object') {
        return;
    }
    const t = String(list_theme ?? '0');
    s.content_radius = qa_corner_radius(10);
    s.content_direction = '90deg';
    s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
    // 上内边距默认 0，避免和标题下间距叠加；左右不加
    s.content_padding = {
        ...old_padding,
        padding: 0,
        padding_top: 0,
        padding_bottom: 14,
        padding_left: 0,
        padding_right: 0,
    };
    if (s.common_style && typeof s.common_style === 'object') {
        s.common_style.color_list = [{ color: 'rgba(245, 245, 245, 1)', color_percentage: undefined }];
    }
    s.question_color = 'rgba(51, 51, 51, 1)';
    s.question_size = 13;
    s.answer_color = 'rgba(153, 153, 153, 1)';
    s.answer_size = 12;
    s.question_tag_color = 'rgba(255, 105, 120, 1)';
    s.answer_tag_color = 'rgba(91, 143, 249, 1)';

    if (t === '1') {
        // 卡片列表：内容区无背景，条目白底 + 间距（透出外层灰底）
        s.content_color_list = [{ color: '', color_percentage: undefined }];
        s.item_bg = 'rgba(255, 255, 255, 1)';
        s.item_radius = qa_corner_radius(10);
        s.item_gap = 10;
        s.item_padding = pad_n(12);
    } else if (t === '2') {
        // 左右滑动：白卡片横滑，条目间距更明显
        s.content_color_list = [{ color: '', color_percentage: undefined }];
        s.item_bg = 'rgba(255, 255, 255, 1)';
        s.item_radius = qa_corner_radius(12);
        s.item_gap = 12;
        s.item_padding = pad_n(12);
        s.slide_width = 260;
    } else {
        // 分割列表：白底通栏 + 分隔线；底留白避免最后一条贴边
        s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
        s.content_padding = {
            ...old_padding,
            padding: 0,
            padding_top: 0,
            padding_bottom: 14,
            padding_left: 0,
            padding_right: 0,
        };
        s.item_bg = '';
        s.item_radius = qa_corner_radius(0);
        s.item_gap = 0;
        s.item_padding = pad_n(12);
        s.divider_color = 'rgba(247, 247, 247, 1)';
    }
};

export type GoodsQaComData = {
    content: {
        content_top: object;
        /** @deprecated 兼容旧数据，等同 list_theme 的 line|card|slide */
        theme: string;
        /** 头部风格 0去提问 1查看全部 2胶囊提问 */
        header_theme: string;
        /** 列表风格 0分割 1卡片 2滑动 */
        list_theme: string;
        title_text: string;
        right_text: string;
        header_align: string;
        /** 底部提问 1显示 */
        ask_show: string;
        ask_text: string;
        ask_icon: string;
        ask_img: uploadList[];
        qa_header_v5_ready: string;
        qa_ask_ready: string;
        /** 标题左侧装饰：1显示 0隐藏 */
        title_bar_show: string;
        /** 左侧装饰类型：line 竖线 | img-icon 图片/图标 */
        title_bar_type: string;
        title_bar_img: uploadList[];
        title_bar_icon: string;
        /** 标题字段已迁移标记 */
        title_field_ready: string;
        /** 头部/列表风格已拆分标记（避免 default_merge 默认值覆盖旧 theme） */
        qa_theme_split_ready: string;
        /** 头部已迁为无色条默认（与评价对齐） */
        qa_header_plain_ready: string;
        /** 头部风格扩展到胶囊/色条分离 */
        qa_header_v3_ready: string;
        /** 头部仅保留胶囊/色条（去掉问答入口、查看全部） */
        qa_header_v4_ready: string;
        field_show: string[];
    };
    style: {
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: radiusStyle;
        /** 内容区外边距（含与头部间距） */
        content_margin: marginStyle;
        content_padding: paddingStyle;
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
        /** 装饰竖条上色 */
        title_bar_color: string;
        /** 装饰竖条下色 */
        title_bar_color_end: string;
        /** 左侧图片/图标大小 */
        title_bar_size: number;
        /** 左侧图标颜色 */
        title_bar_icon_color: string;
        count_color: string;
        count_size: number;
        more_color: string;
        more_size: number;
        /** 右侧名称背景，空则无背景 */
        more_pill_bg: string;
        more_radius: radiusStyle;
        more_padding: paddingStyle;
        /** @deprecated 旧胶囊描边，预览不再使用 */
        more_pill_border: string;
        divider_color: string;
        action_color: string;
        action_size: number;
        /** 底部提问背景，空则无背景 */
        ask_bg: string;
        /** 底部提问宽度 full整行 auto跟文字 */
        ask_width: string;
        ask_padding: paddingStyle;
        ask_radius: radiusStyle;
        ask_arrow_color: string;
        ask_arrow_size: number;
        arrow_color: string;
        arrow_size: number;
        item_bg: string;
        item_radius: radiusStyle;
        item_gap: number;
        item_padding: paddingStyle;
        slide_width: number;
        question_color: string;
        question_size: number;
        answer_color: string;
        answer_size: number;
        question_tag_color: string;
        answer_tag_color: string;
        common_style: object;
    };
};

const defaultPluginsGoodsDetailAsk: GoodsQaComData = {
    content: {
        content_top: { ...commonTop },
        theme: 'line',
        header_theme: '0',
        list_theme: '0',
        title_text: '商品问答',
        right_text: '去提问',
        header_align: 'left',
        ask_show: '1',
        ask_text: '我要提问',
        ask_icon: 'arrow-right',
        ask_img: [],
        qa_header_v5_ready: '1',
        qa_ask_ready: '1',
        title_bar_show: '1',
        title_bar_type: 'line',
        title_bar_img: [],
        title_bar_icon: '',
        title_field_ready: '1',
        qa_theme_split_ready: '1',
        qa_header_plain_ready: '1',
        qa_header_v3_ready: '1',
        qa_header_v4_ready: '1',
        field_show: [...goods_qa_field_show],
    },
    style: {
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '2',
        content_radius: qa_corner_radius(10),
        content_margin: { ...old_margin },
        content_padding: {
            ...old_padding,
            padding: 0,
            padding_top: 0,
            padding_bottom: 14,
            padding_left: 0,
            padding_right: 0,
        },
        header_bg: '',
        header_color_list: [{ color: '', color_percentage: undefined }],
        header_direction: '90deg',
        header_background_img: [],
        header_background_img_style: '2',
        header_radius: { ...old_radius },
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
        title_bar_color: 'rgba(255, 105, 120, 1)',
        title_bar_color_end: 'rgba(255, 176, 192, 1)',
        title_bar_size: 14,
        title_bar_icon_color: 'rgba(255, 105, 120, 1)',
        count_color: 'rgba(153, 153, 153, 1)',
        count_size: 12,
        more_color: 'rgba(153, 153, 153, 1)',
        more_size: 12,
        ...qa_right_box_defaults(false),
        more_pill_border: '',
        divider_color: 'rgba(247, 247, 247, 1)',
        action_color: 'rgba(153, 153, 153, 1)',
        action_size: 13,
        ask_bg: '',
        ask_width: 'full',
        ask_padding: { ...old_padding },
        ask_radius: qa_corner_radius(0),
        ask_arrow_color: 'rgba(153, 153, 153, 1)',
        ask_arrow_size: 12,
        arrow_color: 'rgba(153, 153, 153, 1)',
        arrow_size: 12,
        item_bg: '',
        item_radius: qa_corner_radius(0),
        item_gap: 0,
        item_padding: {
            ...old_padding,
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 12,
            padding_right: 12,
        },
        slide_width: 260,
        question_color: 'rgba(51, 51, 51, 1)',
        question_size: 13,
        answer_color: 'rgba(153, 153, 153, 1)',
        answer_size: 12,
        question_tag_color: 'rgba(255, 105, 120, 1)',
        answer_tag_color: 'rgba(91, 143, 249, 1)',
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

export default defaultPluginsGoodsDetailAsk;
