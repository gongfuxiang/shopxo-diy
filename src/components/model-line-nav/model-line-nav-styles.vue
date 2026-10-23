<template>
    <div class="styles">
        <el-form :model="form" label-width="100">
            <card-container>
                <div class="mb-12">内容设置</div>
                <el-form-item label="内容背景">
                    <background-common
                        v-model:color_list="form.content_color_list"
                        v-model:direction="form.content_direction"
                        v-model:img_style="form.content_background_img_style"
                        v-model:img="form.content_background_img"
                        @mult_color_picker_event="content_bg_event"
                    />
                </el-form-item>
                <el-form-item label="内容圆角">
                    <radius :value="form.content_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">入口设置</div>
                <el-form-item label="文字">
                    <color-text-size-group
                        v-model:color="form.item_color"
                        v-model:typeface="form.item_weight"
                        v-model:size="form.item_size"
                        default-color="rgba(232, 220, 196, 1)"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="图标">
                    <color-text-size-group
                        v-model:color="form.icon_color"
                        v-model:size="form.icon_size"
                        default-color="rgba(232, 220, 196, 1)"
                        slider-name="大小"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="图文间距">
                    <slider v-model="form.icon_text_gap" :min="0" :max="24"></slider>
                </el-form-item>
                <el-form-item label="项内边距">
                    <padding :value="form.item_padding"></padding>
                </el-form-item>
                <el-form-item label="竖向分割线">
                    <color-text-size-group
                        v-model:color="form.divider_v_color"
                        v-model:size="form.divider_v_width"
                        default-color="rgba(232, 220, 196, 0.35)"
                        slider-name="宽度"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <margin :value="form.divider_v_margin"></margin>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item label="横向分割线">
                    <color-text-size-group
                        v-model:color="form.divider_h_color"
                        v-model:size="form.divider_h_height"
                        default-color="rgba(232, 220, 196, 0.35)"
                        slider-name="高度"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <margin :value="form.divider_h_margin"></margin>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_margin, old_padding } from '@/utils/common';
import { ensure_line_nav_background } from '@/config/const/line-nav';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
const valid_directions = ['90deg', '180deg', '45deg', '315deg'];
if (!valid_directions.includes(form.content_direction)) {
    form.content_direction = '90deg';
}
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = {
        padding: 12,
        padding_top: 12,
        padding_bottom: 12,
        padding_left: 12,
        padding_right: 12,
    };
}
if (form.item_color == null) {
    form.item_color = 'rgba(232, 220, 196, 1)';
}
if (form.item_size == null) {
    form.item_size = 13;
}
if (form.item_weight == null) {
    form.item_weight = '400';
}
if (form.icon_color == null) {
    form.icon_color = 'rgba(232, 220, 196, 1)';
}
if (form.icon_size == null) {
    form.icon_size = 18;
}
if (form.icon_text_gap == null) {
    form.icon_text_gap = form.item_gap ?? 8;
}
if (!form.item_padding || typeof form.item_padding !== 'object') {
    form.item_padding = {
        ...old_padding,
        padding_left: 8,
        padding_right: 8,
    };
}
if (form.divider_v_color == null) {
    form.divider_v_color = form.divider_color || 'rgba(232, 220, 196, 0.35)';
}
if (form.divider_v_width == null) {
    form.divider_v_width = form.divider_width ?? 1;
}
if (!form.divider_v_margin || typeof form.divider_v_margin !== 'object') {
    form.divider_v_margin =
        form.divider_margin && typeof form.divider_margin === 'object'
            ? form.divider_margin
            : {
                  ...old_margin,
                  margin_top: 4,
                  margin_bottom: 4,
              };
}
if (form.divider_h_color == null) {
    form.divider_h_color = form.divider_color || 'rgba(232, 220, 196, 0.35)';
}
if (form.divider_h_height == null) {
    form.divider_h_height = 1;
}
if (!form.divider_h_margin || typeof form.divider_h_margin !== 'object') {
    form.divider_h_margin = {
        ...old_margin,
        margin_left: 12,
        margin_right: 12,
    };
}
fill_corner_radius(form, 'content_radius', 12);
if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: 'rgba(44, 51, 68, 1)', color_percentage: undefined }];
}
if (!Array.isArray(form.content_background_img)) {
    form.content_background_img = [];
}
ensure_line_nav_background(form);
if (form.content_background_img_style == null) {
    form.content_background_img_style = '4';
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
    color: #999;
}
</style>
