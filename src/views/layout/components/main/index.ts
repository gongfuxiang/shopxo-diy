import defaultHeaderNav from '@/config/const/header-nav';
import defaultFooterNav from '@/config/const/footer-nav';
import defaultGoodsBottomNav from '@/config/const/goods-bottom-nav';
import defaultVideo from '@/config/const/video';
import defaultUserInfo from '@/config/const/user-info';
import defaultSvip from '@/config/const/svip';
import defaultMyService from '@/config/const/my-service';
import defaultUserOrderNav from '@/config/const/user-order-nav';
import defaultStoreOrderNav from '@/config/const/store-order-nav';
import defaultLineNav from '@/config/const/line-nav';
import defaultSignIn from '@/config/const/sign-in';
import defaultGoodsHero from '@/config/const/goods-hero';
import defaultGoodsInfo from '@/config/const/goods-info';
import defaultGoodsWholesale from '@/config/const/goods-wholesale';
import defaultGoodsSku from '@/config/const/goods-sku';
import defaultGoodsPrice from '@/config/const/goods-price';
import defaultPaidMember from '@/config/const/paid-member';
import defaultGoodsService from '@/config/const/goods-service';
import defaultGoodsComment from '@/config/const/goods-comment';
import defaultGoodsTips from '@/config/const/goods-tips';
import defaultGoodsQa from '@/config/const/goods-qa';
import defaultGoodsIntro from '@/config/const/goods-intro';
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
    goods_bottom_nav: object;
    video: object;
    user_info: object;
    svip: object;
    my_service: object;
    user_order_nav: object;
    store_order_nav: object;
    line_nav: object;
    sign_in: object;
    goods_photo: object;
    goods_info: object;
    goods_wholesale: object;
    goods_spec: object;
    goods_base: object;
    paid_member: object;
    goods_service: object;
    goods_comment: object;
    goods_tips: object;
    goods_qa: object;
    goods_detail: object;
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
    activity: object;
    goods_magic: object;
    tabs_magic: object;
    plugins_presale: object;
}

const defaultSettings: DefaultSettings = {
    header_nav: defaultHeaderNav,
    footer_nav: defaultFooterNav,
    goods_bottom_nav: defaultGoodsBottomNav,
    video: defaultVideo,
    user_info: defaultUserInfo,
    svip: defaultSvip,
    my_service: defaultMyService,
    user_order_nav: defaultUserOrderNav,
    store_order_nav: defaultStoreOrderNav,
    line_nav: defaultLineNav,
    sign_in: defaultSignIn,
    goods_photo: defaultGoodsHero,
    goods_info: defaultGoodsInfo,
    goods_wholesale: defaultGoodsWholesale,
    goods_spec: defaultGoodsSku,
    goods_base: defaultGoodsPrice,
    paid_member: defaultPaidMember,
    goods_service: defaultGoodsService,
    goods_comment: defaultGoodsComment,
    goods_tips: defaultGoodsTips,
    goods_qa: defaultGoodsQa,
    goods_detail: defaultGoodsIntro,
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
    activity: defaultActivity,
    goods_magic: defaultGoodsMagic,
    tabs_magic: defaultTabsMagic,
    plugins_presale: defaultPluginsPresale,
};

export default defaultSettings;
