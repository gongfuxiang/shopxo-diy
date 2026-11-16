import defaultHeaderNav from '@/config/const/header-nav';
import defaultFooterNav from '@/config/const/footer-nav';
import defaultGoodsDetailBuyNav from '@/config/const/goods-detail-buy-nav';
import defaultVideo from '@/config/const/video';
import defaultUserInfo from '@/config/const/user-info';
import defaultPluginsVipOpen from '@/config/const/plugins-vip-open';
import defaultServiceNav from '@/config/const/service-nav';
import defaultUserOrderNav from '@/config/const/user-order-nav';
import defaultPluginsRealstoreOrderNav from '@/config/const/plugins-realstore-order-nav';
import defaultLineNav from '@/config/const/line-nav';
import defaultPluginsSignin from '@/config/const/plugins-signin';
import defaultGoodsDetailPhoto from '@/config/const/goods-detail-photo';
import defaultGoodsDetailInfo from '@/config/const/goods-detail-info';
import defaultPluginsGoodsDetailWholesale from '@/config/const/plugins-goods-detail-wholesale';
import defaultGoodsDetailSpec from '@/config/const/goods-detail-spec';
import defaultGoodsDetailBase from '@/config/const/goods-detail-base';
import defaultPluginsGoodsDetailVipTips from '@/config/const/plugins-goods-detail-vip-tips';
import defaultPluginsGoodsDetailDistribution from '@/config/const/plugins-goods-detail-distribution';
import defaultGoodsDetailParams from '@/config/const/goods-detail-params';
import defaultGoodsDetailComment from '@/config/const/goods-detail-comment';
import defaultPluginsGoodsDetailGoodsservice from '@/config/const/plugins-goods-detail-goodsservice';
import defaultGoodsDetailPanelTips from '@/config/const/goods-detail-panel-tips';
import defaultPluginsGoodsDetailIntellectstoolsBase from '@/config/const/plugins-goods-detail-intellectstools-base';
import defaultPluginsGoodsDetailIntellectstoolsBottom from '@/config/const/plugins-goods-detail-intellectstools-bottom';
import defaultGoodsDetailDiscountInfo from '@/config/const/goods-detail-discount-info';
import defaultPluginsGoodsDetailAsk from '@/config/const/plugins-goods-detail-ask';
import defaultPluginsGoodsDetailShop from '@/config/const/plugins-goods-detail-shop';
import defaultPluginsGoodsDetailRealstore from '@/config/const/plugins-goods-detail-realstore';
import defaultPluginsGoodsDetailBinding from '@/config/const/plugins-goods-detail-binding';
import defaultPluginsGoodsDetailBindingRelevant from '@/config/const/plugins-goods-detail-binding-relevant';
import defaultPluginsGoodsDetailSeckill from '@/config/const/plugins-goods-detail-seckill';
import defaultPluginsGoodsDetailPresale from '@/config/const/plugins-goods-detail-presale';
import defaultGoodsDetailDetail from '@/config/const/goods-detail-detail';
import defaultRowLine from '@/config/const/row-line';
import defaultSearch from '@/config/const/search';
import defaultNavGroup from '@/config/const/nav-group';
import defaultAuxiliaryBlank from '@/config/const/auxiliary-blank';
import defaultRichText from '@/config/const/rich-text';
import defaultArticleList from '@/config/const/article-list';
import defaultArticleTabs from '@/config/const/article-tabs';
import defaultBlogList from '@/config/const/blog-list';
import defaultBlogTabs from '@/config/const/blog-tabs';
import defaultCarousel from '@/config/const/carousel';
import defaultNotice from '@/config/const/notice';
import defaultTitle from '@/config/const/title';
import defaultFloatWindow from '@/config/const/float-window';
import defaultTabs from '@/config/const/tabs';
import defaultGoodsList from '@/config/const/goods-list';
import defaultGoodsTabs from '@/config/const/goods-tabs';
import defaultDataTabs from '@/config/const/data-tabs';
import defaultImgMagic from '@/config/const/img-magic';
import defaultHotZone from '@/config/const/hot-zone';
import defaultCustom from '@/config/const/custom';
import defaultDataMagic from '@/config/const/data-magic';
import defaultCoupon from '@/config/const/coupon';
import defaultSeckill from '@/config/const/seckill';
import defaultPluginsPresale from '@/config/const/plugins-presale';
import defaultTabsCarousel from '@/config/const/tabs-carousel';
import defaultRealstore from '@/config/const/realstore';
import defaultShop from '@/config/const/shop';
import defaultBinding from '@/config/const/binding';
import defaultSalerecords from '@/config/const/salerecords';
import defaultAsk from '@/config/const/ask';
import defaultAskTabs from '@/config/const/ask-tabs';
import defaultPluginsSns from '@/config/const/plugins-sns-list';
import defaultPluginsSnsTabs from '@/config/const/plugins-sns-tabs';
import defaultActivity from '@/config/const/activity';
import defaultGoodsMagic from '@/config/const/goods-magic';
import defaultTabsMagic from '@/config/const/tabs-magic';
import defaultPluginsVideo from '@/config/const/plugins-video-list';
import defaultPluginsVideoTabs from '@/config/const/plugins-video-tabs';
import defaultPluginsLive from '@/config/const/plugins-live-list';
import defaultPluginsLiveTabs from '@/config/const/plugins-live-tabs';
import defaultPluginsGroupbuy from '@/config/const/plugins-groupbuy-list';
import defaultPluginsGroupbuyTabs from '@/config/const/plugins-groupbuy-tabs';
import defaultPluginsBargain from '@/config/const/plugins-bargain-list';
import defaultPluginsBargainTabs from '@/config/const/plugins-bargain-tabs';

// 系统设置
interface DefaultSettings {
    header_nav: object;
    footer_nav: object;
    goods_detail_buy_nav: object;
    video: object;
    user_info: object;
    plugins_vip_open: object;
    service_nav: object;
    user_order_nav: object;
    plugins_realstore_order_nav: object;
    line_nav: object;
    plugins_signin: object;
    goods_detail_photo: object;
    goods_detail_info: object;
    plugins_goods_detail_wholesale: object;
    goods_detail_spec: object;
    goods_detail_base: object;
    plugins_goods_detail_vip_tips: object;
    plugins_goods_detail_distribution: object;
    goods_detail_params: object;
    goods_detail_comment: object;
    plugins_goods_detail_goodsservice: object;
    goods_detail_panel_tips: object;
    plugins_goods_detail_intellectstools_base: object;
    plugins_goods_detail_intellectstools_bottom: object;
    goods_detail_discount_info: object;
    plugins_goods_detail_ask: object;
    plugins_goods_detail_shop: object;
    plugins_goods_detail_realstore: object;
    plugins_goods_detail_binding: object;
    plugins_goods_detail_binding_relevant: object;
    plugins_goods_detail_seckill: object;
    plugins_goods_detail_presale: object;
    goods_detail_detail: object;
    article_list: object;
    article_tabs: object;
    blog: object;
    blog_tabs: object;
    plugins_video: object;
    plugins_video_tabs: object;
    plugins_live: object;
    plugins_live_tabs: object;
    plugins_groupbuy: object;
    plugins_groupbuy_tabs: object;
    plugins_bargain: object;
    plugins_bargain_tabs: object;
    row_line: object;
    auxiliary_blank: object;
    rich_text: object;
    search: object;
    nav_group: object;
    carousel: object;
    notice: object;
    title: object;
    float_window: object;
    tabs: object;
    goods_list: object;
    goods_tabs: object;
    data_tabs: object;
    img_magic: object;
    data_magic: object;
    hot_zone: object;
    custom: object;
    coupon: object;
    seckill: object;
    tabs_carousel: object;
    realstore: object;
    shop: object;
    binding: object;
    salerecords: object;
    ask: object;
    ask_tabs: object;
    plugins_sns: object;
    plugins_sns_tabs: object;
    activity: object;
    goods_magic: object;
    tabs_magic: object;
    plugins_presale: object;
}

const defaultSettings: DefaultSettings = {
    header_nav: defaultHeaderNav,
    footer_nav: defaultFooterNav,
    goods_detail_buy_nav: defaultGoodsDetailBuyNav,
    video: defaultVideo,
    user_info: defaultUserInfo,
    plugins_vip_open: defaultPluginsVipOpen,
    service_nav: defaultServiceNav,
    user_order_nav: defaultUserOrderNav,
    plugins_realstore_order_nav: defaultPluginsRealstoreOrderNav,
    line_nav: defaultLineNav,
    plugins_signin: defaultPluginsSignin,
    goods_detail_photo: defaultGoodsDetailPhoto,
    goods_detail_info: defaultGoodsDetailInfo,
    plugins_goods_detail_wholesale: defaultPluginsGoodsDetailWholesale,
    goods_detail_spec: defaultGoodsDetailSpec,
    goods_detail_base: defaultGoodsDetailBase,
    plugins_goods_detail_vip_tips: defaultPluginsGoodsDetailVipTips,
    plugins_goods_detail_distribution: defaultPluginsGoodsDetailDistribution,
    goods_detail_params: defaultGoodsDetailParams,
    goods_detail_comment: defaultGoodsDetailComment,
    plugins_goods_detail_goodsservice: defaultPluginsGoodsDetailGoodsservice,
    goods_detail_panel_tips: defaultGoodsDetailPanelTips,
    plugins_goods_detail_intellectstools_base: defaultPluginsGoodsDetailIntellectstoolsBase,
    plugins_goods_detail_intellectstools_bottom: defaultPluginsGoodsDetailIntellectstoolsBottom,
    goods_detail_discount_info: defaultGoodsDetailDiscountInfo,
    plugins_goods_detail_ask: defaultPluginsGoodsDetailAsk,
    plugins_goods_detail_shop: defaultPluginsGoodsDetailShop,
    plugins_goods_detail_realstore: defaultPluginsGoodsDetailRealstore,
    plugins_goods_detail_binding: defaultPluginsGoodsDetailBinding,
    plugins_goods_detail_binding_relevant: defaultPluginsGoodsDetailBindingRelevant,
    plugins_goods_detail_seckill: defaultPluginsGoodsDetailSeckill,
    plugins_goods_detail_presale: defaultPluginsGoodsDetailPresale,
    goods_detail_detail: defaultGoodsDetailDetail,
    article_list: defaultArticleList,
    article_tabs: defaultArticleTabs,
    blog: defaultBlogList,
    blog_tabs: defaultBlogTabs,
    plugins_video: defaultPluginsVideo,
    plugins_video_tabs: defaultPluginsVideoTabs,
    plugins_live: defaultPluginsLive,
    plugins_live_tabs: defaultPluginsLiveTabs,
    plugins_groupbuy: defaultPluginsGroupbuy,
    plugins_groupbuy_tabs: defaultPluginsGroupbuyTabs,
    plugins_bargain: defaultPluginsBargain,
    plugins_bargain_tabs: defaultPluginsBargainTabs,
    row_line: defaultRowLine,
    auxiliary_blank: defaultAuxiliaryBlank,
    rich_text: defaultRichText,
    search: defaultSearch,
    nav_group: defaultNavGroup,
    carousel: defaultCarousel,
    notice: defaultNotice,
    title: defaultTitle,
    float_window: defaultFloatWindow,
    tabs: defaultTabs,
    goods_list: defaultGoodsList,
    goods_tabs: defaultGoodsTabs,
    data_tabs: defaultDataTabs,
    img_magic: defaultImgMagic,
    data_magic: defaultDataMagic,
    hot_zone: defaultHotZone,
    custom: defaultCustom,
    coupon: defaultCoupon,
    seckill: defaultSeckill,
    tabs_carousel: defaultTabsCarousel,
    realstore: defaultRealstore,
    shop: defaultShop,
    binding: defaultBinding,
    salerecords: defaultSalerecords,
    ask: defaultAsk,
    ask_tabs: defaultAskTabs,
    plugins_sns: defaultPluginsSns,
    plugins_sns_tabs: defaultPluginsSnsTabs,
    activity: defaultActivity,
    goods_magic: defaultGoodsMagic,
    tabs_magic: defaultTabsMagic,
    plugins_presale: defaultPluginsPresale,
};

export default defaultSettings;
