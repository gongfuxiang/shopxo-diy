import { cloneDeep } from 'lodash';

/** 专用 DIY 页类型：个人中心 / 商品详情 */
export type PageDiyType = 'user-center' | 'goods-detail';

export type PageDiyUrlKeys = {
    title: string;
    dataUrlKey: 'app_user_center_data_url' | 'app_goods_detail_data_url';
    saveUrlKey: 'app_user_center_save_url' | 'app_goods_detail_save_url';
    /** init 若单独下发则优先用；否则从系统 module_list 按白名单过滤 */
    moduleListKey: 'user_center_module_list' | 'goods_detail_module_list';
    /** 从系统 module_list 分配给本页的组件 key */
    moduleKeys: string[];
};

/**
 * 暂用系统 module_list，按页面类型白名单分配。
 * 后续后端下发独立列表时，优先用独立列表。
 */
export const PAGE_DIY_MAP: Record<PageDiyType, PageDiyUrlKeys> = {
    'user-center': {
        title: '个人中心',
        dataUrlKey: 'app_user_center_data_url',
        saveUrlKey: 'app_user_center_save_url',
        moduleListKey: 'user_center_module_list',
        moduleKeys: [
            'user-info',
            'svip',
            'my-service',
            'user-order-nav',
            'store-order-nav',
            'line-nav',
            'sign-in',
            'nav-group',
            'notice',
            'title',
            'search',
            'carousel',
            'img-magic',
            'hot-zone',
            'rich-text',
            'auxiliary-blank',
            'row-line',
            'article-list',
            'article-tabs',
            'blog',
            'blog-tabs',
            'coupon',
            'ask',
            'ask-tabs',
            'custom',
            'float-window',
            'video',
            'data-tabs',
            'activity',
            'plugins-video',
            'plugins-video-tabs',
        ],
    },
    'goods-detail': {
        title: '商品详情',
        dataUrlKey: 'app_goods_detail_data_url',
        saveUrlKey: 'app_goods_detail_save_url',
        moduleListKey: 'goods_detail_module_list',
        moduleKeys: [
            'notice',
            'title',
            'carousel',
            'goods-photo',
            'goods-info',
            'goods-wholesale',
            'goods-spec',
            'goods-base',
            'paid-member',
            'goods-service',
            'goods-comment',
            'goods-tips',
            'goods-qa',
            'goods-detail',
            'rich-text',
            'goods-list',
            'goods-tabs',
            'goods-magic',
            'coupon',
            'seckill',
            'plugins-presale',
            'plugins-groupbuy',
            'plugins-groupbuy-tabs',
            'plugins-bargain',
            'plugins-bargain-tabs',
            'nav-group',
            'img-magic',
            'hot-zone',
            'custom',
            'auxiliary-blank',
            'row-line',
            'video',
            'article-list',
            'float-window',
            'binding',
            'salerecords',
            'data-magic',
            'data-tabs',
            'tabs',
            'tabs-carousel',
            'tabs-magic',
        ],
    },
};

export const resolve_page_diy_type = (raw: unknown): PageDiyType => {
    if (raw === 'goods-detail') {
        return 'goods-detail';
    }
    return 'user-center';
};

type ModuleGroup = {
    key?: string;
    name?: string;
    data?: Array<{ key: string; name?: string; [k: string]: any }>;
    [k: string]: any;
};

/**
 * 用系统 module_list，按白名单过滤出本页可用组件（保留原分组结构）
 */
export const filter_module_list_by_keys = (module_list: ModuleGroup[], allow_keys: string[]): ModuleGroup[] => {
    if (!Array.isArray(module_list) || module_list.length === 0) {
        return [];
    }
    const allow = new Set(allow_keys);
    return cloneDeep(module_list)
        .map((group) => {
            const data = Array.isArray(group.data) ? group.data.filter((item) => allow.has(item.key)) : [];
            return { ...group, data };
        })
        .filter((group) => Array.isArray(group.data) && group.data.length > 0);
};

/**
 * 解析专用页左侧组件库：
 * 1. 后端独立列表有数据 → 直接用
 * 2. 否则从系统 module_list 按白名单分配
 * 3. 个人中心兜底注入前端新增组件（后端暂未下发时）
 */
export const resolve_page_module_list = (
    page_type: PageDiyType,
    common: Record<string, any>,
): ModuleGroup[] => {
    const meta = PAGE_DIY_MAP[page_type];
    const dedicated = common?.[meta.moduleListKey];
    let list: ModuleGroup[] = [];
    if (Array.isArray(dedicated) && dedicated.length > 0) {
        list = cloneDeep(dedicated);
    } else {
        list = filter_module_list_by_keys(common?.module_list || [], meta.moduleKeys);
    }
    if (page_type === 'user-center') {
        list = ensure_module_item(list, { key: 'svip', name: '超级会员' });
        list = ensure_module_item(list, { key: 'my-service', name: '我的服务' });
        list = ensure_module_item(list, { key: 'user-order-nav', name: '我的订单' });
        list = ensure_module_item(list, { key: 'store-order-nav', name: '门店订单' });
        list = ensure_module_item(list, { key: 'line-nav', name: '横向入口' });
        list = ensure_module_item(list, { key: 'sign-in', name: '签到' });
    }
    if (page_type === 'goods-detail') {
        list = remap_goods_detail_keys(list);
        list = ensure_module_item(list, { key: 'goods-photo', name: '商品相册' });
        list = ensure_module_item(list, { key: 'goods-info', name: '商品信息' });
        list = ensure_module_item(list, { key: 'goods-wholesale', name: '批发' });
        list = place_module_after(list, 'goods-wholesale', 'goods-info');
        list = ensure_module_item(list, { key: 'goods-spec', name: '商品规格' });
        list = ensure_module_item(list, { key: 'goods-base', name: '商品基础' });
        list = ensure_module_item(list, { key: 'paid-member', name: '超级会员' });
        list = ensure_module_item(list, { key: 'goods-service', name: '商品参数' });
        list = ensure_module_item(list, { key: 'goods-comment', name: '商品评价' });
        list = ensure_module_item(list, { key: 'goods-tips', name: '商品服务' });
        list = ensure_module_item(list, { key: 'goods-qa', name: '问答' });
        list = ensure_module_item(list, { key: 'goods-detail', name: '商品介绍' });
        // 统一侧栏展示名（覆盖后端旧名）
        list = rename_module_item(list, [
            { key: 'goods-photo', name: '商品相册' },
            { key: 'goods-info', name: '商品信息' },
            { key: 'goods-wholesale', name: '批发' },
            { key: 'goods-spec', name: '商品规格' },
            { key: 'goods-base', name: '商品基础' },
            { key: 'paid-member', name: '超级会员' },
            { key: 'goods-service', name: '商品参数' },
            { key: 'goods-detail', name: '商品介绍' },
            { key: 'goods-tips', name: '商品服务' },
        ]);
    }
    return list;
};

/** 商品详情模块旧 key，加载时换成现行标识 */
const GOODS_DETAIL_KEY_ALIAS: Record<string, string> = {
    'goods-hero': 'goods-photo',
    'goods-sku': 'goods-spec',
    'goods-price': 'goods-base',
    'goods-intro': 'goods-detail',
};

const remap_goods_detail_keys = (module_list: ModuleGroup[]): ModuleGroup[] =>
    module_list.map((group) => {
        if (!Array.isArray(group.data)) {
            return group;
        }
        return {
            ...group,
            data: group.data.map((d) => {
                const next = GOODS_DETAIL_KEY_ALIAS[d.key];
                return next ? { ...d, key: next } : d;
            }),
        };
    });

/** 按 key 覆盖组件展示名 */
const rename_module_item = (
    module_list: ModuleGroup[],
    items: Array<{ key: string; name: string }>
): ModuleGroup[] => {
    const map = new Map(items.map((i) => [i.key, i.name]));
    return module_list.map((group) => {
        if (!Array.isArray(group.data)) {
            return group;
        }
        return {
            ...group,
            data: group.data.map((d) => (map.has(d.key) ? { ...d, name: map.get(d.key)! } : d)),
        };
    });
};

/** 把组件挪到指定组件后面；找不到锚点时保持原位 */
const place_module_after = (module_list: ModuleGroup[], key: string, after_key: string): ModuleGroup[] => {
    let moved: { key: string; name?: string; [k: string]: any } | null = null;
    const stripped = module_list.map((group) => {
        if (!Array.isArray(group.data)) {
            return group;
        }
        const data = group.data.filter((item) => {
            if (item.key === key && !moved) {
                moved = item;
                return false;
            }
            return true;
        });
        return { ...group, data };
    });
    if (!moved) {
        return module_list;
    }
    let placed = false;
    const next = stripped.map((group) => {
        if (placed || !Array.isArray(group.data)) {
            return group;
        }
        const index = group.data.findIndex((item) => item.key === after_key);
        if (index < 0) {
            return group;
        }
        const data = group.data.slice();
        data.splice(index + 1, 0, moved as { key: string; name?: string });
        placed = true;
        return { ...group, data };
    });
    if (!placed && next[0] && Array.isArray(next[0].data)) {
        next[0].data.unshift(moved!);
    }
    return next;
};

/** 若列表中不存在指定组件，则追加到第一组（或新建一组） */
const ensure_module_item = (module_list: ModuleGroup[], item: { key: string; name: string }): ModuleGroup[] => {
    const exists = module_list.some((group) => Array.isArray(group.data) && group.data.some((d) => d.key === item.key));
    if (exists) {
        return module_list;
    }
    const next = cloneDeep(module_list);
    if (next.length > 0 && Array.isArray(next[0].data)) {
        next[0].data.unshift(item);
        return next;
    }
    return [{ key: 'extra', name: '扩展组件', data: [item] }, ...next];
};
