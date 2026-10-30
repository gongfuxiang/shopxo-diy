import { cloneDeep } from 'lodash';

/** 专用 DIY 页类型：个人中心 / 商品详情 */
export type PageDiyType = 'user-center' | 'goods-detail';

export type PageDiyUrlKeys = {
    title: string;
    /**
     * 不填则读写首页装修接口（diy_detail_url / diy_save_url），靠地址里的 id 定位记录。
     * 只有像底部菜单那样单独接口的页面才填写，对应 init 下发的 config 字段名。
     */
    dataUrlKey?: string;
    saveUrlKey?: string;
    /** init 若单独下发则优先用；否则从系统 module_list 按白名单过滤 */
    moduleListKey: 'user_center_module_list' | 'goods_detail_module_list';
    /** 从系统 module_list 分配给本页的组件 key */
    moduleKeys: string[];
};

/**
 * 公共组件来自 init 的 module_list，商品详情专属组件来自 goods_detail_module_list。
 * 插件组件由插件在 plugins_service_diyapi_init_data 里写入对应列表。
 */
export const PAGE_DIY_MAP: Record<PageDiyType, PageDiyUrlKeys> = {
    'user-center': {
        title: '个人中心',
        moduleListKey: 'user_center_module_list',
        moduleKeys: [
            'user-info',
            'plugins-vip-open',
            'service-nav',
            'user-order-nav',
            'plugins-realstore-order-nav',
            'line-nav',
            'plugins-signin',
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
        moduleListKey: 'goods_detail_module_list',
        moduleKeys: [
            'notice',
            'title',
            'carousel',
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
            'user-info',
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

/** 把专属列表按分组并进已有列表。同 key 不重复，新组件排在该组前面 */
const merge_module_groups = (base: ModuleGroup[], extra: ModuleGroup[]): ModuleGroup[] => {
    const list = cloneDeep(base);
    extra.forEach((group) => {
        const items = (Array.isArray(group.data) ? group.data : []).filter((item) => item && item.key);
        if (items.length === 0) {
            return;
        }
        const index = list.findIndex((g) => (group.key && g.key === group.key) || (group.name && g.name === group.name));
        if (index < 0) {
            const base_index = list.findIndex((g) => g.key === 'base');
            const insert_at = group.key === 'plugins' && base_index >= 0 ? base_index + 1 : list.length;
            list.splice(insert_at, 0, { key: group.key, name: group.name, data: cloneDeep(items) });
            return;
        }
        const data = Array.isArray(list[index].data) ? list[index].data : [];
        const seen = new Set(data.map((item) => item.key));
        const adding = items.filter((item) => !seen.has(item.key));
        list[index] = { ...list[index], data: [...cloneDeep(adding), ...data] };
    });
    return list;
};

/**
 * 解析专用页左侧组件库。
 * 公共组件从 module_list 按白名单取；商品详情再并入后端下发的专属列表。
 */
export const resolve_page_module_list = (
    page_type: PageDiyType,
    common: Record<string, any>,
): ModuleGroup[] => {
    const meta = PAGE_DIY_MAP[page_type];
    const dedicated = common?.[meta.moduleListKey];
    if (page_type !== 'goods-detail' && Array.isArray(dedicated) && dedicated.length > 0) {
        return decorate_common_module_list(cloneDeep(dedicated));
    }
    let list = filter_module_list_by_keys(common?.module_list || [], meta.moduleKeys);
    if (page_type === 'goods-detail') {
        list = remap_goods_detail_keys(list);
        if (Array.isArray(dedicated) && dedicated.length > 0) {
            list = merge_module_groups(list, remap_goods_detail_keys(cloneDeep(dedicated)));
        }
    }
    return decorate_common_module_list(list);
};

/** 个人中心模块旧 key，侧栏和已保存数据都换成现行标识 */
export const USER_CENTER_KEY_ALIAS: Record<string, string> = {
    'sign-in': 'plugins-signin',
    'store-order-nav': 'plugins-realstore-order-nav',
    'my-service': 'service-nav',
};

/**
 * 旧标识换成现行标识。
 * 超级会员开通是公共组件（init module_list / 插件 hooks），侧栏统一补进「插件」分组。
 */
export const decorate_common_module_list = (module_list: ModuleGroup[]): ModuleGroup[] => {
    let list = remap_user_center_keys(module_list || []);
    list = ensure_module_item(list, { key: 'plugins-vip-open', name: '超级会员开通' });
    list = rename_module_item(list, [{ key: 'plugins-vip-open', name: '超级会员开通' }]);
    list = move_modules_to_group(list, ['plugins-vip-open'], 'plugins', '插件');
    return list;
};

/** 侧栏没有该组件时补上（默认放进第一组最前，再由 move 归到正确分组） */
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

const rename_module_item = (
    module_list: ModuleGroup[],
    items: Array<{ key: string; name: string }>,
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

/** 把指定组件挪进目标分组，按 keys 顺序排在该组最前 */
const move_modules_to_group = (
    module_list: ModuleGroup[],
    keys: string[],
    group_key: string,
    group_name: string,
): ModuleGroup[] => {
    const wanted = new Set(keys);
    const picked = new Map<string, { key: string; name?: string; [k: string]: any }>();
    const stripped = module_list.map((group) => {
        if (!Array.isArray(group.data)) {
            return group;
        }
        const data = group.data.filter((item) => {
            if (!wanted.has(item.key)) {
                return true;
            }
            if (!picked.has(item.key)) {
                picked.set(item.key, item);
            }
            return false;
        });
        return { ...group, data };
    });
    const ordered = keys.map((key) => picked.get(key)).filter(Boolean) as Array<{ key: string; name?: string }>;
    if (ordered.length === 0) {
        return module_list;
    }
    const cleaned = stripped.filter((group) => !Array.isArray(group.data) || group.data.length > 0 || group.key === group_key);
    const index = cleaned.findIndex((group) => group.key === group_key || group.name === group_name);
    if (index < 0) {
        const base_index = cleaned.findIndex((g) => g.key === 'base');
        const insert_at = base_index >= 0 ? base_index + 1 : cleaned.length;
        cleaned.splice(insert_at, 0, { key: group_key, name: group_name, data: ordered });
        return cleaned;
    }
    const data = Array.isArray(cleaned[index].data) ? cleaned[index].data : [];
    cleaned[index] = { ...cleaned[index], data: [...ordered, ...data] };
    return cleaned;
};

const remap_user_center_keys = (module_list: ModuleGroup[]): ModuleGroup[] => {
    const seen = new Set<string>();
    return module_list.map((group) => {
        if (!Array.isArray(group.data)) {
            return group;
        }
        const data = group.data.flatMap((d) => {
            const key = USER_CENTER_KEY_ALIAS[d.key] || d.key;
            if (seen.has(key)) {
                return [];
            }
            seen.add(key);
            return [key === d.key ? d : { ...d, key }];
        });
        return { ...group, data };
    });
};

/** 商品详情模块旧 key，加载时换成现行标识 */
const GOODS_DETAIL_KEY_ALIAS: Record<string, string> = {
    'goods-hero': 'goods-detail-photo',
    'goods-photo': 'goods-detail-photo',
    'goods-sku': 'goods-detail-spec',
    'goods-spec': 'goods-detail-spec',
    'goods-price': 'goods-detail-base',
    'goods-base': 'goods-detail-base',
    'goods-intro': 'goods-detail-detail',
    'goods-detail': 'goods-detail-detail',
    'goods-qa': 'plugins-goods-detail-ask',
    'plugins-goods-ask': 'plugins-goods-detail-ask',
    'goods-service': 'goods-detail-params',
    'goods-params': 'goods-detail-params',
    'goods-comment': 'goods-detail-comment',
    'plugins-goods-detali-distribution': 'plugins-goods-detail-distribution',
    'plugins-goods-distribution': 'plugins-goods-detail-distribution',
    'goods-wholesale': 'plugins-goods-detail-wholesale',
    'plugins-goods-wholesale': 'plugins-goods-detail-wholesale',
    'wholesale-rules': 'plugins-goods-detail-wholesale',
    'goods-info': 'goods-detail-info',
    'plugins-goods-detail-coupon': 'goods-detail-discount-info',
    shop: 'plugins-goods-detail-shop',
    realstore: 'plugins-goods-detail-realstore',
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

