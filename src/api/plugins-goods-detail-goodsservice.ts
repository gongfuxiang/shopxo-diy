import api_request from '@/utils/api-request';

class PluginsGoodsDetailGoodsserviceAPI {
    /** 自动读取已启用的商品服务 */
    static getAutoList(data: any) {
        return api_request({
            url: `plugins/index/pluginsname/goodsservice/pluginscontrol/diyapi/pluginsaction/goodsservicedata`,
            method: 'post',
            data,
        });
    }
}

export default PluginsGoodsDetailGoodsserviceAPI;
