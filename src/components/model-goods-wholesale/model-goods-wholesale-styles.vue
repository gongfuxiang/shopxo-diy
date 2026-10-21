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
                <div class="mb-12">阶梯设置</div>
                <el-form-item label="主色">
                    <color-picker v-model="form.accent_color"></color-picker>
                </el-form-item>
                <el-form-item label="数字大小">
                    <slider v-model="form.value_size" :min="14" :max="32"></slider>
                </el-form-item>
                <el-form-item label="价格符号">
                    <color-text-size-group
                        v-model:color="form.symbol_color"
                        v-model:size="form.symbol_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="折">
                    <color-text-size-group
                        v-model:color="form.unit_color"
                        v-model:size="form.unit_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="说明文字">
                    <color-text-size-group
                        v-model:color="form.desc_color"
                        v-model:size="form.desc_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <template v-if="more_on">
                    <el-form-item label="更多文字">
                        <color-text-size-group
                            v-model:color="form.more_color"
                            v-model:size="form.more_size"
                            default-color="rgba(153, 153, 153, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="更多图标">
                        <color-text-size-group
                            v-model:color="form.more_icon_color"
                            v-model:size="form.more_icon_size"
                            default-color="rgba(153, 153, 153, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                </template>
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
const more_on = computed(() => props.content?.more_show !== false);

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
    form.content_radius = 0;
}
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = {
        ...old_padding,
        padding: 12,
        padding_top: 14,
        padding_bottom: 14,
        padding_left: 8,
        padding_right: 8,
    };
}
if (form.accent_color == null) {
    form.accent_color = 'rgba(255, 77, 79, 1)';
}
if (form.value_size == null) {
    form.value_size = 22;
}
if (form.symbol_color == null) {
    form.symbol_color = 'rgba(255, 77, 79, 1)';
}
if (form.symbol_size == null) {
    form.symbol_size = 13;
}
if (form.unit_color == null) {
    form.unit_color = 'rgba(153, 153, 153, 1)';
}
if (form.unit_size == null) {
    form.unit_size = 12;
}
if (form.desc_color == null) {
    form.desc_color = 'rgba(153, 153, 153, 1)';
}
if (form.desc_size == null) {
    form.desc_size = 12;
}
if (form.more_color == null) {
    form.more_color = 'rgba(153, 153, 153, 1)';
}
if (form.more_size == null) {
    form.more_size = 12;
}
if (form.more_icon_color == null) {
    form.more_icon_color = 'rgba(153, 153, 153, 1)';
}
if (form.more_icon_size == null) {
    form.more_icon_size = 12;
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
