<template>
    <!-- 顶部导航栏 -->
    <div class="settings">
        <card-container class="settings-title flex-row jc-sb align-c mb-8" padding="2.1rem 3.8rem">
            <div class="title">{{ value.name }}</div>
            <el-radio-group v-model="radio" class="radio-group" size="large" is-button>
                <el-radio-button class="radio-item" value="1">内容</el-radio-button>
                <el-radio-button class="radio-item" value="2" :disabled="style_locked">样式</el-radio-button>
            </el-radio-group>
        </card-container>
        <div ref="scrollTop" class="setting-content" :style="value.key == 'custom' ? '' : 'background-color: #fff;'">
            <!-- 基础组件 -->
            <!-- 页面设置 -->
            <template v-if="value.key == 'page-settings'">
                <page-setting :type="radio" :value="value.com_data"></page-setting>
            </template>
            <!-- 基础组件 -->
            <template v-else-if="value.key == 'video'">
                <model-video-setting :type="radio" :value="value.com_data"></model-video-setting>
            </template>
            <!-- 用户信息 -->
            <template v-else-if="value.key == 'user-info'">
                <model-user-info-setting :type="radio" :value="value.com_data"></model-user-info-setting>
            </template>
            <!-- 超级会员 -->
            <template v-else-if="value.key == 'plugins-vip-open'">
                <model-plugins-vip-open-setting :type="radio" :value="value.com_data"></model-plugins-vip-open-setting>
            </template>
            <!-- 服务导航 -->
            <template v-else-if="value.key == 'service-nav'">
                <model-service-nav-setting :type="radio" :value="value.com_data"></model-service-nav-setting>
            </template>
            <!-- 我的订单 -->
            <template v-else-if="value.key == 'user-order-nav'">
                <model-order-nav-setting :type="radio" :value="value.com_data"></model-order-nav-setting>
            </template>
            <!-- 门店订单 -->
            <template v-else-if="value.key == 'plugins-realstore-order-nav'">
                <model-order-nav-setting :type="radio" :value="value.com_data"></model-order-nav-setting>
            </template>
            <!-- 横向导航 -->
            <template v-else-if="value.key == 'line-nav'">
                <model-line-nav-setting :type="radio" :value="value.com_data"></model-line-nav-setting>
            </template>
            <!-- 签到 -->
            <template v-else-if="value.key == 'plugins-signin'">
                <model-plugins-signin-setting :type="radio" :value="value.com_data"></model-plugins-signin-setting>
            </template>
            <!-- 商品相册 -->
            <template v-else-if="value.key == 'goods-detail-photo'">
                <model-goods-detail-photo-setting :type="radio" :value="value.com_data"></model-goods-detail-photo-setting>
            </template>
            <!-- 商品信息 -->
            <template v-else-if="value.key == 'goods-detail-info'">
                <model-goods-detail-info-setting :type="radio" :value="value.com_data"></model-goods-detail-info-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-wholesale'">
                <model-plugins-goods-detail-wholesale-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-wholesale-setting>
            </template>
            <template v-else-if="value.key == 'goods-detail-spec'">
                <model-goods-detail-spec-setting :type="radio" :value="value.com_data"></model-goods-detail-spec-setting>
            </template>
            <template v-else-if="value.key == 'goods-detail-base'">
                <model-goods-detail-base-setting :type="radio" :value="value.com_data"></model-goods-detail-base-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-vip-tips'">
                <model-plugins-goods-detail-vip-tips-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-vip-tips-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-distribution'">
                <model-plugins-goods-detail-distribution-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-distribution-setting>
            </template>
            <template v-else-if="value.key == 'goods-detail-params'">
                <model-goods-detail-params-setting :type="radio" :value="value.com_data"></model-goods-detail-params-setting>
            </template>
            <template v-else-if="value.key == 'goods-detail-comment'">
                <model-goods-detail-comment-setting :type="radio" :value="value.com_data"></model-goods-detail-comment-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-goodsservice'">
                <model-plugins-goods-detail-goodsservice-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-goodsservice-setting>
            </template>
            <template v-else-if="value.key == 'goods-detail-panel-tips'">
                <model-goods-detail-panel-tips-setting :type="radio" :value="value.com_data"></model-goods-detail-panel-tips-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-intellectstools-base'">
                <model-plugins-goods-detail-intellectstools-base-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-intellectstools-base-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-intellectstools-bottom'">
                <model-plugins-goods-detail-intellectstools-bottom-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-intellectstools-bottom-setting>
            </template>
            <template v-else-if="value.key == 'goods-detail-discount-info'">
                <model-goods-detail-discount-info-setting :type="radio" :value="value.com_data"></model-goods-detail-discount-info-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-ask'">
                <model-plugins-goods-detail-ask-setting :key="'plugins-goods-detail-ask-' + radio" :type="radio" :value="value.com_data"></model-plugins-goods-detail-ask-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-shop'">
                <model-plugins-goods-detail-shop-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-shop-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-realstore'">
                <model-plugins-goods-detail-realstore-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-realstore-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-binding'">
                <model-plugins-goods-detail-binding-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-binding-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-binding-relevant'">
                <model-plugins-goods-detail-binding-relevant-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-binding-relevant-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-seckill'">
                <model-plugins-goods-detail-seckill-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-seckill-setting>
            </template>
            <template v-else-if="value.key == 'plugins-goods-detail-presale'">
                <model-plugins-goods-detail-presale-setting :type="radio" :value="value.com_data"></model-plugins-goods-detail-presale-setting>
            </template>
            <template v-else-if="value.key == 'goods-detail-detail'">
                <model-goods-detail-detail-setting :type="radio" :value="value.com_data"></model-goods-detail-detail-setting>
            </template>
            <!-- 文章列表 -->
            <template v-else-if="value.key == 'article-list'">
                <model-article-list-setting :type="radio" :value="value.com_data"></model-article-list-setting>
            </template>
            <!-- 文章选项卡 -->
            <template v-else-if="value.key == 'article-tabs'">
                <model-article-tabs-setting :type="radio" :value="value.com_data"></model-article-tabs-setting>
            </template>
            <!-- 搜索框 -->
            <template v-else-if="value.key == 'search'">
                <model-search-setting :type="radio" :value="value.com_data"></model-search-setting>
            </template>
            <!-- 导航组 -->
            <template v-else-if="value.key == 'nav-group'">
                <model-nav-group-setting :type="radio" :value="value.com_data" @set_offset_top="set_offset_top"></model-nav-group-setting>
            </template>
            <!-- 轮播图 -->
            <template v-else-if="value.key == 'carousel'">
                <model-carousel-setting :type="radio" :value="value.com_data"></model-carousel-setting>
            </template>
            <!-- 公告 -->
            <template v-else-if="value.key == 'notice'">
                <model-notice-setting :type="radio" :value="value.com_data"></model-notice-setting>
            </template>
            <!-- 选项卡 -->
            <template v-else-if="value.key == 'tabs'">
                <model-tabs-setting :type="radio" :value="value.com_data"></model-tabs-setting>
            </template>
            <!-- 选项卡轮播 -->
            <template v-else-if="value.key == 'tabs-carousel'">
                <model-tabs-carousel-setting :type="radio" :value="value.com_data"></model-tabs-carousel-setting>
            </template>
            <!-- 选项卡魔方 -->
            <template v-else-if="value.key == 'tabs-magic'">
                <model-tabs-magic-setting :type="radio" :value="value.com_data"></model-tabs-magic-setting>
            </template>
            <!-- 商品列表 -->
            <template v-else-if="value.key == 'goods-list'">
                <model-goods-list-setting :type="radio" :value="value.com_data"></model-goods-list-setting>
            </template>
            <!-- 商品选项卡 -->
            <template v-else-if="value.key == 'goods-tabs'">
                <model-goods-tabs-setting :type="radio" :value="value.com_data"></model-goods-tabs-setting>
            </template>
            <!-- 数据选项卡 -->
            <template v-else-if="value.key == 'data-tabs'">
                <model-data-tabs-setting :type="radio" :value="value.com_data" @set_offset_top="set_offset_top"></model-data-tabs-setting>
            </template>
            <!-- 图片魔方 -->
            <template v-else-if="value.key == 'img-magic'">
                <model-img-magic-setting :type="radio" :value="value.com_data"></model-img-magic-setting>
            </template>
            <!-- 图片魔方 -->
            <template v-else-if="value.key == 'data-magic'">
                <model-data-magic-setting :type="radio" :value="value.com_data"></model-data-magic-setting>
            </template>
            <!-- 热区 -->
            <template v-else-if="value.key == 'hot-zone'">
                <model-hot-zone-setting :type="radio" :value="value.com_data"></model-hot-zone-setting>
            </template>
            <!-- 自定义 -->
            <template v-else-if="value.key == 'custom'">
                <model-custom-setting :type="radio" :value="value.com_data" :all-value="value"></model-custom-setting>
            </template>
            <!-- 商品魔方 -->
            <template v-else-if="value.key == 'goods-magic'">
                <model-goods-magic-setting :type="radio" :value="value.com_data" :all-value="value"></model-goods-magic-setting>
            </template>
            <!-- 底部导航 -->
            <template v-else-if="value.key == 'footer-nav'">
                <footer-nav-setting :type="radio" :value="value.com_data"></footer-nav-setting>
            </template>
            <template v-else-if="value.key == 'goods-detail-buy-nav'">
                <goods-detail-buy-nav-setting :type="radio" :value="value.com_data"></goods-detail-buy-nav-setting>
            </template>
            <!-- 营销组件 -->
            <!-- 优惠券 -->
            <template v-else-if="value.key == 'coupon'">
                <model-coupon-setting :type="radio" :value="value.com_data"></model-coupon-setting>
            </template>
            <template v-else-if="value.key == 'seckill'">
                <model-seckill-setting :type="radio" :value="value.com_data"></model-seckill-setting>
            </template>
            <!-- 预售 -->
            <template v-else-if="value.key == 'plugins-presale'">
                <model-plugins-presale-setting :type="radio" :value="value.com_data"></model-plugins-presale-setting>
            </template>
            <!-- 博客列表 -->
            <template v-else-if="value.key == 'blog'">
                <model-blog-list-setting :type="radio" :value="value.com_data"></model-blog-list-setting>
            </template>
            <!-- 博客选项卡 -->
            <template v-else-if="value.key == 'blog-tabs'">
                <model-blog-tabs-setting :type="radio" :value="value.com_data"></model-blog-tabs-setting>
            </template>
            <!-- 多门店店铺 -->
            <template v-else-if="value.key == 'realstore'">
                <model-realstore-setting :type="radio" :value="value.com_data"></model-realstore-setting>
            </template>
            <!-- 多商户店铺 -->
            <template v-else-if="value.key == 'shop'">
                <model-shop-setting :type="radio" :value="value.com_data"></model-shop-setting>
            </template>
            <!-- 组合搭配 -->
            <template v-else-if="value.key == 'binding'">
                <model-binding-setting :type="radio" :value="value.com_data"></model-binding-setting>
            </template>
            <!-- 销售记录 -->
            <template v-else-if="value.key == 'salerecords'">
                <model-salerecords-setting :type="radio" :value="value.com_data"></model-salerecords-setting>
            </template>
            <!-- 问答 -->
            <template v-else-if="value.key == 'ask'">
                <model-ask-setting :type="radio" :value="value.com_data"></model-ask-setting>
            </template>
            <!-- 问答选项卡 -->
            <template v-else-if="value.key == 'ask-tabs'">
                <model-ask-tabs-setting :type="radio" :value="value.com_data"></model-ask-tabs-setting>
            </template>
            <!-- 微社区 -->
            <template v-else-if="value.key == 'plugins-sns'">
                <model-plugins-sns-list-setting :type="radio" :value="value.com_data"></model-plugins-sns-list-setting>
            </template>
            <!-- 微社区选项卡 -->
            <template v-else-if="value.key == 'plugins-sns-tabs'">
                <model-plugins-sns-tabs-setting :type="radio" :value="value.com_data"></model-plugins-sns-tabs-setting>
            </template>
            <!-- 短视频 -->
            <template v-else-if="value.key == 'plugins-video'">
                <model-plugins-video-list-setting :type="radio" :value="value.com_data"></model-plugins-video-list-setting>
            </template>
            <template v-else-if="value.key == 'plugins-live'">
                <model-plugins-live-list-setting :type="radio" :value="value.com_data"></model-plugins-live-list-setting>
            </template>
            <template v-else-if="value.key == 'plugins-live-tabs'">
                <model-plugins-live-tabs-setting :type="radio" :value="value.com_data"></model-plugins-live-tabs-setting>
            </template>
            <template v-else-if="value.key == 'plugins-groupbuy'">
                <model-plugins-groupbuy-list-setting :type="radio" :value="value.com_data"></model-plugins-groupbuy-list-setting>
            </template>
            <template v-else-if="value.key == 'plugins-groupbuy-tabs'">
                <model-plugins-groupbuy-tabs-setting :type="radio" :value="value.com_data"></model-plugins-groupbuy-tabs-setting>
            </template>
            <template v-else-if="value.key == 'plugins-bargain'">
                <model-plugins-bargain-list-setting :type="radio" :value="value.com_data"></model-plugins-bargain-list-setting>
            </template>
            <template v-else-if="value.key == 'plugins-bargain-tabs'">
                <model-plugins-bargain-tabs-setting :type="radio" :value="value.com_data"></model-plugins-bargain-tabs-setting>
            </template>
            <!-- 短视频选项卡 -->
            <template v-else-if="value.key == 'plugins-video-tabs'">
                <model-plugins-video-tabs-setting :type="radio" :value="value.com_data"></model-plugins-video-tabs-setting>
            </template>
            <!-- 活动配置 -->
            <template v-else-if="value.key == 'activity'">
                <model-activity-setting :type="radio" :value="value.com_data"></model-activity-setting>
            </template>
            <!-- 工具组件 -->
            <!-- 辅助空白 -->
            <template v-else-if="value.key == 'auxiliary-blank'">
                <model-auxiliary-blank-setting :type="radio" :value="value.com_data"></model-auxiliary-blank-setting>
            </template>
            <!-- 辅助线 -->
            <template v-else-if="value.key == 'row-line'">
                <model-auxiliary-line-setting :type="radio" :value="value.com_data"></model-auxiliary-line-setting>
            </template>
            <!--富文本 -->
            <template v-else-if="value.key == 'rich-text'">
                <model-rich-text-setting :type="radio" :value="value.com_data"></model-rich-text-setting>
            </template>
            <!-- 标题 -->
            <template v-else-if="value.key == 'title'">
                <model-title-setting :type="radio" :value="value.com_data"></model-title-setting>
            </template>
            <!-- 悬浮按钮 -->
            <template v-else-if="value.key == 'float-window'">
                <model-float-window-setting :type="radio" :value="value.com_data"></model-float-window-setting>
            </template>
        </div>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});
const radio = ref('1'); // 创建一个响应式的数字变量，初始值为0
/** 商品详情购买导航选跟随系统时，样式不可设置 */
const style_locked = computed(() => props.value?.key === 'goods-detail-buy-nav' && String(props.value?.com_data?.content?.nav_mode ?? '0') !== '1');
watch(style_locked, (locked) => {
    if (locked && radio.value === '2') {
        radio.value = '1';
    }
});

const scrollTop = ref<HTMLElement | null>(null);
const set_offset_top = (scrollY: number) => {
    if (scrollTop.value) {
        // 选中的滚动到指定位置
        scrollTop.value.scrollTo({ top: scrollY - 160, behavior: 'smooth' });
    }
};
</script>
<style lang="scss" scoped>
.settings {
    width: 46rem;
    overflow: auto;
    display: flex;
    flex-direction: column;
    .settings-title {
        height: 7.8rem;
        .title {
            font-size: 16px;
            font-weight: bold;
            color: #333;
        }
        .radio-group {
            background: #f4f4f4;
            border-radius: 100rem;
            .el-radio-button {
                overflow: hidden;
                border-radius: 100rem;
                :deep(.el-radio-button__inner) {
                    border: 0;
                    background: #f4f4f4;
                }
                :deep(.el-radio-button__original-radio:checked + .el-radio-button__inner) {
                    background: $cr-primary;
                }
            }
        }
    }
    .setting-content {
        height: calc(100vh - 14.8rem);
        overflow: auto;
    }
    :deep(.el-input-number) {
        width: 100%;
    }
}
@media screen and (max-width: 1560px) {
    .settings {
        width: 40rem;
    }
}
</style>
