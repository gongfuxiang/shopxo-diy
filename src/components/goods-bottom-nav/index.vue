<template>
    <div class="goods-bottom-nav" :class="{ selected: showFooter }" @click="footer_nav_event">
        <div class="bar-wrap" :style="style_container">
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
                    <div v-if="cart_btn_show" class="action-btn cart" :style="cart_btn_style">{{ cart_btn_text }}</div>
                    <div class="action-btn buy" :style="buy_btn_style">{{ buy_btn_text }}</div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer } from '@/utils';
import { footerNavCounterStore } from '@/store';
import { goods_bottom_icon_fields, goods_bottom_icon_show } from '@/config/const/goods-bottom-nav';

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
const display_icons = ref<any[]>([]);
const cart_btn_show = ref(true);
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
    // 自定义：直接用可增删列表
    if (String(content.content_mode) === '1') {
        const list = Array.isArray(content.icon_list) ? content.icon_list : [];
        return list.map((row: any, index: number) => ({
            key: String(row.id || row.key || index),
            name: row.name || '图标',
            icon: row.icon || '',
            img: Array.isArray(row.img) ? row.img : [],
        }));
    }
    // 默认：按勾选项展示预设图标（预设项自带 icon，非未选中强填）
    const show = Array.isArray(content.field_show) ? content.field_show.map(String) : [...goods_bottom_icon_show];
    return goods_bottom_icon_fields
        .filter((f) => show.includes(f.value))
        .map((f) => ({
            key: f.value,
            name: f.name,
            icon: f.icon,
            img: [] as uploadList[],
        }));
};

watch(
    () => props.footerData,
    (newVal) => {
        const content = newVal?.content || {};
        const style = newVal?.style || {};
        const t = String(content.theme ?? '0');
        theme.value = ['0', '1', '2', '3', '4'].includes(t) ? t : '0';
        display_icons.value = build_icons(content);
        cart_btn_show.value = String(content.cart_btn_show ?? '1') !== '0';
        cart_btn_text.value = content.cart_btn_text || '加入购物车';
        buy_btn_text.value = content.buy_btn_text || '立即购买';

        const isize = Number(style.icon_size) || 20;
        const tsize = Number(style.icon_text_size) || 10;
        icon_size.value = isize;
        icon_color.value = style.icon_color || 'rgba(51,51,51,1)';
        icon_text_style.value = `color:${style.icon_text_color || 'rgba(51,51,51,1)'};font-size:${tsize}px;`;
        icon_img_style.value = `width:${isize}px;height:${isize}px;`;

        const cart_bg = style.cart_btn_bg || 'rgba(255, 196, 0, 1)';
        const buy_bg = style.buy_btn_bg || 'rgba(255, 105, 0, 1)';
        const cart_color = style.cart_btn_color || 'rgba(255, 255, 255, 1)';
        const buy_color = style.buy_btn_color || 'rgba(255, 255, 255, 1)';
        const radius = style.btn_radius ?? 20;
        const cart_border = String(style.cart_btn_border || '');
        // 连体：左右按钮分别圆角；线框：加购描边
        let cart_radius = `border-radius:${radius}px;`;
        let buy_radius = `border-radius:${radius}px;`;
        if (theme.value === '2' && cart_btn_show.value) {
            cart_radius = `border-radius:${radius}px 0 0 ${radius}px;`;
            buy_radius = `border-radius:0 ${radius}px ${radius}px 0;`;
        }
        const cart_border_css = cart_border ? `border:1px solid ${cart_border};box-sizing:border-box;` : '';
        cart_btn_style.value = `background:${cart_bg};color:${cart_color};${cart_radius}${cart_border_css}`;
        buy_btn_style.value = `background:${buy_bg};color:${buy_color};${buy_radius}`;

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
.goods-bottom-nav {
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
    height: 3.6rem;
    line-height: 3.6rem;
    text-align: center;
    font-size: 1.3rem;
    font-weight: 500;
    white-space: nowrap;
}
.gap-8 {
    gap: 0.8rem;
}
</style>
