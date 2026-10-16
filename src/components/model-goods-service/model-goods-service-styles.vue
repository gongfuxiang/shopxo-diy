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
                <el-form-item v-if="theme !== '1'" label="行间距">
                    <slider v-model="form.row_gap" :min="4" :max="28"></slider>
                </el-form-item>
                <el-form-item v-if="theme === '1'" label="分割线">
                    <color-picker v-model="form.divider_color" default-color="rgba(240, 240, 240, 1)"></color-picker>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">文案设置</div>
                <el-form-item label="标签">
                    <color-text-size-group
                        v-model:color="form.label_color"
                        v-model:size="form.label_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="宽度" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.label_width" :min="28" :max="64"></slider>
                        </el-form-item>
                        <template v-if="theme === '2'">
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.label_bg"></color-picker>
                            </el-form-item>
                            <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                                <slider v-model="form.label_radius" :min="0" :max="12"></slider>
                            </el-form-item>
                        </template>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item label="内容">
                    <color-text-size-group
                        v-model:color="form.value_color"
                        v-model:size="form.value_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="活动标签">
                    <color-text-size-group
                        v-model:color="form.tag_color"
                        v-model:size="form.tag_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.tag_bg" default-color="rgba(255, 240, 240, 1)"></color-picker>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.tag_radius" :min="0" :max="20"></slider>
                        </el-form-item>
                    </color-text-size-group>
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
if (form.content_radius == null) {
    form.content_radius = 16;
}
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = {
        ...old_padding,
        padding: 14,
        padding_top: 14,
        padding_bottom: 14,
        padding_left: 14,
        padding_right: 14,
    };
}
if (form.row_gap == null) {
    form.row_gap = 14;
}
if (form.divider_color == null) {
    form.divider_color = 'rgba(240, 240, 240, 1)';
}
if (form.label_color == null) {
    form.label_color = 'rgba(153, 153, 153, 1)';
}
if (form.label_size == null) {
    form.label_size = 13;
}
if (form.label_width == null) {
    form.label_width = 36;
}
if (form.label_bg == null) {
    form.label_bg = 'rgba(245, 245, 245, 1)';
}
if (form.label_radius == null) {
    form.label_radius = 4;
}
if (form.value_color == null) {
    form.value_color = 'rgba(51, 51, 51, 1)';
}
if (form.value_size == null) {
    form.value_size = 13;
}
if (form.tag_bg == null) {
    form.tag_bg = 'rgba(255, 240, 240, 1)';
}
if (form.tag_color == null) {
    form.tag_color = 'rgba(255, 77, 79, 1)';
}
if (form.tag_size == null) {
    form.tag_size = 11;
}
if (form.tag_radius == null) {
    form.tag_radius = 12;
}
if (form.arrow_color == null) {
    form.arrow_color = 'rgba(204, 204, 204, 1)';
}
if (form.arrow_size == null) {
    form.arrow_size = 12;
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
