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
                <div class="mb-12">图标</div>
                <el-form-item label="背景样式">
                    <el-radio-group v-model="form.badge_shape">
                        <el-radio value="badge">角标</el-radio>
                        <el-radio value="plain">普通</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="背景">
                    <color-picker v-model="form.badge_bg" default-color="rgba(43, 43, 43, 1)"></color-picker>
                </el-form-item>
                <el-form-item v-if="!badge_is_img" label="颜色">
                    <color-picker v-model="form.badge_color" default-color="rgba(232, 211, 176, 1)"></color-picker>
                </el-form-item>
                <el-form-item v-if="badge_is_img" label="图片大小">
                    <slider v-model="form.badge_icon_size" :min="12" :max="40"></slider>
                </el-form-item>
                <el-form-item v-else label="字号">
                    <slider v-model="badge_size" :max="100"></slider>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.badge_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.badge_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">文案设置</div>
                <el-form-item label="主文案">
                    <color-picker v-model="form.text_color" default-color="rgba(51, 51, 51, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="字号">
                    <slider v-model="form.text_size" :max="100"></slider>
                </el-form-item>
                <el-form-item v-if="theme === '2'" label="左侧色条">
                    <color-picker v-model="form.accent_bar_color" default-color="rgba(196, 122, 58, 1)"></color-picker>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">右侧按钮</div>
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
import { ensure_paid_member_action_border, paid_member_action_pad, paid_member_action_radius, paid_member_badge_padding, paid_member_badge_radius, paid_member_theme0_border } from '@/config/const/plugins-goods-detail-vip-tips';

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
const badge_type = computed(() => (String(props.content?.badge_type) === 'icon' ? 'icon' : 'text'));
const badge_is_img = computed(() => badge_type.value === 'icon' && Array.isArray(props.content?.badge_img) && props.content.badge_img.length > 0);
const badge_size = computed({
    get: () => (badge_type.value === 'icon' ? form.badge_icon_size : form.badge_size),
    set: (val: number) => {
        if (badge_type.value === 'icon') {
            form.badge_icon_size = val;
        } else {
            form.badge_size = val;
        }
    },
});
const action_color_default = computed(() => (theme.value === '1' ? 'rgba(43, 43, 43, 1)' : theme.value === '2' ? 'rgba(255, 255, 255, 1)' : 'rgba(196, 122, 58, 1)'));
const action_bg_default = computed(() => (theme.value === '1' ? 'rgba(232, 211, 176, 1)' : theme.value === '2' ? 'rgba(196, 122, 58, 1)' : ''));
const border_default = computed(() => (theme.value === '0' ? paid_member_theme0_border : theme.value === '2' ? 'rgba(0, 0, 0, 0.06)' : ''));

if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: 'rgba(255, 243, 214, 1)', color_percentage: undefined }];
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
        padding_left: 10,
        padding_right: 10,
    };
}
if (form.badge_shape !== 'badge' && form.badge_shape !== 'plain') {
    form.badge_shape = String(props.content?.theme ?? '0') === '0' ? 'badge' : 'plain';
}
if (form.badge_bg === undefined) {
    form.badge_bg = 'rgba(43, 43, 43, 1)';
}
if (form.badge_color == null) {
    form.badge_color = 'rgba(232, 211, 176, 1)';
}
if (form.badge_size == null) {
    form.badge_size = 10;
}
if (!form.badge_padding || typeof form.badge_padding !== 'object') {
    form.badge_padding = paid_member_badge_padding();
}
if (!form.badge_radius || typeof form.badge_radius !== 'object') {
    form.badge_radius = paid_member_badge_radius();
}
if (form.badge_icon_size == null) {
    form.badge_icon_size = 14;
}
if (form.text_color == null) {
    form.text_color = 'rgba(51, 51, 51, 1)';
}
if (form.text_size == null) {
    form.text_size = 12;
}
if (form.amount_color == null) {
    form.amount_color = 'rgba(255, 90, 70, 1)';
}
if (form.amount_size == null) {
    form.amount_size = 13;
}
if (form.amount_weight == null) {
    form.amount_weight = 'bold';
}
if (form.action_color == null) {
    form.action_color = 'rgba(196, 122, 58, 1)';
}
if (form.action_size == null) {
    form.action_size = 12;
}
if (form.action_icon_size == null) {
    form.action_icon_size = 11;
}
if (form.action_bg === undefined) {
    form.action_bg = '';
}
if (form.action_radius == null || typeof form.action_radius !== 'object') {
    const n = Number(form.action_radius);
    form.action_radius = paid_member_action_radius(Number.isFinite(n) ? n : 0);
}
if (!form.action_padding || typeof form.action_padding !== 'object') {
    form.action_padding = paid_member_action_pad(String(props.content?.theme ?? '0'));
}
ensure_paid_member_action_border(form, action_color_default.value);
if (form.accent_bar_color == null) {
    form.accent_bar_color = 'rgba(196, 122, 58, 1)';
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
:deep(.form-item-child-label > .el-form-item__label) {
    width: calc(3em + 12px) !important;
    white-space: nowrap;
}
</style>
