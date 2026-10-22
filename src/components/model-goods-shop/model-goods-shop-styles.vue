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
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">店铺设置</div>
                <el-form-item label="Logo大小">
                    <slider v-model="form.logo_size" :min="24" :max="100"></slider>
                </el-form-item>
                <el-form-item label="Logo圆角">
                    <slider v-model="form.logo_radius" :min="0" :max="50"></slider>
                </el-form-item>
                <el-form-item label="店铺名称">
                    <color-text-size-group
                        v-model:color="form.name_color"
                        v-model:typeface="form.name_typeface"
                        v-model:size="form.name_size"
                        default-color="rgba(51, 51, 51, 1)"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="认证图标">
                    <div class="flex-col w gap-10">
                        <el-form-item label="大小" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.badge_size" :min="10" :max="40"></slider>
                        </el-form-item>
                        <el-form-item label="中间距" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.badge_gap" :min="0" :max="40"></slider>
                        </el-form-item>
                        <el-form-item label="右边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.badge_name_gap" :min="0" :max="40"></slider>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item label="店铺简介">
                    <color-text-size-group
                        v-model:color="form.desc_color"
                        v-model:size="form.desc_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="箭头">
                    <color-text-size-group
                        v-model:color="form.arrow_color"
                        v-model:size="form.arrow_size"
                        default-color="rgba(204, 204, 204, 1)"
                        slider-name="大小"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_padding } from '@/utils/common';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);

if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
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
fill_corner_radius(form, 'content_radius', 8);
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
if (form.logo_size == null) {
    form.logo_size = 48;
}
if (form.logo_radius == null) {
    form.logo_radius = 4;
}
if (form.name_color == null) {
    form.name_color = 'rgba(51, 51, 51, 1)';
}
if (form.name_typeface == null) {
    form.name_typeface = 'bold';
}
if (form.name_size == null) {
    form.name_size = 14;
}
if (form.badge_size == null) {
    form.badge_size = 16;
}
if (form.badge_gap == null) {
    form.badge_gap = 4;
}
if (form.badge_name_gap == null) {
    form.badge_name_gap = 4;
}
if (form.desc_color == null) {
    form.desc_color = 'rgba(153, 153, 153, 1)';
}
if (form.desc_size == null) {
    form.desc_size = 12;
}
if (form.arrow_color == null) {
    form.arrow_color = 'rgba(204, 204, 204, 1)';
}
if (form.arrow_size == null) {
    form.arrow_size = 14;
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
