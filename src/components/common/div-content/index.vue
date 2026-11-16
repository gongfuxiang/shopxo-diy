<template>
    <div v-for="(item, index) in diy_data" :key="item.id" :class="model_class(item)" :style="model_style(item)" @click="on_choose(index, item.show_tabs)">
        <div v-if="item.show_tabs == '1'" class="plug-in-right" chosenClass="close">
            <div class="plug-in-icon" @click.stop="set_enable(index)">
                <icon :name="`${item.is_enable == '1' ? 'eye' : 'eye-close'}`" size="14" color="f" />
            </div>
            <div class="plug-in-icon" @click.stop="del(index)">
                <icon name="del" size="14" color="f" />
            </div>
            <div :class="['plug-in-icon', { 'disabled': props.isTabs }]" @click.stop="copy(index)">
                <icon name="copy-square" size="14" color="f" />
            </div>
            <div :class="['plug-in-icon plug-in-icon-arrow flex', icon_arrow_disable(item.key, index, 'moveUp')]" @click.stop="moveUp(index, arrow_disable_method(item.key, index, 'moveUp'))">
                <icon name="arrow-top" size="14" color="f" />
            </div>
            <div :class="['plug-in-icon plug-in-icon-arrow flex', icon_arrow_disable(item.key, index, 'moveDown')]" @click.stop="moveDown(index, arrow_disable_method(item.key, index, 'moveDown'))">
                <icon name="arrow-bottom" size="14" color="f" />
            </div>
        </div>
        <el-tooltip effect="dark" :show-after="200" :hide-after="200" :content="`<span>开始时间: ${ !isEmpty(new_date_value(item)) ? new_date_value(item)[0] : '' }</span><br/><span>结束时间: ${ !isEmpty(new_date_value(item)[1]) ? new_date_value(item)[1] : '' }</span>`" raw-content placement="top" :disabled="isEmpty(new_date_value(item))">
            <div class="plug-in-name">
                <div class="re w h">
                    <div class="flex-row gap-5 align-c jc-c">
                        {{ item.name }}
                        <div v-if="!isEmpty(new_date_value(item))" class="plug-in-name-tips"></div>
                    </div>
                    <div v-if="!isEmpty(item.mark_name)" class="plug-in-mark-name mark-name-style">{{ item.mark_name }}</div>
                </div>
            </div>
        </el-tooltip>
        <div class="main-content" :class="{ 'plug-in-close': item.is_enable != '1' }" :style="mainContentStyle">
            <!-- 基础组件 -->
            <!-- 视频 -->
            <template v-if="item.key == 'video'">
                <model-video :key="item.com_data" :value="item.com_data"></model-video>
            </template>
            <!-- 用户信息 -->
            <template v-else-if="item.key == 'user-info'">
                <model-user-info :key="item.com_data" :value="item.com_data"></model-user-info>
            </template>
            <!-- 超级会员 -->
            <template v-else-if="item.key == 'plugins-vip-open'">
                <model-plugins-vip-open :key="item.com_data" :value="item.com_data"></model-plugins-vip-open>
            </template>
            <!-- 服务导航 -->
            <template v-else-if="item.key == 'service-nav'">
                <model-service-nav :key="item.com_data" :value="item.com_data"></model-service-nav>
            </template>
            <!-- 我的订单 -->
            <template v-else-if="item.key == 'user-order-nav'">
                <model-order-nav :key="item.com_data" :value="item.com_data"></model-order-nav>
            </template>
            <!-- 门店订单 -->
            <template v-else-if="item.key == 'plugins-realstore-order-nav'">
                <model-order-nav :key="item.com_data" :value="item.com_data"></model-order-nav>
            </template>
            <!-- 横向导航 -->
            <template v-else-if="item.key == 'line-nav'">
                <model-line-nav :key="item.com_data" :value="item.com_data"></model-line-nav>
            </template>
            <!-- 签到 -->
            <template v-else-if="item.key == 'plugins-signin'">
                <model-plugins-signin :key="item.com_data" :value="item.com_data"></model-plugins-signin>
            </template>
            <!-- 商品相册 -->
            <template v-else-if="item.key == 'goods-detail-photo'">
                <model-goods-detail-photo :key="item.com_data" :value="item.com_data"></model-goods-detail-photo>
            </template>
            <!-- 商品信息 -->
            <template v-else-if="item.key == 'goods-detail-info'">
                <model-goods-detail-info :key="item.com_data" :value="item.com_data"></model-goods-detail-info>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-wholesale'">
                <model-plugins-goods-detail-wholesale :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-wholesale>
            </template>
            <template v-else-if="item.key == 'goods-detail-spec'">
                <model-goods-detail-spec :key="item.com_data" :value="item.com_data"></model-goods-detail-spec>
            </template>
            <template v-else-if="item.key == 'goods-detail-base'">
                <model-goods-detail-base :key="item.com_data" :value="item.com_data"></model-goods-detail-base>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-vip-tips'">
                <model-plugins-goods-detail-vip-tips :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-vip-tips>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-distribution'">
                <model-plugins-goods-detail-distribution :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-distribution>
            </template>
            <template v-else-if="item.key == 'goods-detail-params'">
                <model-goods-detail-params :key="item.com_data" :value="item.com_data"></model-goods-detail-params>
            </template>
            <template v-else-if="item.key == 'goods-detail-comment'">
                <model-goods-detail-comment :key="item.com_data" :value="item.com_data"></model-goods-detail-comment>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-goodsservice'">
                <model-plugins-goods-detail-goodsservice :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-goodsservice>
            </template>
            <template v-else-if="item.key == 'goods-detail-panel-tips'">
                <model-goods-detail-panel-tips :key="item.com_data" :value="item.com_data"></model-goods-detail-panel-tips>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-intellectstools-base'">
                <model-plugins-goods-detail-intellectstools-base :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-intellectstools-base>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-intellectstools-bottom'">
                <model-plugins-goods-detail-intellectstools-bottom :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-intellectstools-bottom>
            </template>
            <template v-else-if="item.key == 'goods-detail-discount-info'">
                <model-goods-detail-discount-info :key="item.com_data" :value="item.com_data"></model-goods-detail-discount-info>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-ask'">
                <model-plugins-goods-detail-ask
                    :key="`${item.id}-qa-${item.com_data?.content?.header_theme}-${item.com_data?.content?.list_theme}`"
                    :value="item.com_data"
                ></model-plugins-goods-detail-ask>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-shop'">
                <model-plugins-goods-detail-shop :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-shop>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-realstore'">
                <model-plugins-goods-detail-realstore :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-realstore>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-binding'">
                <model-plugins-goods-detail-binding :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-binding>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-binding-relevant'">
                <model-plugins-goods-detail-binding-relevant :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-binding-relevant>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-seckill'">
                <model-plugins-goods-detail-seckill :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-seckill>
            </template>
            <template v-else-if="item.key == 'plugins-goods-detail-presale'">
                <model-plugins-goods-detail-presale :key="item.com_data" :value="item.com_data"></model-plugins-goods-detail-presale>
            </template>
            <template v-else-if="item.key == 'goods-detail-detail'">
                <model-goods-detail-detail :key="item.com_data" :value="item.com_data"></model-goods-detail-detail>
            </template>
            <!-- 文章列表 -->
            <template v-else-if="item.key == 'article-list'">
                <model-article-list :key="item.com_data" :value="item.com_data"></model-article-list>
            </template>
            <!-- 文章选项卡 -->
            <template v-else-if="item.key == 'article-tabs'">
                <model-article-tabs :key="item.com_data" :value="item.com_data"></model-article-tabs>
            </template>
            <!-- 搜索框 -->
            <template v-else-if="item.key == 'search'">
                <model-search :key="item.com_data" :value="item.com_data"></model-search>
            </template>
            <!-- 导航组 -->
            <template v-else-if="item.key == 'nav-group'">
                <model-nav-group :key="item.com_data" :value="item.com_data"></model-nav-group>
            </template>
            <!-- 轮播图 -->
            <template v-else-if="item.key == 'carousel'">
                <model-carousel :key="item.com_data" :value="item.com_data"></model-carousel>
            </template>
            <!-- 公告 -->
            <template v-else-if="item.key == 'notice'">
                <model-notice :key="item.com_data" :value="item.com_data"></model-notice>
            </template>
            <!-- 选项卡 -->
            <template v-else-if="item.key == 'tabs'">
                <model-tabs :key="item.com_data" :value="item.com_data"></model-tabs>
            </template>
            <!-- 选项卡轮播 -->
            <template v-else-if="item.key == 'tabs-carousel'">
                <model-tabs-carousel :key="item.com_data" :value="item.com_data"></model-tabs-carousel>
            </template>
            <!-- 选项卡魔方 -->
            <template v-else-if="item.key == 'tabs-magic'">
                <model-tabs-magic :key="item.com_data" :value="item.com_data"></model-tabs-magic>
            </template>
            <!-- 商品列表 -->
            <template v-else-if="item.key == 'goods-list'">
                <model-goods-list :key="item.com_data" :value="item.com_data"></model-goods-list>
            </template>
            <!-- 商品选项卡 -->
            <template v-else-if="item.key == 'goods-tabs'">
                <model-goods-tabs :key="item.com_data" :value="item.com_data"></model-goods-tabs>
            </template>
            <!-- 数据选项卡 -->
            <template v-else-if="item.key == 'data-tabs'">
                <model-data-tabs :key="item.com_data" :value="item.com_data"></model-data-tabs>
            </template>
            <!-- 图片魔方 -->
            <template v-else-if="item.key == 'img-magic'">
                <model-img-magic :key="item.com_data" :value="item.com_data"></model-img-magic>
            </template>
            <!-- 数据魔方 -->
            <template v-else-if="item.key == 'data-magic'">
                <model-data-magic :key="item.com_data" :value="item.com_data" :outer-container-padding="outerContainerPadding"></model-data-magic>
            </template>
            <!-- 热区 -->
            <template v-else-if="item.key == 'hot-zone'">
                <model-hot-zone :key="item.com_data" :value="item.com_data"></model-hot-zone>
            </template>
            <!-- 自定义 -->
            <template v-else-if="item.key == 'custom'">
                <model-custom :key="item.com_data" :value="item.com_data" :outer-container-padding="outerContainerPadding"></model-custom>
            </template>
            <!-- 商品魔方 -->
            <template v-else-if="item.key == 'goods-magic'">
                <model-goods-magic :key="item.com_data" :value="item.com_data"></model-goods-magic>
            </template>
            <!-- 营销组件 -->
            <!-- 优惠券 -->
            <template v-else-if="item.key == 'coupon'">
                <model-coupon :key="item.com_data" :value="item.com_data"></model-coupon>
            </template>
            <template v-else-if="item.key == 'seckill'">
                <model-seckill :key="item.com_data" :value="item.com_data"></model-seckill>
            </template>
            <!-- 预售 -->
            <template v-else-if="item.key == 'plugins-presale'">
                <model-plugins-presale :key="item.com_data" :value="item.com_data"></model-plugins-presale>
            </template>
            <!-- 文章列表 -->
            <template v-else-if="item.key == 'blog'">
                <model-blog-list :key="item.com_data" :value="item.com_data"></model-blog-list>
            </template>
            <!-- 文章选项卡 -->
            <template v-else-if="item.key == 'blog-tabs'">
                <model-blog-tabs :key="item.com_data" :value="item.com_data"></model-blog-tabs>
            </template>
            <!-- 多商户店铺 -->
            <template v-else-if="item.key == 'realstore'">
                <model-realstore :key="item.com_data" :value="item.com_data"></model-realstore>
            </template>
            <!-- 多门店店铺 -->
            <template v-else-if="item.key == 'shop'">
                <model-shop :key="item.com_data" :value="item.com_data"></model-shop>
            </template>
            <!-- 组合搭配 -->
            <template v-else-if="item.key == 'binding'">
                <model-binding :key="item.com_data" :value="item.com_data"></model-binding>
            </template>
            <!-- 销售记录 -->
            <template v-else-if="item.key == 'salerecords'">
                <model-salerecords :key="item.com_data" :value="item.com_data"></model-salerecords>
            </template>
            <!-- 问答 -->
            <template v-else-if="item.key == 'ask'">
                <model-ask :key="item.com_data" :value="item.com_data"></model-ask>
            </template>
            <!-- 问答选项卡 -->
            <template v-else-if="item.key == 'ask-tabs'">
                <model-ask-tabs :key="item.com_data" :value="item.com_data"></model-ask-tabs>
            </template>
            <!-- 微社区 -->
            <template v-else-if="item.key == 'plugins-sns'">
                <model-plugins-sns-list :key="item.com_data" :value="item.com_data"></model-plugins-sns-list>
            </template>
            <!-- 微社区选项卡 -->
            <template v-else-if="item.key == 'plugins-sns-tabs'">
                <model-plugins-sns-tabs :key="item.com_data" :value="item.com_data"></model-plugins-sns-tabs>
            </template>
            <!-- 活动配置 -->
            <template v-else-if="item.key == 'activity'">
                <model-activity :key="item.com_data" :value="item.com_data"></model-activity>
            </template>
            <!-- 视频列表 -->
            <template v-else-if="item.key == 'plugins-video'">
                <model-plugins-video-list :key="item.com_data" :value="item.com_data"></model-plugins-video-list>
            </template>
            <template v-else-if="item.key == 'plugins-live'">
                <model-plugins-live-list :key="item.com_data" :value="item.com_data"></model-plugins-live-list>
            </template>
            <template v-else-if="item.key == 'plugins-live-tabs'">
                <model-plugins-live-tabs :key="item.com_data" :value="item.com_data"></model-plugins-live-tabs>
            </template>
            <!-- 拼团列表 -->
            <template v-else-if="item.key == 'plugins-groupbuy'">
                <model-plugins-groupbuy-list :key="item.com_data" :value="item.com_data"></model-plugins-groupbuy-list>
            </template>
            <!-- 拼团选项卡 -->
            <template v-else-if="item.key == 'plugins-groupbuy-tabs'">
                <model-plugins-groupbuy-tabs :key="item.com_data" :value="item.com_data"></model-plugins-groupbuy-tabs>
            </template>
            <!-- 砍价列表 -->
            <template v-else-if="item.key == 'plugins-bargain'">
                <model-plugins-bargain-list :key="item.com_data" :value="item.com_data"></model-plugins-bargain-list>
            </template>
            <!-- 砍价选项卡 -->
            <template v-else-if="item.key == 'plugins-bargain-tabs'">
                <model-plugins-bargain-tabs :key="item.com_data" :value="item.com_data"></model-plugins-bargain-tabs>
            </template>
            <!-- 视频选项卡 -->
            <template v-else-if="item.key == 'plugins-video-tabs'">
                <model-plugins-video-tabs :key="item.com_data" :value="item.com_data"></model-plugins-video-tabs>
            </template>
            <!-- 工具组件 -->
            <!-- 辅助线 -->
            <template v-else-if="item.key == 'row-line'">
                <model-auxiliary-line :key="item.com_data" :value="item.com_data"></model-auxiliary-line>
            </template>
            <!-- 辅助空白 -->
            <template v-else-if="item.key == 'auxiliary-blank'">
                <model-auxiliary-blank :key="item.com_data" :value="item.com_data"></model-auxiliary-blank>
            </template>
            <!--富文本 -->
            <template v-else-if="item.key == 'rich-text'">
                <model-rich-text :key="item.com_data" :value="item.com_data"></model-rich-text>
            </template>
            <!-- 标题 -->
            <template v-else-if="item.key == 'title'">
                <model-title :key="item.com_data" :value="item.com_data"></model-title>
            </template>
            <!-- 悬浮按钮 -->
            <template v-else-if="item.key == 'float-window'">
                <model-float-window :key="item.com_data" :value="item.com_data" @change="float_bottom_change($event, item.id)"></model-float-window>
            </template>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { isEmpty } from 'lodash';

interface Props {
    diyData: any[];
    showModelBorder: boolean;
    isTabs?: boolean;
    mainContentStyle: string;
    outerContainerPadding: number;
}

const props = withDefaults(defineProps<Props>(), {
    diyData: () => [],
    showModelBorder: false,
    isTabs: false,
    mainContentStyle: '',
    outerContainerPadding: 0,
});
const diy_data = ref(props.diyData);

watch(
    () => props.diyData,
    (val) => {
        diy_data.value = val;
    },
    { immediate: true, deep: true }
);

const new_date_value = computed(() => {
    return (item: any) => {
        return item.com_data?.content?.content_top?.time_value || [];
    }
});

// 模块的class
const model_class = computed(() => {
    return (item: { show_tabs: string; key: string; id: string }) => {
        return ['plug-in-table', { 'plug-in-border': item.show_tabs == '1', 'tabs-view': item.key == 'tabs', 'float-window': item.key == 'float-window', 'plug-in-animation': item.show_tabs != '1' && props.showModelBorder }];
    };
});

interface com_data {
    style: {
        offset_number_percentage: string,
        common_style: {
            module_z_index: number;
            floating_up: number;
        };
    };
}
const model_style = computed(() => {
    return (item: { id: string; key: string; com_data: com_data }) => {
        // 40是容器的上下间距， 60是顶部的高度
        const container_height = window.innerHeight - 100;
        let bottom = 0;
        // 上下有除了padding间距时的处理逻辑
        if (container_height > 844) {
            // 上下高度
            const height = (window.innerHeight - 906) / 2;
            bottom = parseInt(float_bottom[item.id]) + height;
            // 容器自身高度是60 846-60 =  786
            if (parseInt(float_bottom[item.id]) > 786) {
                bottom = 786 + height;
            }
        } else {
            // 一半的上下间距
            const height = 20;
            bottom = parseInt(float_bottom[item.id]) + height;
            // 容器自身高度是60 container_height-60
            if (parseInt(float_bottom[item.id]) > container_height - 60) {
                bottom = container_height - 60 + height;
            }
        }
        // 默认组件z-index为1
        let z_index = `z-index: ${ item.com_data.style.common_style?.module_z_index || 0}`;
        item.com_data.style.offset_number_percentage = (bottom / window.innerHeight).toFixed(4);
        return item.key == 'float-window' ? `bottom: ${((bottom / window.innerHeight) * 100).toFixed(4) + '%'};` : `margin-top: -${item.com_data.style.common_style?.floating_up || 0}px;${z_index};`;
    };
});

const icon_arrow_disable = computed(() => {
    return (item_key: string, index: number, key: string) => {
        return arrow_disable_method(item_key, index, key) ? '' : 'disabled';
    };
});
// 判断逻辑
const arrow_disable_method = (item_key: string, index: number, key: string) => {
    let arrow_disable = true;
    if (item_key == 'float-window') {
        arrow_disable = false;
    } else {
        if (key == 'moveUp') {
            if (index == 0) {
                arrow_disable = false;
            } else {
                // 截取前半部分信息
                const new_list = diy_data.value.slice(0, index);
                // 去除所有的float-window
                const remove_float_list = new_list.filter((item) => item.key != 'float-window');
                // 判断前面除了float-window的个数是否大于0
                arrow_disable = remove_float_list.length == 0 ? false : true;
            }
        } else if (key == 'moveDown') {
            if (index == diy_data.value.length - 1) {
                arrow_disable = false;
            } else {
                // 截取后半部分信息, 舍弃自身的信息
                const new_list = diy_data.value.slice(index + 1, diy_data.value.length);
                // 去除所有的float-window
                const remove_float_list = new_list.filter((item) => item.key != 'float-window');
                // 判断前面除了float-window的个数是否大于0
                arrow_disable = remove_float_list.length == 0 ? false : true;
            }
        }
    }
    return arrow_disable;
};
const emits = defineEmits(['on_choose', 'del', 'copy', 'moveUp', 'moveDown']);

// 是否启用
const set_enable = (index: number) => {
    const old_data = get_diy_index_data(index);
    old_data.is_enable = old_data.is_enable == '1' ? '0' : '1';
};

// 选中时候的效果
const on_choose = (index: number, show_tabs: string) => {
    // 设置对应的位置为显示
    emits('on_choose', index, show_tabs);
};

// 复制
const copy = (index: number) => {
    emits('copy', index);
};
// 删除
const del = (index: number) => {
    emits('del', index, props.isTabs);
};
// 获取当前传递过来的index对应的diy_data中的数据
const get_diy_index_data = (index: number) => {
    return (<arrayIndex>diy_data.value)[index.toString()];
};
// 向上移动
const moveUp = (index: number, flag: boolean) => {
    if (flag) {
        // 设置对应的位置为显示
        emits('moveUp', index, flag);
    }
};
// 向下移动
const moveDown = (index: number, flag: boolean) => {
    if (flag) {
        emits('moveDown', index, flag);
    }
};

interface FloatBottom {
    [key: string]: string;
}
const float_bottom = reactive<FloatBottom>({});
const float_bottom_change = (val: { bottom: string; location: string }, id: string) => {
    float_bottom[id] = val.bottom;
};
</script>
<style scoped lang="scss">
// 悬浮按钮控制， 未选中情况下宽度自适应
.plug-in-table.float-window {
    .plug-in-name {
        display: none;
    }
}
// 选中情况下宽度是100%
.plug-in-border.float-window {
    .plug-in-name {
        display: block;
    }
}
.plug-in-border {
    position: relative;
    // border: 0.2rem solid $cr-main;
    z-index: 1;
    box-sizing: border-box;
}
.plug-in-border::before {
    content: '';
    width: calc(100% + 0.4rem);
    height: 100%;
    position: absolute;
    top: 0;
    left: -0.2rem;
    border: 0.2rem solid $cr-main;
    z-index: 99999;
}
.plug-in-animation {
    transition: all 0.3s ease-in-out;
    &:hover {
        box-shadow: 0 2px 8px rgba(50, 55, 58, 0.1);
    }
}
.plug-in-table {
    display: table;
    width: 100%;
    cursor: move;
    transform: translateZ(0rem) !important;
}
.plug-in-name {
    position: absolute;
    top: 0;
    background: #fff;
    left: -10rem;
    width: 9rem;
    height: 3.2rem;
    text-align: center;
    line-height: 3.2rem;
    font-size: 1.3rem;
    color: #666;
    border-radius: 0.3rem;
    z-index: 99;
    &::before {
        content: '';
        position: absolute;
        width: 1rem;
        height: 1rem;
        background: #fff;
        transform: rotate(45deg);
        top: 50%;
        right: -0.5rem;
        margin-top: -0.5rem;
    }
}
.plug-in-name-tips {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: #e22c08;
}
.plug-in-mark-name {
    position: absolute;
    top: -0.7rem;
    left: -0.6rem;
}
.plug-in-close::before {
    position: absolute;
    content: '\5DF2\9690\85CF';
    background: rgba(0, 0, 0, 0.5);
    width: 100%;
    height: 100%;
    z-index: 99;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
}
.plug-in-right {
    background: $cr-main;
    position: absolute;
    right: -5rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 2rem 1.2rem;
    color: #fff;
    border-radius: 0.4rem;
    & > i {
        cursor: pointer;
    }
    & > i.disabled {
        color: #5db2ff;
        cursor: not-allowed;
    }
}
.plug-in-right {
    background: $cr-main;
    position: absolute;
    right: -5rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 2rem 1.2rem;
    color: #fff;
    border-radius: 0.4rem;
    & > .plug-in-icon {
        cursor: pointer;
    }
    & > .plug-in-icon.disabled {
        color: #5db2ff;
        cursor: not-allowed;
    }
    & .plug-in-icon-arrow {
        height: 0.9rem;
    }
}
.drag-area .float-window {
    position: fixed;
    max-width: 39rem;
    margin: 0 auto;
    z-index: 13;
}
.main-content {
    max-width: 39rem;
    overflow: hidden;
}
.tabs-view {
    z-index: 2;
}
</style>
