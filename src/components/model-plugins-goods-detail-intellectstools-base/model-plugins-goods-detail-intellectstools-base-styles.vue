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
                <border-config label="边线" :size-max="20" default-color="rgba(255, 226, 224, 1)" v-model:show="form.card_border_is_show" v-model:color="form.card_border_color" v-model:style="form.card_border_style" v-model:size="form.card_border_size"></border-config>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">文字设置</div>
                <el-form-item label="标题">
                    <color-text-size-group v-model:color="form.title_color" v-model:size="form.title_size" default-color="rgba(221, 81, 76, 1)" :type-list="['color', 'size']"></color-text-size-group>
                </el-form-item>
                <el-form-item label="标题加粗">
                    <el-switch v-model="form.title_bold" active-value="1" inactive-value="0" />
                </el-form-item>
                <el-form-item label="内容">
                    <color-text-size-group v-model:color="form.text_color" v-model:size="form.text_size" default-color="rgba(221, 81, 76, 1)" :type-list="['color', 'size']"></color-text-size-group>
                </el-form-item>
                <el-form-item label="图标">
                    <color-text-size-group v-model:color="form.icon_color" v-model:size="form.icon_size" default-color="rgba(221, 81, 76, 1)" slider-name="大小" :type-list="icon_type_list"></color-text-size-group>
                </el-form-item>
                <border-config label="分割线" type="line" :size-max="20" default-color="rgba(255, 226, 224, 1)" v-model:show="form.line_is_show" v-model:color="form.line_color" v-model:style="form.line_style" v-model:line-size="form.line_size"></border-config>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_padding } from '@/utils/common';
import { ensure_tips_card_border, ensure_tips_line } from '@/config/const/goods-detail-tips-border';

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
const icon_is_image = computed(() => Array.isArray(props.content?.icon_img) && !!props.content.icon_img[0]?.url);
const icon_type_list = computed(() => (icon_is_image.value ? ['size'] : ['color', 'size']));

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
fill_corner_radius(form, 'content_radius', 8);
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = {
        ...old_padding,
        padding: 8,
        padding_top: 8,
        padding_bottom: 8,
        padding_left: 10,
        padding_right: 10,
    };
}
if (form.text_color == null) {
    form.text_color = 'rgba(221, 81, 76, 1)';
}
if (form.text_size == null) {
    form.text_size = 12;
}
if (form.title_color == null) {
    form.title_color = 'rgba(221, 81, 76, 1)';
}
if (form.title_size == null) {
    form.title_size = 13;
}
if (form.title_bold == null || form.title_bold === '') {
    form.title_bold = '1';
}
if (form.icon_color == null) {
    form.icon_color = 'rgba(221, 81, 76, 1)';
}
if (form.icon_size == null) {
    form.icon_size = 16;
}
ensure_tips_line(form, '0', 'rgba(255, 226, 224, 1)', 'solid');
ensure_tips_card_border(form, '0', 'rgba(255, 226, 224, 1)', 'solid');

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
