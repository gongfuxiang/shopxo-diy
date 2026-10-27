<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">优惠条</div>
                <el-form-item label="背景">
                    <background-common
                        v-model:color_list="form.content_color_list"
                        v-model:direction="form.content_direction"
                        v-model:img_style="form.content_background_img_style"
                        v-model:img="form.content_background_img"
                        @mult_color_picker_event="content_bg_event"
                    />
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.content_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container v-if="is_border">
                <div class="mb-12">边框项</div>
                <el-form-item label="背景色">
                    <color-picker v-model="form.item_bg" default-color="rgba(255, 255, 255, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="边框色">
                    <color-picker v-model="form.item_border" default-color="rgba(255, 77, 109, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="颜色">
                    <color-picker v-model="form.text_color" default-color="rgba(255, 77, 109, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.item_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.item_padding"></padding>
                </el-form-item>
                <el-form-item label="间距">
                    <slider v-model="form.item_gap" :min="0" :max="50"></slider>
                </el-form-item>
            </card-container>
            <card-container v-else>
                <div class="mb-12">文字</div>
                <el-form-item label="颜色">
                    <color-picker v-model="form.text_color" default-color="rgba(255, 77, 109, 1)"></color-picker>
                </el-form-item>
                <el-form-item v-if="is_text" label="间距">
                    <slider v-model="form.item_gap" :min="0" :max="50"></slider>
                </el-form-item>
            </card-container>
            <template v-if="show_view">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">右侧查看</div>
                    <el-form-item label="颜色">
                        <color-picker v-model="form.view_color" default-color="rgba(153, 153, 153, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="背景色">
                        <color-picker v-model="form.view_bg" default-color=""></color-picker>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.view_padding"></padding>
                    </el-form-item>
                    <el-form-item label="箭头">
                        <color-picker v-model="form.arrow_color" default-color="rgba(153, 153, 153, 1)"></color-picker>
                    </el-form-item>
                </card-container>
            </template>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_padding } from '@/utils/common';
import { normalize_goods_discount_info_style } from '@/config/const/goods-detail-discount-info';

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
const is_border = computed(() => theme.value === '0');
const is_text = computed(() => theme.value === '1');
const show_view = computed(() => String(props.content?.view_show ?? '1') === '1');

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
normalize_goods_discount_info_style(form);
if (form.text_color == null) form.text_color = 'rgba(255, 77, 109, 1)';
if (form.text_size == null) form.text_size = 12;
if (form.item_gap == null) form.item_gap = 8;
if (form.item_bg == null) form.item_bg = 'rgba(255, 255, 255, 1)';
if (form.item_border == null) form.item_border = 'rgba(255, 77, 109, 1)';
if (form.view_color == null) form.view_color = 'rgba(153, 153, 153, 1)';
if (form.arrow_color == null) form.arrow_color = 'rgba(153, 153, 153, 1)';
if (form.arrow_size == null) form.arrow_size = 10;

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
