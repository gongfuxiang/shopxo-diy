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
                <template v-if="is_media">
                    <el-form-item label="背景色">
                        <color-picker v-model="form.indicator_media_bg" default-color="rgba(0, 0, 0, 0.45)"></color-picker>
                    </el-form-item>
                    <el-form-item label="颜色">
                        <color-picker v-model="form.indicator_media_color" default-color="rgba(255, 255, 255, 0.9)"></color-picker>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.indicator_media_size" :min="10" :max="24"></slider>
                    </el-form-item>
                    <el-form-item label="背景圆角">
                        <radius :value="form.indicator_media_radius"></radius>
                    </el-form-item>
                    <el-form-item label="背景边距">
                        <padding :value="form.indicator_media_padding"></padding>
                    </el-form-item>
                    <border-config
                        label="边线"
                        :size-max="50"
                        v-model:show="form.indicator_media_border_is_show"
                        v-model:color="form.indicator_media_border_color"
                        v-model:style="form.indicator_media_border_style"
                        v-model:size="form.indicator_media_border_size"
                    ></border-config>
                    <el-form-item label="选中背景">
                        <color-picker v-model="form.indicator_media_active_bg" default-color="rgba(255, 255, 255, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="选中颜色">
                        <color-picker v-model="form.indicator_media_active_color" default-color="rgba(51, 51, 51, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="选中字号">
                        <slider v-model="form.indicator_media_active_size" :min="10" :max="24"></slider>
                    </el-form-item>
                    <el-form-item label="选中圆角">
                        <radius :value="form.indicator_media_active_radius"></radius>
                    </el-form-item>
                    <el-form-item label="选中边距">
                        <padding :value="form.indicator_media_active_padding"></padding>
                    </el-form-item>
                    <border-config
                        label="选中边线"
                        :size-max="50"
                        v-model:show="form.indicator_media_active_border_is_show"
                        v-model:color="form.indicator_media_active_border_color"
                        v-model:style="form.indicator_media_active_border_style"
                        v-model:size="form.indicator_media_active_border_size"
                    ></border-config>
                </template>
                <template v-else-if="is_number">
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
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">视频控件</div>
                <el-form-item label="背景色">
                    <color-picker v-model="form.video_ctrl_bg" default-color="rgba(0, 0, 0, 0.45)"></color-picker>
                </el-form-item>
                <el-form-item label="图标颜色">
                    <color-picker v-model="form.video_ctrl_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="图标大小">
                    <slider v-model="form.video_ctrl_size" :min="12" :max="32"></slider>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.video_ctrl_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.video_ctrl_padding"></padding>
                </el-form-item>
                <el-form-item label="间距">
                    <slider v-model="form.video_ctrl_gap" :min="0" :max="24"></slider>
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
    content: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
const is_number = computed(() => String(props.content?.indicator_type || 'dot') === 'number');
const is_media = computed(() => String(props.content?.indicator_type || 'dot') === 'media');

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
if (form.indicator_num_padding == null || typeof form.indicator_num_padding !== 'object') {
    form.indicator_num_padding = { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 };
}
if (form.indicator_media_bg == null) {
    form.indicator_media_bg = 'rgba(0, 0, 0, 0.45)';
}
if (form.indicator_media_color == null) {
    form.indicator_media_color = 'rgba(255, 255, 255, 0.9)';
}
if (form.indicator_media_size == null || !(Number(form.indicator_media_size) > 0)) {
    form.indicator_media_size = 11;
}
fill_corner_radius(form, 'indicator_media_radius', 12);
if (!form.indicator_media_padding || typeof form.indicator_media_padding !== 'object') {
    form.indicator_media_padding = { ...old_padding, padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 2, padding_right: 2 };
}
if (form.indicator_media_border_is_show == null || form.indicator_media_border_is_show === '') {
    form.indicator_media_border_is_show = '0';
}
if (form.indicator_media_border_color == null) {
    form.indicator_media_border_color = 'rgba(255, 255, 255, 0.35)';
}
if (!form.indicator_media_border_style) {
    form.indicator_media_border_style = 'solid';
}
if (!form.indicator_media_border_size || typeof form.indicator_media_border_size !== 'object') {
    form.indicator_media_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
}
if (form.indicator_media_active_bg == null) {
    form.indicator_media_active_bg = 'rgba(255, 255, 255, 1)';
}
if (form.indicator_media_active_color == null) {
    form.indicator_media_active_color = 'rgba(51, 51, 51, 1)';
}
if (form.indicator_media_active_size == null || !(Number(form.indicator_media_active_size) > 0)) {
    form.indicator_media_active_size = form.indicator_media_size == null || !(Number(form.indicator_media_size) > 0) ? 11 : Number(form.indicator_media_size);
}
fill_corner_radius(form, 'indicator_media_active_radius', 10);
if (!form.indicator_media_active_padding || typeof form.indicator_media_active_padding !== 'object') {
    form.indicator_media_active_padding = { ...old_padding, padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 };
}
if (form.indicator_media_active_border_is_show == null || form.indicator_media_active_border_is_show === '') {
    form.indicator_media_active_border_is_show = '0';
}
if (form.indicator_media_active_border_color == null) {
    form.indicator_media_active_border_color = 'rgba(255, 255, 255, 1)';
}
if (!form.indicator_media_active_border_style) {
    form.indicator_media_active_border_style = 'solid';
}
if (!form.indicator_media_active_border_size || typeof form.indicator_media_active_border_size !== 'object') {
    form.indicator_media_active_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
}
if (form.video_ctrl_bg == null) {
    form.video_ctrl_bg = 'rgba(0, 0, 0, 0.45)';
}
if (form.video_ctrl_color == null) {
    form.video_ctrl_color = 'rgba(255, 255, 255, 1)';
}
fill_corner_radius(form, 'video_ctrl_radius', 14);
if (
    form.video_ctrl_radius &&
    typeof form.video_ctrl_radius === 'object' &&
    Number(form.video_ctrl_radius.radius) === 28 &&
    Number(form.video_ctrl_radius.radius_top_left) === 28 &&
    Number(form.video_ctrl_radius.radius_top_right) === 28 &&
    Number(form.video_ctrl_radius.radius_bottom_left) === 28 &&
    Number(form.video_ctrl_radius.radius_bottom_right) === 28
) {
    form.video_ctrl_radius = { radius: 14, radius_top_left: 14, radius_top_right: 14, radius_bottom_left: 14, radius_bottom_right: 14 };
}
if (!form.video_ctrl_padding || typeof form.video_ctrl_padding !== 'object') {
    form.video_ctrl_padding = { ...old_padding, padding: 6, padding_top: 6, padding_bottom: 6, padding_left: 6, padding_right: 6 };
} else if (
    Number(form.video_ctrl_padding.padding_top) === 12 &&
    Number(form.video_ctrl_padding.padding_bottom) === 12 &&
    Number(form.video_ctrl_padding.padding_left) === 12 &&
    Number(form.video_ctrl_padding.padding_right) === 12
) {
    form.video_ctrl_padding = { ...old_padding, padding: 6, padding_top: 6, padding_bottom: 6, padding_left: 6, padding_right: 6 };
}
if (form.video_ctrl_size == null || !(Number(form.video_ctrl_size) > 0) || Number(form.video_ctrl_size) === 16) {
    form.video_ctrl_size = 14;
}
if (form.video_ctrl_gap == null) {
    form.video_ctrl_gap = 8;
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
