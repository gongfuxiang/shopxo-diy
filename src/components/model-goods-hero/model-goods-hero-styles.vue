<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">相册设置</div>
                <el-form-item label="样式">
                    <el-radio-group v-model="form.hero_height_mode">
                        <el-radio value="square">正方形</el-radio>
                        <el-radio value="screen">屏幕高度比例</el-radio>
                        <el-radio value="custom">自定义</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.hero_height_mode === 'custom'" label="高度">
                    <slider v-model="form.hero_height" :min="160" :max="600"></slider>
                </el-form-item>
                <el-form-item v-else-if="form.hero_height_mode === 'screen'" label="高度比例">
                    <slider v-model="form.hero_height_ratio" :min="20" :max="100"></slider>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.content_radius"></radius>
                </el-form-item>
                <el-form-item label="占位底色">
                    <background-common
                        v-model:color_list="form.content_color_list"
                        v-model:direction="form.content_direction"
                        @mult_color_picker_event="content_bg_event"
                    />
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">指示器</div>
                <template v-if="is_number">
                    <el-form-item label="数字颜色">
                        <color-picker v-model="form.indicator_num_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="背景色">
                        <color-picker v-model="form.indicator_num_bg" default-color="rgba(0, 0, 0, 0.45)"></color-picker>
                    </el-form-item>
                    <el-form-item label="数字大小">
                        <slider v-model="form.indicator_num_size" :min="10" :max="24"></slider>
                    </el-form-item>
                    <el-form-item label="背景圆角">
                        <slider v-model="form.indicator_num_radius" :min="0" :max="20"></slider>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.indicator_num_padding"></padding>
                    </el-form-item>
                </template>
                <template v-else>
                    <el-form-item label="选中色">
                        <color-picker v-model="form.accent_color" default-color="rgba(255, 77, 79, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="未选中">
                        <color-picker v-model="form.indicator_color" default-color="rgba(255, 255, 255, 0.75)"></color-picker>
                    </el-form-item>
                </template>
                <el-form-item label="靠边间距">
                    <slider v-model="form.indicator_bottom" :min="0" :max="200"></slider>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius } from '@/utils/common';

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
const is_number = computed(() => String(props.content?.indicator_type || 'dot') === 'number');

if (!form.common_style || typeof form.common_style !== 'object') {
    form.common_style = {};
}
if (form.hero_height_mode === 'fixed') {
    form.hero_height_mode = 'custom';
} else if (!['square', 'screen', 'custom'].includes(String(form.hero_height_mode))) {
    form.hero_height_mode = 'square';
}
if (form.hero_height == null || !(Number(form.hero_height) > 0)) {
    form.hero_height = 375;
}
if (form.hero_height_ratio == null || !(Number(form.hero_height_ratio) > 0)) {
    form.hero_height_ratio = 50;
}
fill_corner_radius(form, 'content_radius', 0);
if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: 'rgba(244, 252, 255, 1)', color_percentage: undefined }];
}
// length===0 表示用户清空，不再回填占位底色
if (form.content_direction == null) {
    form.content_direction = '90deg';
}
if (form.accent_color == null) {
    form.accent_color = 'rgba(255, 77, 79, 1)';
}
if (form.indicator_color == null) {
    form.indicator_color = 'rgba(255, 255, 255, 0.75)';
}
if (form.indicator_bottom == null) {
    form.indicator_bottom = 16;
}
if (form.indicator_num_color == null) {
    form.indicator_num_color = 'rgba(255, 255, 255, 1)';
}
if (form.indicator_num_bg == null) {
    form.indicator_num_bg = 'rgba(0, 0, 0, 0.45)';
}
if (form.indicator_num_radius == null) {
    form.indicator_num_radius = 10;
}
if (form.indicator_num_size == null) {
    form.indicator_num_size = 12;
}
if (!form.indicator_num_padding || typeof form.indicator_num_padding !== 'object') {
    form.indicator_num_padding = { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 };
}

const content_bg_event = (arry: color_list[]) => {
    form.content_color_list = arry;
};
const common_styles_update = (value: any) => {
    form.common_style = value;
};
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
</style>
