import api_request from '@/utils/api-request';

class PluginsSnsAPI {
    /** 微社区自动数据 */
    static getAutoList(data: any) {
        return api_request({
            url: `plugins/index/pluginsname/sns/pluginscontrol/diysns/pluginsaction/automomentlist.html`,
            method: 'post',
            data,
        });
    }
}

export default PluginsSnsAPI;

// 分类树结构
export interface Tree {
    /** 主键 */
    id: string;
}
