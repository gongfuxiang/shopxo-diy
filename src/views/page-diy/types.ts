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
            'plugins-user-vip',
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
        dataUrlKey: 'app_goods_detail_data_url',
        saveUrlKey: 'app_goods_detail_save_url',
        moduleListKey: 'goods_detail_module_list',
        moduleKeys: [
            'notice',
            'title',
            'carousel',
            'goods-detail-photo',
            'goods-detail-info',
            'plugins-goods-detail-wholesale',
            'goods-detail-spec',
            'goods-detail-base',
            'plugins-goods-detail-vip',
            'plugins-goods-detail-distribution',
            'goods-detail-params',
            'goods-detail-comment',
            'plugins-goods-detail-goodsservice',
            'goods-detail-discount-info',
            'plugins-goods-detail-ask',
            'plugins-goods-detail-shop',
            'plugins-goods-detail-realstore',
            'goods-detail-detail',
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
 * 3. 各页都补上全局组件（签到、横向导航等）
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
    if (page_type === 'goods-detail') {
        list = remap_goods_detail_keys(list);
        list = ensure_module_item(list, { key: 'goods-detail-photo', name: '商品相册' });
        list = ensure_module_item(list, { key: 'goods-detail-info', name: '商品信息' });
        list = ensure_module_item(list, { key: 'plugins-goods-detail-wholesale', name: '批发价格' });
        list = ensure_module_item(list, { key: 'goods-detail-spec', name: '商品规格' });
        list = ensure_module_item(list, { key: 'goods-detail-base', name: '商品基础' });
        list = ensure_module_item(list, { key: 'plugins-goods-detail-vip', name: '超级会员提示' });
        list = ensure_module_item(list, { key: 'plugins-goods-detail-distribution', name: '分销提示' });
        list = ensure_module_item(list, { key: 'goods-detail-params', name: '商品参数' });
        list = ensure_module_item(list, { key: 'goods-detail-comment', name: '商品评价' });
        list = ensure_module_item(list, { key: 'plugins-goods-detail-goodsservice', name: '商品服务' });
        list = ensure_module_item(list, { key: 'goods-detail-discount-info', name: '优惠信息' });
        list = ensure_module_item(list, { key: 'plugins-goods-detail-ask', name: '问答' });
        list = ensure_module_item(list, { key: 'plugins-goods-detail-shop', name: '多商户店铺' });
        list = ensure_module_item(list, { key: 'plugins-goods-detail-realstore', name: '多门店店铺' });
        list = ensure_module_item(list, { key: 'goods-detail-detail', name: '商品介绍' });
        // 统一侧栏展示名（覆盖后端旧名）
        list = rename_module_item(list, [
            { key: 'goods-detail-photo', name: '商品相册' },
            { key: 'goods-detail-info', name: '商品信息' },
            { key: 'plugins-goods-detail-wholesale', name: '批发价格' },
            { key: 'goods-detail-spec', name: '商品规格' },
            { key: 'goods-detail-base', name: '商品基础' },
            { key: 'plugins-goods-detail-vip', name: '超级会员提示' },
            { key: 'plugins-goods-detail-distribution', name: '分销提示' },
            { key: 'goods-detail-params', name: '商品参数' },
            { key: 'goods-detail-detail', name: '商品介绍' },
            { key: 'plugins-goods-detail-goodsservice', name: '商品服务' },
            { key: 'goods-detail-discount-info', name: '优惠信息' },
            { key: 'plugins-goods-detail-ask', name: '问答' },
            { key: 'plugins-goods-detail-shop', name: '多商户店铺' },
            { key: 'plugins-goods-detail-realstore', name: '多门店店铺' },
        ]);
        list = move_modules_to_group(list, GOODS_DETAIL_PLUGIN_KEYS, 'plugins', '插件');
        list = append_module_to_group(list, 'goods-detail-discount-info', 'base', '基础组件');
    }
    return decorate_common_module_list(list);
};

/** 个人中心模块旧 key，侧栏和已保存数据都换成现行标识 */
export const USER_CENTER_KEY_ALIAS: Record<string, string> = {
    'sign-in': 'plugins-signin',
    'store-order-nav': 'plugins-realstore-order-nav',
    'my-service': 'service-nav',
    svip: 'plugins-user-vip',
};

/** 首页和各页通用：补上这些组件，签到、门店订单、超级会员开通进插件分组 */
export const decorate_common_module_list = (module_list: ModuleGroup[]): ModuleGroup[] => {
    const plugin_items = [
        { key: 'plugins-signin', name: '签到' },
        { key: 'plugins-realstore-order-nav', name: '门店订单' },
        { key: 'plugins-user-vip', name: '超级会员开通' },
    ];
    const base_items = [
        { key: 'service-nav', name: '服务导航' },
        { key: 'user-order-nav', name: '我的订单' },
        { key: 'line-nav', name: '横向导航' },
    ];
    let list = remap_user_center_keys(module_list || []);
    [...plugin_items, ...base_items].forEach((item) => {
        list = ensure_module_item(list, item);
    });
    list = rename_module_item(list, [
        { key: 'service-nav', name: '服务导航' },
        { key: 'plugins-user-vip', name: '超级会员开通' },
        { key: 'line-nav', name: '横向导航' },
    ]);
    list = move_modules_to_group(
        list,
        plugin_items.map((item) => item.key),
        'plugins',
        '插件'
    );
    base_items.forEach((item) => {
        list = append_module_to_group(list, item.key, 'base', '基础组件');
    });
    return list;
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
    'goods-tips': 'plugins-goods-detail-goodsservice',
    'plugins-goods-goodsservice': 'plugins-goods-detail-goodsservice',
    'goods-service': 'goods-detail-params',
    'goods-params': 'goods-detail-params',
    'goods-comment': 'goods-detail-comment',
    'paid-member': 'plugins-goods-detail-vip',
    'plugins-goods-vip': 'plugins-goods-detail-vip',
    'plugins-goods-detali-distribution': 'plugins-goods-detail-distribution',
    'plugins-goods-distribution': 'plugins-goods-detail-distribution',
    'goods-wholesale': 'plugins-goods-detail-wholesale',
    'plugins-goods-wholesale': 'plugins-goods-detail-wholesale',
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

/** 商品详情里属于插件的组件，固定进「插件」分组 */
const GOODS_DETAIL_PLUGIN_KEYS = [
    'plugins-goods-detail-ask',
    'plugins-goods-detail-goodsservice',
    'plugins-goods-detail-vip',
    'plugins-goods-detail-distribution',
    'plugins-goods-detail-wholesale',
    'plugins-goods-detail-shop',
    'plugins-goods-detail-realstore',
];

/** 把指定组件挪进目标分组，按 keys 顺序排在该组最前 */
const move_modules_to_group = (
    module_list: ModuleGroup[],
    keys: string[],
    group_key: string,
    group_name: string
): ModuleGroup[] => {
    const wanted = new Set(keys);
    const picked = new Map<string, { key: string; name?: string; [k: string]: any }>();
    const stripped = module_list
        .map((group) => {
            if (!Array.isArray(group.data)) {
                return group;
            }
            const data = group.data.filter((item) => {
                if (wanted.has(item.key) && !picked.has(item.key)) {
                    picked.set(item.key, item);
                    return false;
                }
                return true;
            });
            return { ...group, data };
        })
        .filter((group) => !Array.isArray(group.data) || group.data.length > 0);
    const ordered = keys.map((key) => picked.get(key)).filter((item): item is NonNullable<typeof item> => !!item);
    if (ordered.length === 0) {
        return module_list;
    }
    const index = stripped.findIndex((group) => group.key === group_key || group.name === group_name);
    if (index < 0) {
        return [...stripped, { key: group_key, name: group_name, data: ordered }];
    }
    const group = stripped[index];
    const data = Array.isArray(group.data) ? group.data : [];
    const next = stripped.slice();
    next[index] = { ...group, data: [...ordered, ...data] };
    return next;
};

/** 把单个组件放进目标分组末尾。已在该组则不动 */
const append_module_to_group = (
    module_list: ModuleGroup[],
    key: string,
    group_key: string,
    group_name: string
): ModuleGroup[] => {
    let found: { key: string; name?: string; [k: string]: any } | undefined;
    let already = false;
    const stripped = module_list
        .map((group) => {
            if (!Array.isArray(group.data)) {
                return group;
            }
            const in_target = group.key === group_key || group.name === group_name;
            const data = group.data.filter((item) => {
                if (item.key !== key) {
                    return true;
                }
                if (in_target) {
                    already = true;
                    return true;
                }
                if (!found) {
                    found = item;
                }
                return false;
            });
            return { ...group, data };
        })
        .filter((group) => !Array.isArray(group.data) || group.data.length > 0 || group.key === group_key || group.name === group_name);
    if (already || !found) {
        return module_list;
    }
    const index = stripped.findIndex((group) => group.key === group_key || group.name === group_name);
    if (index < 0) {
        return [...stripped, { key: group_key, name: group_name, data: [found] }];
    }
    const group = stripped[index];
    const data = Array.isArray(group.data) ? group.data : [];
    const next = stripped.slice();
    next[index] = { ...group, data: [...data, found] };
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
