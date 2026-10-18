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
                    <slider v-model="form.content_radius" :min="0" :max="24"></slider>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">角标设置</div>
                <div class="tips mb-12">角标内容由后台下发，此处仅配置样式</div>
                <el-form-item label="角标文字">
                    <color-text-size-group
                        v-model:color="form.badge_color"
                        v-model:size="form.badge_size"
                        default-color="rgba(232, 211, 176, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.badge_bg" default-color="rgba(43, 43, 43, 1)"></color-picker>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">文案设置</div>
                <el-form-item label="主文案">
                    <color-text-size-group
                        v-model:color="form.text_color"
                        v-model:size="form.text_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="金额">
                    <color-text-size-group
                        v-model:color="form.amount_color"
                        v-model:typeface="form.amount_weight"
                        v-model:size="form.amount_size"
                        default-color="rgba(255, 90, 70, 1)"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="theme === '2'" label="左侧色条">
                    <color-picker v-model="form.accent_bar_color" default-color="rgba(196, 122, 58, 1)"></color-picker>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">按钮设置</div>
                <el-form-item label="按钮文字">
                    <color-text-size-group
                        v-model:color="form.action_color"
                        v-model:size="form.action_size"
                        default-color="rgba(196, 122, 58, 1)"
                        :type-list="['color', 'size']"
                    >
                        <template v-if="theme !== '0'">
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.action_bg"></color-picker>
                            </el-form-item>
                            <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                                <slider v-model="form.action_radius" :min="0" :max="24"></slider>
                            </el-form-item>
                        </template>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item v-if="theme === '0'" label="按钮图标">
                    <slider v-model="form.action_icon_size" :min="8" :max="20"></slider>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { old_padding } from '@/utils/common';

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
if (form.content_radius == null) {
    form.content_radius = 10;
}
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
if (form.badge_bg == null) {
    form.badge_bg = 'rgba(43, 43, 43, 1)';
}
if (form.badge_color == null) {
    form.badge_color = 'rgba(232, 211, 176, 1)';
}
if (form.badge_size == null) {
    form.badge_size = 10;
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
if (form.action_bg == null) {
    form.action_bg = 'rgba(196, 122, 58, 1)';
}
if (form.action_radius == null) {
    form.action_radius = 14;
}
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
.tips {
    color: #bbb;
    font-size: 11px;
    line-height: 1.5;
}
</style>
