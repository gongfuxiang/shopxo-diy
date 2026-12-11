import { commonStore } from '@/store/modules/common';

/**
 * 登录失效跳转：优先 DIY 初始化 config.login_url/logout_url，再兼容接口 data
 */
export const get_login_failure_jump = (data?: any): string => {
    try {
        const config = commonStore().common?.config || {};
        if (config.login_url) {
            return config.login_url;
        }
        if (config.logout_url) {
            return config.logout_url;
        }
    } catch (e) {}
    if (data && typeof data === 'object') {
        return data.login || data.logout || '';
    }
    return typeof data === 'string' ? data : '';
};
