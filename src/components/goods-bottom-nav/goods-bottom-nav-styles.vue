<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">按钮设置</div>
                <el-form-item label="加购背景">
                    <color-picker v-model="form.cart_btn_bg" :default-color="btn_defaults.cart_btn_bg"></color-picker>
                </el-form-item>
                <el-form-item label="加购文字">
                    <color-picker v-model="form.cart_btn_color" :default-color="btn_defaults.cart_btn_color"></color-picker>
                </el-form-item>
                <el-form-item label="加购描边">
                    <color-picker v-model="form.cart_btn_border" :default-color="btn_defaults.cart_btn_border"></color-picker>
                </el-form-item>
                <el-form-item label="购买背景">
                    <color-picker v-model="form.buy_btn_bg" :default-color="btn_defaults.buy_btn_bg"></color-picker>
                </el-form-item>
                <el-form-item label="购买文字">
                    <color-picker v-model="form.buy_btn_color" :default-color="btn_defaults.buy_btn_color"></color-picker>
                </el-form-item>
                <el-form-item label="按钮圆角">
                    <slider v-model="form.btn_radius" :min="0" :max="30"></slider>
                </el-form-item>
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
                    <slider v-model="form.icon_size" :min="14" :max="32"></slider>
                </el-form-item>
                <el-form-item label="文字大小">
                    <slider v-model="form.icon_text_size" :min="9" :max="14"></slider>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <!-- 通用：底部背景 / 内边距 / 外边距 / 圆角 / 边框 / 阴影 -->
        <common-styles :value="form.common_style" :is-floating-up="false" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import defaultCommon from '@/config/const/index';
import { goods_bottom_theme_btn_defaults } from '@/config/const/goods-bottom-nav';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    theme: {
        type: String,
        default: '0',
    },
});

const form = reactive(props.value);
const btn_defaults = computed(() => goods_bottom_theme_btn_defaults(props.theme));

if (form.cart_btn_bg == null) form.cart_btn_bg = btn_defaults.value.cart_btn_bg;
if (form.buy_btn_bg == null) form.buy_btn_bg = btn_defaults.value.buy_btn_bg;
if (form.cart_btn_color == null) form.cart_btn_color = btn_defaults.value.cart_btn_color;
if (form.buy_btn_color == null) form.buy_btn_color = btn_defaults.value.buy_btn_color;
if (form.cart_btn_border == null) form.cart_btn_border = btn_defaults.value.cart_btn_border;
if (form.icon_color == null) form.icon_color = 'rgba(51, 51, 51, 1)';
if (form.icon_text_color == null) form.icon_text_color = 'rgba(51, 51, 51, 1)';
if (form.icon_size == null) form.icon_size = 20;
if (form.icon_text_size == null) form.icon_text_size = 10;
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
</style>
