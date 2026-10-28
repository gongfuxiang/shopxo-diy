<template>
    <div class="goods-detail-buy-nav" :class="{ selected: showFooter, 'is-system': follow_system }" @click="footer_nav_event">
        <div v-if="follow_system" class="bar-wrap system-bar">
            <div class="bar flex-row align-c">
                <div class="icons flex-row align-c">
                    <div class="icon-item flex-col align-c jc-c gap-2">
                        <icon name="home" size="20" color="rgba(153,153,153,1)"></icon>
                        <span class="gbn-icon-label system-label">首页</span>
                    </div>
                    <div class="icon-item flex-col align-c jc-c gap-2">
                        <icon name="customer-service" size="20" color="rgba(153,153,153,1)"></icon>
                        <span class="gbn-icon-label system-label">客服</span>
                    </div>
                    <div class="icon-item flex-col align-c jc-c gap-2">
                        <icon name="cart" size="20" color="rgba(153,153,153,1)"></icon>
                        <span class="gbn-icon-label system-label">购物车</span>
                    </div>
                </div>
                <div class="btns flex-1 flex-row align-c gap-8">
                    <div class="action-btn cart system-cart">加入购物车</div>
                    <div class="action-btn buy system-buy">立即购买</div>
                </div>
            </div>
        </div>
        <div v-else class="bar-wrap" :style="style_container">
            <div class="bar flex-row align-c" :style="style_img_container">
                <div v-if="display_icons.length" class="icons flex-row align-c">
                    <div v-for="item in display_icons" :key="item.key" class="icon-item flex-col align-c jc-c gap-2">
                        <image-empty
                            v-if="item.img && item.img.length > 0"
                            v-model="item.img[0]"
                            fit="contain"
                            class="gbn-icon-img"
                            :style="icon_img_style"
                            error-img-style="width:1.2rem;height:1.2rem;"
                        ></image-empty>
                        <icon v-else-if="item.icon" :name="item.icon" :size="String(icon_size)" :color="icon_color"></icon>
                        <span class="gbn-icon-label" :style="icon_text_style">{{ item.name }}</span>
                    </div>
                </div>
                <div class="btns flex-1 flex-row align-c" :class="{ connected: theme === '2', 'gap-8': theme !== '2' }">
                    <div class="action-btn cart" :style="cart_btn_style">{{ cart_btn_text }}</div>
                    <div class="action-btn buy" :style="buy_btn_style">{{ buy_btn_text }}</div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { border_computer, common_styles_computer, common_img_computer, padding_computer, radius_computer } from '@/utils';
import { footerNavCounterStore } from '@/store';
import { ensure_goods_bottom_btn_box, ensure_goods_bottom_btn_colors, ensure_goods_bottom_content } from '@/config/const/goods-detail-buy-nav';

const footer_nav_counter_store = footerNavCounterStore();

const props = defineProps({
    showFooter: {
        type: Boolean,
        default: false,
    },
    footerData: {
        type: Object,
        default: () => ({}),
    },
});

const theme = ref('0');
const follow_system = ref(true);
const display_icons = ref<any[]>([]);
const cart_btn_text = ref('加入购物车');
const buy_btn_text = ref('立即购买');
const icon_size = ref(20);
const icon_color = ref('rgba(51,51,51,1)');
const icon_text_style = ref('');
const icon_img_style = ref('');
const cart_btn_style = ref('');
const buy_btn_style = ref('');
const style_container = ref('');
const style_img_container = ref('');

const build_icons = (content: any) => {
    const list = Array.isArray(content.icon_list) ? content.icon_list : [];
    return list
        .filter((row: any) => String(row?.is_show ?? '1') !== '0')
        .map((row: any, index: number) => ({
            key: String(row.id || row.key || index),
            name: row.name == null || row.name === '' ? '' : row.name,
            icon: row.icon || '',
            img: Array.isArray(row.img) ? row.img : [],
        }));
};

const button_face = (style: Record<string, any>, which: 'cart' | 'buy') => {
    const bg = style[`${which}_btn_bg`] || (which === 'cart' ? 'rgba(246, 193, 51, 1)' : 'rgba(255, 0, 54, 1)');
    const color = style[`${which}_btn_color`] || 'rgba(255, 255, 255, 1)';
    const border = border_computer({
        border_is_show: style[`${which}_border_is_show`] || '0',
        border_color: style[`${which}_border_color`] || '',
        border_style: style[`${which}_border_style`] || 'solid',
        border_size: style[`${which}_border_size`] || { padding: 0, padding_top: 0, padding_right: 0, padding_bottom: 0, padding_left: 0 },
    });
    const radius = style[`${which}_radius`] ? radius_computer(style[`${which}_radius`]) : '';
    const padding = style[`${which}_padding`] ? padding_computer(style[`${which}_padding`]) : '';
    return `background:${bg};color:${color};box-sizing:border-box;${radius}${padding}${border}`;
};

watch(
    () => props.footerData,
    (newVal) => {
        const content = newVal?.content || {};
        ensure_goods_bottom_content(content);
        const style = newVal?.style || {};
        const t = String(content.theme ?? '0');
        ensure_goods_bottom_btn_colors(style);
        ensure_goods_bottom_btn_box(style, t);
        theme.value = ['0', '1', '2', '3', '4'].includes(t) ? t : '0';
        follow_system.value = String(content.nav_mode) !== '1';
        display_icons.value = build_icons(content);
        cart_btn_text.value = content.cart_btn_text == null ? '加入购物车' : content.cart_btn_text;
        buy_btn_text.value = content.buy_btn_text == null ? '立即购买' : content.buy_btn_text;

        const isize = Number(style.icon_size) || 20;
        const tsize = Number(style.icon_text_size) || 10;
        icon_size.value = isize;
        icon_color.value = style.icon_color || 'rgba(51,51,51,1)';
        icon_text_style.value = `color:${style.icon_text_color || 'rgba(51,51,51,1)'};font-size:${tsize}px;`;
        icon_img_style.value = `width:${isize}px;height:${isize}px;`;

        cart_btn_style.value = button_face(style, 'cart');
        buy_btn_style.value = button_face(style, 'buy');

        const common = style.common_style || {};
        // 外层：外边距 / 圆角 / 阴影 / 边框 / 渐变底色；内层：内边距 / 背景图
        style_container.value = common_styles_computer(common);
        style_img_container.value = `${common_img_computer(common)}box-sizing:border-box;`;

        const pad_t = Number(common.padding_top) || 0;
        const pad_b = Number(common.padding_bottom) || 0;
        const mar_t = Number(common.margin_top) || 0;
        const mar_b = Number(common.margin_bottom) || 0;
        footer_nav_counter_store.padding_footer_computer(Math.max(56, pad_t + pad_b + mar_t + mar_b + 48));
    },
    { immediate: true, deep: true }
);

const emits = defineEmits(['footer-nav']);
const footer_nav_event = () => {
    emits('footer-nav');
};
</script>
<style lang="scss" scoped>
.goods-detail-buy-nav {
    width: 39rem;
    margin: 0 auto;
    cursor: pointer;
    position: relative;
    background: transparent;
    &.selected::before {
        content: '';
        position: absolute;
        top: -0.2rem;
        left: -0.2rem;
        right: -0.2rem;
        bottom: -0.2rem;
        border: 0.2rem solid $cr-main;
        pointer-events: none;
        z-index: 2;
        box-sizing: border-box;
    }
}
.bar-wrap {
    box-sizing: border-box;
}
.bar {
    width: 100%;
    min-height: 5rem;
    gap: 0.8rem;
}
.icons {
    flex-shrink: 0;
    gap: 1.2rem;
    padding: 0 0.4rem;
}
.icon-item {
    min-width: 3.6rem;
    max-width: 4.8rem;
}
.gbn-icon-img {
    display: block;
}
/* 勿用 icon-text / icon-img：会与 iconfont.css 同名类冲突，导致文字前多出伪元素字符 */
.gbn-icon-label {
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
    text-align: center;
}
.btns {
    min-width: 0;
    &.connected {
        gap: 0;
        overflow: hidden;
    }
}
.action-btn {
    flex: 1;
    min-height: 3.6rem;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: 1.3rem;
    font-weight: 500;
    white-space: nowrap;
    box-sizing: border-box;
    line-height: 1.2;
}
.system-bar {
    background: #fff;
    border-radius: 3rem;
    box-shadow: 0 0.4rem 1.6rem rgba(0, 0, 0, 0.08);
    margin: 0 1.2rem 1.2rem;
    /* 对齐商品详情：上下 12rpx，按钮 70rpx，不再套用自定义栏的 5rem 最小高度 */
    padding: 0.6rem 1rem;
    box-sizing: border-box;
    .bar {
        min-height: 0;
    }
    .action-btn {
        height: 3.5rem;
        min-height: 0;
        line-height: 3.5rem;
    }
}
.system-label {
    color: #999;
    font-size: 1rem;
}
.system-cart,
.system-buy {
    border-radius: 2rem;
    color: #fff;
}
.system-cart {
    background: #f6c133;
}
.system-buy {
    background: #ff0036;
}
.gap-8 {
    gap: 0.8rem;
}
</style>
