// 定义一组预定义的颜色数组，用于在各种场景中轻松引用这些颜色
// 这些颜色包括从白色到黑色的不同灰度，以及一些鲜艳的颜色，格式有十六进制、RGB、RGBA、HSV、HSL等
export const predefine_colors = ['#fff', '#ddd', '#ccc', '#999', '#666', '#333', '#000', '#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#c71585', 'rgba(255, 69, 0, 0.68)', 'rgb(255, 120, 0)', 'hsv(51, 100, 98)', 'hsva(120, 40, 94, 0.5)', 'hsl(181, 100%, 37%)', '#1F93FF', '#c7158577'];
// 数据的默认值，避免没有值的时候报错
export const old_radius = { radius: 0, radius_top_left: 0, radius_top_right: 0, radius_bottom_left: 0, radius_bottom_right: 0 };

/** 四角同一数值。旧的单个圆角用这个转成四角对象 */
export const corner_radius = (n: number) => {
    const v = Number.isFinite(n) ? n : 0;
    return {
        ...old_radius,
        radius: v,
        radius_top_left: v,
        radius_top_right: v,
        radius_bottom_right: v,
        radius_bottom_left: v,
    };
};

/** 还是数字或空时写成四角。已经是对象就不动，避免监听里反复赋值 */
export const fill_corner_radius = (host: Record<string, any> | null | undefined, key: string, fallback: number) => {
    if (!host || typeof host !== 'object') {
        return;
    }
    const value = host[key];
    if (value && typeof value === 'object') {
        return;
    }
    const n = Number(value);
    const size = value == null || value === '' || !Number.isFinite(n) ? fallback : n;
    host[key] = corner_radius(size);
};

export const old_padding = { padding: 0, padding_top: 0, padding_bottom: 0, padding_left: 0, padding_right: 0 };

/** 详情类内容区内边距默认：四边 10 */
export const content_padding_10 = () => ({
    ...old_padding,
    padding: 10,
    padding_top: 10,
    padding_bottom: 10,
    padding_left: 10,
    padding_right: 10,
});

/**
 * 将旧默认内容区内边距迁移为四边 10（仅识别常见旧默认，不改用户自定义）。
 * 写 ready 标记，避免 deep watch 反复改。
 */
export const migrate_content_padding_to_10 = (host: Record<string, any> | null | undefined, ready_key = 'content_pad_10_v2_ready') => {
    if (!host || typeof host !== 'object' || host[ready_key] === true) {
        return;
    }
    const pad = host.content_padding;
    if (pad && typeof pad === 'object') {
        const t = Number(pad.padding_top);
        const b = Number(pad.padding_bottom);
        const l = Number(pad.padding_left);
        const r = Number(pad.padding_right);
        const p = Number(pad.padding);
        const set10 = () => {
            pad.padding = 10;
            pad.padding_top = 10;
            pad.padding_bottom = 10;
            pad.padding_left = 10;
            pad.padding_right = 10;
        };
        const equal = (n: number) => t === n && b === n && l === n && r === n;
        // 旧四边一致：24 / 20 / 16 / 14 / 12
        if (equal(24) || equal(20) || equal(16) || equal(14) || equal(12)) {
            set10();
        } else if (t === 0 && b === l && l === r && (b === 24 || b === 20 || b === 16 || b === 14 || b === 12)) {
            // 上边曾置 0，其余为旧默认
            set10();
        } else if ((t === 24 || t === 0) && b === 24 && l === 16 && r === 16) {
            // 商品介绍更早默认：上下 24、左右 16
            set10();
        } else if ((t === 16 || t === 0) && b === 16 && l === 16 && r === 16) {
            set10();
        } else if ((t === 14 || t === 0) && b === 14 && l === 14 && r === 14) {
            set10();
        } else if ((t === 24 || t === 20 || t === 0) && (b === 24 || b === 20) && l === 16 && r === 16 && (p === 20 || p === 24 || p === 16)) {
            // 商品介绍最早：padding 20、上 24 下 24 左右 16
            set10();
        } else if (t === 10 && b === 10 && r === 10 && l === 12) {
            // 商品服务旧默认左 12
            pad.padding = 10;
            pad.padding_left = 10;
        }
    }
    host[ready_key] = true;
};

export const old_margin = { margin: 0, margin_top: 0, margin_bottom: 0, margin_left: 0, margin_right: 0 };

/**
 * 模块外层内边距兜底（仅预览，不写回数据）：
 * 四边都还没设过时，预览补默认内边距。
 * 用户改成 0 是清空，预览保持 0，不再补回默认值。
 */
export const ensure_module_outer_padding = (common_style: Record<string, any> | null | undefined, size = 10) => {
    if (!common_style || typeof common_style !== 'object') {
        return common_style;
    }
    const keys = ['padding_top', 'padding_bottom', 'padding_left', 'padding_right'] as const;
    const unset = keys.every((k) => common_style[k] == null || common_style[k] === '');
    if (!unset) {
        return common_style;
    }
    const view = { ...common_style };
    view.padding = size;
    keys.forEach((k) => {
        view[k] = size;
    });
    return view;
};

export const old_border_and_box_shadow = { border_is_show: '0', border_color: '#FF3F3F', border_style: 'solid',border_size: { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1, }, box_shadow_color: '', box_shadow_x: 0, box_shadow_y: 0, box_shadow_blur: 0, box_shadow_spread: 0 };
// 只好设置
export const font_weight = [
    { name: '正常', value: '400' },
    { name: '加粗', value: 'bold' },
];

/** 离开左右滑动时关闭标题浮起并恢复标题样式 */
export const clear_name_float_when_leave_carousel = (
    theme: string,
    content: Record<string, any>,
    styles: Record<string, any>,
) => {
    if (theme !== '4' && content.name_float === '1') {
        content.name_float = '0';
        styles.name_color = '#333';
        styles.name_weight = 'bold';
    }
};

/**
 * 从URL中提取指定前缀后的ID值
 * @param prefix 前缀字符串
 * @returns 提取的ID值
 */
const extractIdFromUrl = (prefix: string): string => {
    const url = document.location.href;
    const startIndex = url.indexOf(prefix);
    if (startIndex === -1) return '';
    
    // 计算起始位置（包含前缀）
    const start = startIndex + prefix.length;
    let result = url.substring(start);
    
    // 移除.html后缀
    const dotIndex = result.indexOf('.');
    if (dotIndex !== -1) {
        result = result.substring(0, dotIndex);
    }
    
    // 移除查询参数
    const andIndex = result.indexOf('&');
    if (andIndex !== -1) {
        result = result.substring(0, andIndex);
    }
    
    // 移除路径分隔符后的部分
    const slashIndex = result.indexOf('/');
    if (slashIndex !== -1) {
        result = result.substring(0, slashIndex);
    }

    // 移除路径分隔符后的部分
    const index = result.indexOf('-');
    if (index !== -1) {
        result = result.substring(0, index);
    }
    
    return result;
};

// 截取document.location.search字符串内id/后面的所有字段
export const get_id = () => {
    const id = get_handle('id', '');
    if (id != '') return id;
    
    // 尝试匹配-saveinfo-模式
    const saveinfoResult = extractIdFromUrl('-saveinfo-');
    if (saveinfoResult) return saveinfoResult;
    
    // 尝试匹配-diyinfo-模式
    return extractIdFromUrl('-diyinfo-');
};

// 获取当前类型
export const get_type = () => {
    return get_handle('type', '');
}
// 获取业务类型
export const get_business = () => {
    return get_handle('business', '');
}

function get_handle(type: string, default_value: string) {
    const patterns = [`/${type}/`, `-${type}-`, `&${type}=`, `?${type}=`];
    
    for (const pattern of patterns) {
        const value = data_handle(pattern, default_value);
        if (value !== default_value) return value;
    }
    
    return default_value;
}
// 数据处理
export const data_handle = (val: string, default_val: string): string => {
    let new_data = default_val;
    // 去除origin的数据
    const url = document.location.href;
    if (url.indexOf(val) != -1) {
        new_data = url.substring(url.indexOf(val) + val.length);
        // 去除字符串的.html
        // 去除并且数据
        if (new_data.indexOf('&') != -1) {
            new_data = new_data.split('&')[0];
        }
        const dot_data = new_data.split('.')[0];
        if (dot_data != '') {
            new_data = dot_data.split('/')[0];
        }
        return new_data;
    } else {
        return new_data;
    }
}