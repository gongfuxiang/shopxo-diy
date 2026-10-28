<template>
    <div class="styles">
        <div v-if="navMode !== '1'" class="follow-tip">跟随系统时不能设置样式</div>
        <template v-else>
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">加入购物车</div>
                <el-form-item label="文字颜色">
                    <color-picker v-model="form.cart_btn_color" :default-color="btn_defaults.cart_btn_color"></color-picker>
                </el-form-item>
                <el-form-item label="背景">
                    <color-picker v-model="form.cart_btn_bg" :default-color="btn_defaults.cart_btn_bg"></color-picker>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.cart_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.cart_padding"></padding>
                </el-form-item>
                <border-config label="边线" :size-max="50" :default-color="btn_defaults.cart_btn_color" v-model:show="form.cart_border_is_show" v-model:color="form.cart_border_color" v-model:style="form.cart_border_style" v-model:size="form.cart_border_size"></border-config>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">立即购买</div>
                <el-form-item label="文字颜色">
                    <color-picker v-model="form.buy_btn_color" :default-color="btn_defaults.buy_btn_color"></color-picker>
                </el-form-item>
                <el-form-item label="背景">
                    <color-picker v-model="form.buy_btn_bg" :default-color="btn_defaults.buy_btn_bg"></color-picker>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.buy_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.buy_padding"></padding>
                </el-form-item>
                <border-config label="边线" :size-max="50" :default-color="btn_defaults.buy_btn_color" v-model:show="form.buy_border_is_show" v-model:color="form.buy_border_color" v-model:style="form.buy_border_style" v-model:size="form.buy_border_size"></border-config>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">图标设置</div>
                <el-form-item label="图标颜色">
                    <color-picker v-model="form.icon_color" default-color="rgba(51, 51, 51, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="文字颜色">
                    <color-picker v-model="form.icon_text_color" default-color="rgba(51, 51, 51, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="图标大小">
                    <slider v-model="form.icon_size" :min="14" :max="100"></slider>
                </el-form-item>
                <el-form-item label="文字大小">
                    <slider v-model="form.icon_text_size" :min="9" :max="50"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">收藏选中</div>
                <div class="tips mb-12">左侧收藏操作成功后，改用这里的图标和颜色。图标留空则继续用该项自己的图标，只改颜色。</div>
                <el-form-item label="图标">
                    <upload v-model="form.favor_active_img" v-model:icon-value="form.favor_active_icon" is-icon :limit="1" size="50"></upload>
                </el-form-item>
                <el-form-item label="图标颜色">
                    <color-picker v-model="form.favor_active_icon_color" default-color="rgba(255, 0, 54, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="文字颜色">
                    <color-picker v-model="form.favor_active_text_color" default-color="rgba(255, 0, 54, 1)"></color-picker>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <!-- 通用：底部背景 / 内边距 / 外边距 / 圆角 / 边框 / 阴影 -->
        <common-styles :value="form.common_style" :is-floating-up="false" @update:value="common_styles_update" />
        </template>
    </div>
</template>
<script setup lang="ts">
import defaultCommon from '@/config/const/index';
import { ensure_goods_bottom_btn_box, goods_bottom_theme_btn_defaults } from '@/config/const/goods-detail-buy-nav';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    theme: {
        type: String,
        default: '0',
    },
    navMode: {
        type: String,
        default: '0',
    },
});

const form = reactive(props.value);
const btn_defaults = computed(() => goods_bottom_theme_btn_defaults(props.theme));
ensure_goods_bottom_btn_box(form, props.theme);

if (form.cart_btn_bg == null) form.cart_btn_bg = btn_defaults.value.cart_btn_bg;
if (form.buy_btn_bg == null) form.buy_btn_bg = btn_defaults.value.buy_btn_bg;
if (form.cart_btn_color == null) form.cart_btn_color = btn_defaults.value.cart_btn_color;
if (form.buy_btn_color == null) form.buy_btn_color = btn_defaults.value.buy_btn_color;
if (form.cart_btn_border == null) form.cart_btn_border = btn_defaults.value.cart_btn_border;
if (form.icon_color == null) form.icon_color = 'rgba(51, 51, 51, 1)';
if (form.icon_text_color == null) form.icon_text_color = 'rgba(51, 51, 51, 1)';
if (form.icon_size == null) form.icon_size = 20;
if (form.icon_text_size == null) form.icon_text_size = 10;
if (form.favor_active_icon == null) form.favor_active_icon = 'heart';
if (!Array.isArray(form.favor_active_img)) form.favor_active_img = [];
if (form.favor_active_icon_color == null) form.favor_active_icon_color = 'rgba(255, 0, 54, 1)';
if (form.favor_active_text_color == null) form.favor_active_text_color = 'rgba(255, 0, 54, 1)';
if (form.btn_radius == null) form.btn_radius = btn_defaults.value.btn_radius;
// 补齐通用样式字段（合并到原对象，避免打断引用）
if (!form.common_style || typeof form.common_style !== 'object') {
    form.common_style = { ...defaultCommon };
} else {
    Object.assign(form.common_style, { ...defaultCommon, ...form.common_style });
}

const common_styles_update = (val: any) => {
    form.common_style = val;
};
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
.follow-tip {
    padding: 24px 16px;
    color: #999;
    font-size: 13px;
    line-height: 1.6;
}
.tips {
    color: #999;
    font-size: 12px;
    line-height: 1.6;
}
</style>
