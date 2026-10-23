<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">卡片设置</div>
                <el-form-item label="卡片背景">
                    <background-common
                        v-model:color_list="form.content_color_list"
                        v-model:direction="form.content_direction"
                        v-model:img_style="form.content_background_img_style"
                        v-model:img="form.content_background_img"
                        @mult_color_picker_event="content_bg_event"
                    />
                </el-form-item>
                <el-form-item label="卡片圆角">
                    <radius :value="form.content_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
                <el-form-item label="边框">
                    <color-picker v-model="form.card_border" :default-color="border_default"></color-picker>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">等级图标</div>
                <el-form-item label="大小">
                    <slider v-model="form.icon_size" :min="16" :max="48"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">文案</div>
                <el-form-item label="颜色">
                    <color-picker v-model="form.text_color" :default-color="text_color_default"></color-picker>
                </el-form-item>
                <el-form-item label="字号">
                    <slider v-model="form.text_size" :max="100"></slider>
                </el-form-item>
                <el-form-item v-if="theme === '2'" label="左侧色条">
                    <color-picker v-model="form.accent_bar_color" default-color="rgba(242, 72, 84, 1)"></color-picker>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">金额</div>
                <el-form-item label="颜色">
                    <color-picker v-model="form.amount_color" :default-color="amount_color_default"></color-picker>
                </el-form-item>
                <el-form-item label="字号">
                    <slider v-model="form.amount_size" :max="100"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">推广按钮</div>
                <el-form-item label="颜色">
                    <color-picker v-model="form.action_color" :default-color="action_color_default"></color-picker>
                </el-form-item>
                <el-form-item label="字号">
                    <slider v-model="form.action_size" :max="100"></slider>
                </el-form-item>
                <el-form-item label="背景">
                    <color-picker v-model="form.action_bg" :default-color="action_bg_default"></color-picker>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.action_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.action_padding"></padding>
                </el-form-item>
                <border-config label="边线" :size-max="50" :default-color="action_color_default" v-model:show="form.action_border_is_show" v-model:color="form.action_border_color" v-model:style="form.action_border_style" v-model:size="form.action_border_size"></border-config>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_padding } from '@/utils/common';
import { distribution_action_pad, distribution_action_radius, distribution_theme0_border, ensure_distribution_action_border } from '@/config/const/plugins-goods-detail-distribution';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    content: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
const theme = computed(() => String(props.content?.theme ?? '0'));
const text_color_default = computed(() => (theme.value === '1' ? 'rgba(255, 220, 210, 1)' : theme.value === '2' ? 'rgba(51, 51, 51, 1)' : 'rgba(166, 58, 58, 1)'));
const amount_color_default = computed(() => (theme.value === '1' ? 'rgba(255, 196, 120, 1)' : 'rgba(230, 48, 48, 1)'));
const action_color_default = computed(() => (theme.value === '1' ? 'rgba(92, 28, 32, 1)' : 'rgba(255, 255, 255, 1)'));
const action_bg_default = computed(() => (theme.value === '1' ? 'rgba(255, 214, 170, 1)' : 'rgba(242, 72, 84, 1)'));
const border_default = computed(() => (theme.value === '0' ? distribution_theme0_border : ''));

if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: 'rgba(255, 241, 240, 1)', color_percentage: undefined }];
}
if (form.content_direction == null) {
    form.content_direction = '90deg';
}
if (!Array.isArray(form.content_background_img)) {
    form.content_background_img = [];
}
if (form.content_background_img_style == null) {
    form.content_background_img_style = '2';
}
fill_corner_radius(form, 'content_radius', 10);
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = {
        ...old_padding,
        padding: 10,
        padding_top: 10,
        padding_bottom: 10,
        padding_left: 12,
        padding_right: 12,
    };
}
if (form.icon_size == null) {
    form.icon_size = 28;
}
if (form.text_color == null) {
    form.text_color = 'rgba(166, 58, 58, 1)';
}
if (form.text_size == null) {
    form.text_size = 13;
}
if (form.amount_color == null) {
    form.amount_color = 'rgba(230, 48, 48, 1)';
}
if (form.amount_size == null) {
    form.amount_size = 15;
}
if (form.action_color == null) {
    form.action_color = 'rgba(255, 255, 255, 1)';
}
if (form.action_size == null) {
    form.action_size = 13;
}
if (form.action_bg == null) {
    form.action_bg = 'rgba(242, 72, 84, 1)';
}
if (form.action_radius == null || typeof form.action_radius !== 'object') {
    const radius = Number(form.action_radius);
    form.action_radius = distribution_action_radius(Number.isFinite(radius) ? radius : 20);
}
if (!form.action_padding || typeof form.action_padding !== 'object') {
    form.action_padding = distribution_action_pad();
}
ensure_distribution_action_border(form, action_color_default.value);
if (form.accent_bar_color == null) {
    form.accent_bar_color = 'rgba(242, 72, 84, 1)';
}

const content_bg_event = (arry: color_list[], type: number) => {
    form.content_color_list = arry;
    form.content_direction = type.toString();
};
const common_styles_update = (val: Object) => {
    form.common_style = val;
};
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
</style>
