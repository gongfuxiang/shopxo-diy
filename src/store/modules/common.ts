import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
export const commonStore = defineStore('common', () => {
    // 链接是否需要调接口判断
    const is_common_api = ref(false);
    const is_immersion_model = ref(false);
    const is_general_safe_distance = ref(false);
    const is_tabs_0_up = ref(false);
    const header_height = ref(0);
    /** 头部实际占位高度。顶部背景为透明时为 0，屏幕高度比例不再扣减 */
    const header_occupy_height = ref(90);
    const common = ref({
        article_category: [] as any[], //---- 文章分类
        blog_category: [] as any[], //---- 文章分类
        attachment_category: [] as any[], //---- 附件分类
        brand_category: [] as any[], //---- 品牌分类
        brand_list: [] as any[], //---- 品牌列表
        goods_category: [] as any[], //---- 商品分类
        module_list: [] as any[], //---- 模块列表（首页 DIY）
        user_center_module_list: [] as any[], //---- 个人中心 DIY 左侧组件
        goods_detail_module_list: [] as any[], //---- 商品详情 DIY 左侧组件
        page_link_list: [] as any[], //---- 页面链接
        user_info_stats: [] as any[], //---- 用户信息统计项（钱包、优惠券等插件挂上）
        plugins: {} as any, //---- 插件
        article_order_by_type_list: [] as any[], //---- 文章排序
        blog_order_by_type_list: [] as any[], //---- 文章排序
        goods_order_by_type_list: [] as any[],  //---- 商品排序
        data_order_by_rule_list: [] as any[],  //---- 数据排序
        brand_order_by_type_list: [] as any[],  //---- 品牌排序
        config: {
            common_amap_map_ak: '',
            common_amap_map_safety_ak: '',
            common_baidu_map_ak: '',
            common_map_type: '',
            common_tencent_map_ak: '',
            common_tianditu_map_ak: '',
            currency_symbol: '',
            attachment_host: '',
            store_diy_url: '',
            site_logo_app: '',
            site_logo_wap: '',
            site_logo: '',
            site_name: '',
            app_tabbar_data_url: '' as string, //获取tabbar列表
            app_tabbar_save_url: '' as string, //保存tabbar
            app_user_center_data_url: '' as string, //获取个人中心 DIY
            app_user_center_save_url: '' as string, //保存个人中心 DIY
            app_goods_detail_data_url: '' as string, //获取商品详情 DIY
            app_goods_detail_save_url: '' as string, //保存商品详情 DIY
            diy_detail_url: '' as string, //获取diy详情
            diy_download_url: '' as string, //diy导出
            diy_install_url: '' as string, //diy导入 -- 安装
            diy_market_url: '' as string, //diy导入--获取列表
            diy_save_url: '' as string, //diy导入--保存
            diy_upload_url: '' as string, //diy导入
            login_url: '' as string, //登录失效跳转登录页
            logout_url: '' as string, //登录失效跳转退出页
            attachment_category_operate: {} as any, // 附件分类权限
            attachment_operate: {} as any, // 附件权限
            diy_config_operate: {} as any, //---- diy配置权限
        } as any, // 基础数据配置参数
        preview_url: '',
    });
    // 存储链接数据
    const set_common = (data: any) => {
        common.value = data;
        is_common_api.value = true;
    };
    // 如果为false 则转为true
    const set_is_common_api = (bool: boolean) => {
        is_common_api.value = bool;
    };

    const set_is_immersion_model = (bool: boolean) => {
        is_immersion_model.value = bool;
    };
    
    const set_is_general_safe_distance =  (bool: boolean) => {
        is_general_safe_distance.value = bool;
    };

    const set_is_tabs_0_up = (bool: boolean) => {
        is_tabs_0_up.value = bool;
    };

    const set_header_height = (height: number) => {
        header_height.value = height;
    };

    const set_header_occupy_height = (height: number) => {
        header_occupy_height.value = height;
    };

    return {
        common,
        is_common_api,
        is_immersion_model,
        is_tabs_0_up,
        header_height,
        header_occupy_height,
        is_general_safe_distance,
        set_common,
        set_is_common_api,
        set_is_immersion_model,
        set_is_general_safe_distance,
        set_is_tabs_0_up,
        set_header_height,
        set_header_occupy_height,
    };
});
