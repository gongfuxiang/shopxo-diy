<template>
    <div v-loading.fullscreen.lock="loading" class="app-wrapper no-copy" element-loading-background="rgba(255,255,255,1)" element-loading-custom-class="loading-custom">
        <template v-if="!loading_content">
            <template v-if="!is_empty">
                <navbar v-model="form.model" :save-disabled="save_disabled" @preview="preview_event" @save="save_event" @save-close="save_close_event" />
                <div class="app-wrapper-content flex-row">
                    <app-main
                        :diy-data="form.diy_data"
                        :tabs-data="form.tabs_data"
                        :header="form.header"
                        :footer="form.footer"
                        :module-list="page_module_list"
                        @right-update="right_update"
                        @import="noop_import"
                        @export="noop_export"
                        @clear="clear_data_event"
                    ></app-main>
                    <settings :key="key" :value="diy_data_item"></settings>
                </div>
            </template>
            <template v-else>
                <no-data height="100vh" img-width="260px" size="16px" :text="empty_data"></no-data>
            </template>
        </template>
        <preview v-model="preview_dialog" :data-id="diy_id"></preview>
    </div>
</template>

<script setup lang="ts">
import { is_obj, set_cookie, get_cookie, get_math, convert_strings_to_numbers } from '@/utils';
import { Settings, AppMain, Navbar } from '@/views/layout/components/index';
import defaultSettings from '@/views/layout/components/main/index';
import defaultConfigConst from '@/config/const/index';
import { cloneDeep, isEmpty, omit } from 'lodash';
import { headerAndFooter, diyConfig } from '@/api/diy';
import CommonAPI from '@/api/common';
import { commonStore } from '@/store';
import { magic_config } from '@/config/const/tabs-magic';
import { normalize_header_icon_styles } from '@/config/const/header-nav';
import { get_business, get_id, get_type } from '@/utils/common';
import { PAGE_DIY_MAP, resolve_page_diy_type, resolve_page_module_list, USER_CENTER_KEY_ALIAS, type PageDiyType } from './types';
import { useRoute } from 'vue-router';

const common_store = commonStore();
const route = useRoute();
const page_type = computed<PageDiyType>(() => resolve_page_diy_type(route.meta.pageType));
const page_meta = computed(() => PAGE_DIY_MAP[page_type.value]);
/** 商品详情用全部公共组件加专属组件；个人中心按白名单 */
const page_module_list = computed(() => resolve_page_module_list(page_type.value, common_store.common as any));

interface diy_data_item {
    id: string;
    model: {
        logo: string;
        name: string;
        is_enable: string;
        describe: string;
    };
    header: headerAndFooter;
    footer: headerAndFooter;
    tabs_data: Array<any>;
    diy_data: Array<any>;
}

const create_footer = (type: PageDiyType): headerAndFooter => {
    if (type === 'goods-detail') {
        return {
            name: '购买导航',
            show_tabs: '0',
            key: 'goods-detail-buy-nav',
            com_data: (() => {
                const data = cloneDeep(defaultSettings.goods_detail_buy_nav) as any;
                if (data?.content && (data.content.nav_mode == null || data.content.nav_mode === '')) {
                    data.content.nav_mode = '0';
                }
                return data;
            })(),
        };
    }
    // 个人中心：关闭底栏（仅占位，画布不渲染）
    return {
        name: '底部导航',
        show_tabs: '0',
        key: 'footer-nav',
        com_data: cloneDeep(defaultSettings.footer_nav),
    };
};

const create_temp_form = (title: string, type: PageDiyType = page_type.value): diy_data_item => {
    const header_data = cloneDeep(defaultSettings.header_nav) as any;
    if (type === 'user-center' || type === 'goods-detail') {
        if (header_data?.content) {
            header_data.content.bottom_navigation_show = '0';
        }
    }
    return {
        id: '',
        model: {
            logo: '',
            name: title,
            is_enable: '1',
            describe: '',
        },
        header: {
            name: '页面设置',
            show_tabs: '1',
            key: 'page-settings',
            com_data: header_data,
        },
        footer: create_footer(type),
        tabs_data: [],
        diy_data: [],
    };
};

const temp_form = ref<diy_data_item>(create_temp_form(page_meta.value.title));
const form = ref<diy_data_item>(cloneDeep(temp_form.value));
const diy_data_item = ref<any>({});
const key = ref('');
const is_empty = ref(false);
const empty_data = ref('编辑数据有误');
const loading = ref(true);
const loading_content = ref(true);
const save_disabled = ref(false);
const preview_dialog = ref(false);
const diy_id = ref('');
const token = ref('');

const right_update = (item: any, diy: any, header: headerAndFooter, footer: headerAndFooter, tabs_data: any) => {
    diy_data_item.value = item;
    form.value.diy_data = diy;
    form.value.header = header;
    form.value.footer = footer;
    form.value.tabs_data = tabs_data;
    key.value = Math.random().toString(36).substring(2);
};

const clear_data_event = () => {
    const new_tem_form = cloneDeep(temp_form.value);
    form.value.header.show_tabs = '1';
    form.value.footer.show_tabs = '0';
    form.value.header.com_data = new_tem_form.header.com_data;
    form.value.footer.com_data = new_tem_form.footer.com_data;
    form.value.tabs_data = [];
    form.value.diy_data = [];
    common_store.set_is_immersion_model(false);
    common_store.set_is_general_safe_distance(false);
    diy_data_item.value = form.value.header;
};

/** 专用页暂不开放模版导入/导出 */
const noop_import = () => {
    ElMessage.warning('当前页面暂不支持导入');
};
const noop_export = () => {
    ElMessage.warning('当前页面暂不支持导出');
};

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
};

const data_merge = (list: any[]) => {
    (list || []).forEach((item: any) => {
        if (item?.key && GOODS_DETAIL_KEY_ALIAS[item.key]) {
            item.key = GOODS_DETAIL_KEY_ALIAS[item.key];
        } else if (item?.key && USER_CENTER_KEY_ALIAS[item.key]) {
            item.key = USER_CENTER_KEY_ALIAS[item.key];
        }
        item.com_data = default_merge(item.com_data, item.key);
    });
    return list || [];
};

const default_merge = (data: any, key_name: string) => {
    const defaults = (defaultSettings as any)[key_name.replace(/-/g, '_')];
    if (!defaults) {
        return data || {};
    }
    if (!data) {
        return cloneDeep(defaults);
    }
    if (data.style) {
        data.style = Object.assign({}, cloneDeep(defaults.style), data.style);
        if (key_name == 'header_nav' && !isEmpty(data.style.position_color)) {
            data.style.location_color = data.style.position_color;
        }
        if (key_name == 'header_nav') {
            normalize_header_icon_styles(data.style);
        }
    } else {
        data.style = cloneDeep(defaults.style);
    }
    if (!isEmpty(data.style?.common_style)) {
        data.style.common_style = Object.assign({}, cloneDeep(defaultConfigConst), data.style.common_style);
        data.style.common_style = convert_strings_to_numbers(data.style.common_style);
    }
    if (data.content) {
        data.content = Object.assign({}, cloneDeep(defaults.content), data.content);
    } else {
        data.content = cloneDeep(defaults.content);
    }
    if (key_name == 'tabs-magic') {
        if (data.content.home_data) {
            data.content.home_data = Object.assign({}, magic_config, data.content.home_data);
        }
        if (data.content.tabs_list?.length > 0) {
            data.content.tabs_list = data.content.tabs_list.map((item: any) => Object.assign({}, magic_config, item));
        }
    }
    return data;
};

const apply_loaded_config = (raw: any): diy_data_item | null => {
    const title = page_meta.value.title;
    let config: diyConfig | null = null;
    let model = {
        logo: '',
        name: title,
        is_enable: '1',
        describe: '',
    };
    let id = '';

    if (!raw) {
        return null;
    }

    // DIY 详情结构：{ id, name, logo, config }
    if (raw.config !== undefined) {
        id = raw.id || '';
        model = {
            logo: raw.logo || '',
            name: raw.name || title,
            is_enable: (raw.is_enable ?? '1').toString(),
            describe: raw.describe || '',
        };
        if (raw.config === '' || raw.config == null) {
            return null;
        }
        try {
            config = is_obj(raw.config) ? raw.config : JSON.parse(raw.config as string);
        } catch (e) {
            return null;
        }
    } else if (raw.header || raw.diy_data) {
        // 直接是 { header, footer, diy_data, tabs_data }
        config = raw as diyConfig;
    } else if (raw.data) {
        return apply_loaded_config(raw.data);
    }

    if (!config?.header) {
        return null;
    }

    const header = {
        ...config.header,
        com_data: default_merge(config.header.com_data, 'header_nav'),
    };
    // 个人中心强制关闭系统底部导航；商品详情使用专用底部菜单
    if (page_type.value === 'user-center' || page_type.value === 'goods-detail') {
        if (header.com_data?.content) {
            header.com_data.content.bottom_navigation_show = '0';
        }
    }
    const footer_default = create_footer(page_type.value);
    const raw_footer = config.footer || footer_default;
    const footer_key =
        page_type.value === 'goods-detail'
            ? 'goods-detail-buy-nav'
            : raw_footer.key === 'goods-bottom-nav' || raw_footer.key === 'goods-detail-buy-nav'
              ? 'footer-nav'
              : raw_footer.key || 'footer-nav';
    const footer = {
        ...footer_default,
        ...raw_footer,
        name: page_type.value === 'goods-detail' ? '购买导航' : raw_footer.name || '底部导航',
        key: footer_key,
        com_data: default_merge(
            raw_footer.com_data,
            footer_key === 'goods-detail-buy-nav' ? 'goods_detail_buy_nav' : 'footer_nav'
        ),
    };

    return {
        id,
        model,
        header,
        footer,
        tabs_data: data_merge(config.tabs_data || []),
        diy_data: data_merge(config.diy_data || []),
    } as diy_data_item;
};

const loading_event = () => {
    loading_content.value = false;
    setTimeout(() => {
        loading.value = false;
    }, 1000);
};

const is_dev = import.meta.env.VITE_APP_BASE_API == '/dev-admin';

/** 页面在 PAGE_DIY_MAP 里写了 key，且 init 下发了地址，才算专用接口。没写就用首页装修接口 */
const config_url = (key?: string) => (key ? common_store.common.config[key] || '' : '');
const dedicated_data_url = () => config_url(page_meta.value.dataUrlKey);
const dedicated_save_url = () => config_url(page_meta.value.saveUrlKey);
const get_data_url = () => dedicated_data_url() || common_store.common.config.diy_detail_url || '';
const get_save_url = () => dedicated_save_url() || common_store.common.config.diy_save_url || '';
const uses_diy_record_save = () => !dedicated_save_url();

const record_id = () => String(form.value?.id || get_id() || '');

const fill_form = (parsed: diy_data_item | null, fallback_id = '') => {
    if (parsed) {
        if (fallback_id && !parsed.id) {
            parsed.id = fallback_id;
        }
        if (parsed.header.com_data?.style?.immersive_style === '1') {
            common_store.set_is_immersion_model(true);
            if (parsed.header.com_data.style.general_safe_distance_value == '1') {
                common_store.set_is_general_safe_distance(true);
            }
        }
        form.value = parsed;
        diy_data_item.value = parsed.header;
    } else {
        form.value = cloneDeep(temp_form.value);
        if (fallback_id) {
            form.value.id = fallback_id;
        }
        diy_data_item.value = form.value.header;
    }
    key.value = get_math();
    loading_event();
};

const init = () => {
    temp_form.value = create_temp_form(page_meta.value.title);
    const data_url = get_data_url();
    if (!data_url) {
        is_empty.value = true;
        empty_data.value = '接口未配置';
        loading_event();
        return;
    }

    const homepage = !dedicated_data_url();
    const id = get_id();
    if (homepage && !id) {
        if (is_dev) {
            fill_form(null);
            return;
        }
        is_empty.value = true;
        empty_data.value = '没有数据ID';
        loading_event();
        return;
    }

    const params = homepage ? { id } : { business: get_business(), id };
    CommonAPI.getDynamicApi(data_url, params)
        .then((res: any) => {
            const parsed = apply_loaded_config(res?.data);
            if (parsed) {
                fill_form(parsed, id);
                return;
            }
            if (page_type.value === 'goods-detail' || (is_dev && !id)) {
                fill_form(null, id);
                return;
            }
            is_empty.value = true;
            empty_data.value = '编辑数据有误';
            loading_event();
        })
        .catch((err: any) => {
            if (is_dev) {
                fill_form(null, id);
                return;
            }
            is_empty.value = true;
            empty_data.value = err || '编辑数据有误';
            loading_event();
        });
};

const common_init = async () => {
    if (get_cookie('attachment_host') || get_cookie('attachment_host') !== 'null' || get_cookie('attachment_host') !== null) {
        CommonAPI.getInit().then((res: any) => {
            common_store.set_common(res.data);
            set_cookie('attachment_host', res.data.config.attachment_host);
            init();
        });
    } else if (localStorage.getItem('diy_init_common')) {
        const data = JSON.parse(localStorage.getItem('diy_init_common') || '');
        common_store.set_common(data);
        localStorage.removeItem('diy_init_common');
        init();
    }
    if (is_dev) {
        const temp_data = await import(import.meta.env.VITE_APP_BASE_API == '/dev-admin' ? '../../../temp.d.ts' : '../../../temp_pro.d.ts');
        token.value = '&token=' + temp_data.default.temp_token;
    } else {
        const cookie = get_type() == 'shop' ? get_cookie('user_info') : get_cookie('admin_info');
        if (cookie && cookie !== null && cookie !== 'null') {
            token.value = '&token=' + JSON.parse(cookie).token;
        }
    }
};

onMounted(() => {
    common_init();
});

const preview_event = () => {
    const url = common_store.common.config.preview_url;
    if (isEmpty(url)) {
        ElMessage.error('请先配置预览地址');
        return;
    }
    save_disabled.value = true;
    do_save(false, true);
};

const save_event = () => {
    save_disabled.value = true;
    do_save(false, false);
};

const save_close_event = () => {
    save_disabled.value = true;
    do_save(true, false);
};

const do_save = (close = false, is_preview = false) => {
    const save_url = get_save_url();
    if (!save_url) {
        ElMessage.error('保存接口未配置');
        save_disabled.value = false;
        return;
    }

    ElMessage({
        message: '保存中',
        type: 'success',
        duration: 0,
        icon: 'Loading',
        customClass: 'message-box-custom',
    });

    const clone_form = cloneDeep(form.value);
    (clone_form.diy_data || []).forEach((item: any) => {
        if (item && item.key === 'plugins-goods-detail-goodsservice' && item.com_data && item.com_data.content) {
            item.com_data.content.data_auto_list = [];
        }
    });
    clone_form.header.show_tabs = '1';
    clone_form.header.com_data.style = omit(cloneDeep(clone_form.header.com_data.style), ['position_color']);
    clone_form.footer.show_tabs = '0';
    clone_form.tabs_data = (clone_form.tabs_data || []).map((item: any) => ({ ...item, show_tabs: '0' }));

    const id = record_id();
    const payload = uses_diy_record_save()
        ? {
              id,
              logo: clone_form.model.logo,
              name: clone_form.model.name,
              is_enable: clone_form.model.is_enable,
              describe: clone_form.model.describe,
              config: JSON.stringify({
                  header: clone_form.header,
                  footer: clone_form.footer,
                  diy_data: clone_form.diy_data,
                  tabs_data: clone_form.tabs_data,
              }),
          }
        : {
              id,
              business: get_business(),
              config: {
                  header: clone_form.header,
                  footer: clone_form.footer,
                  diy_data: clone_form.diy_data,
                  tabs_data: clone_form.tabs_data,
              },
              name: clone_form.model.name,
              logo: clone_form.model.logo,
              describe: clone_form.model.describe,
              is_enable: clone_form.model.is_enable,
              page_type: page_type.value,
          };

    CommonAPI.getDynamicApi(save_url, payload)
        .then((res: any) => {
            ElMessage.closeAll();
            if (!is_preview) {
                ElMessage.success('保存成功');
            }
            const saved = res?.data;
            const saved_id = saved && typeof saved === 'object' ? saved.id : saved;
            if (saved_id != null && saved_id !== '') {
                diy_id.value = String(saved_id);
                form.value.id = String(saved_id);
                if (uses_diy_record_save()) {
                    const next_hash = `#/${page_type.value}?id=${saved_id}`;
                    if (location.hash !== next_hash) {
                        history.replaceState({}, '', `${location.pathname}${location.search}${next_hash}`);
                    }
                }
            }
            if (is_preview) {
                preview_dialog.value = true;
            }
            if (close) {
                window.parent.postMessage({ type: 'close' }, '*');
            }
            setTimeout(() => {
                save_disabled.value = false;
            }, 500);
        })
        .catch((err: any) => {
            ElMessage.closeAll();
            if (err != 'canceled' && err != 'login_failure') {
                ElMessage.error(err || '保存失败');
            }
            save_disabled.value = false;
        });
};
</script>

<style scoped lang="scss">
.app-wrapper {
    background-color: #f0f2f5;
    .app-wrapper-content {
        height: calc(100vh - 6rem);
    }
}
.no-copy {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    -khtml-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
}
</style>
