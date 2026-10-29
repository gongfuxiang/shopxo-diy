<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">标题样式</div>
                <el-form-item label="头部背景">
                    <color-picker v-model="form.header_bg" default-color=""></color-picker>
                </el-form-item>
                <el-form-item label="头部内边距">
                    <padding :value="form.header_padding"></padding>
                </el-form-item>
                <el-form-item v-if="title_visible" label="文字颜色">
                    <color-picker v-model="form.title_color" default-color="rgba(51, 51, 51, 1)"></color-picker>
                </el-form-item>
                <el-form-item v-if="title_visible" label="字体大小">
                    <slider v-model="form.title_size" :min="12" :max="24"></slider>
                </el-form-item>
                <el-form-item v-if="title_visible" label="字重">
                    <el-radio-group v-model="form.title_weight">
                        <el-radio value="normal">常规</el-radio>
                        <el-radio value="bold">加粗</el-radio>
                    </el-radio-group>
                </el-form-item>
                <template v-if="title_bar_show === '1'">
                    <template v-if="title_bar_type === 'line'">
                        <el-form-item label="装饰竖条">
                            <el-form-item label="上色" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.title_bar_color" default-color="rgba(255, 77, 99, 1)"></color-picker>
                            </el-form-item>
                            <el-form-item label="下色" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.title_bar_color_end" default-color="rgba(255, 176, 192, 1)"></color-picker>
                            </el-form-item>
                        </el-form-item>
                    </template>
                    <template v-else>
                        <el-form-item label="装饰大小">
                            <slider v-model="form.title_bar_size" :min="10" :max="100"></slider>
                        </el-form-item>
                        <el-form-item v-if="has_title_bar_icon" label="图标颜色">
                            <color-picker v-model="form.title_bar_icon_color" default-color="rgba(255, 77, 99, 1)"></color-picker>
                        </el-form-item>
                    </template>
                </template>
                <el-form-item label="下方间距">
                    <slider v-model="form.header_gap" :min="0" :max="40"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">内容区</div>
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
                <div class="mb-12">关联商品</div>
                <el-form-item label="商品间距">
                    <slider v-model="form.gap" :min="0" :max="40"></slider>
                </el-form-item>
                <el-form-item label="封面大小">
                    <slider v-model="form.goods_img_size" :min="50" :max="140"></slider>
                </el-form-item>
                <el-form-item label="封面圆角">
                    <slider v-model="form.goods_img_radius" :min="0" :max="40"></slider>
                </el-form-item>
                <el-form-item v-if="show_goods_title" label="商品标题">
                    <color-text-size-group
                        v-model:color="form.goods_title_color"
                        v-model:size="form.goods_title_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="商品价格">
                    <color-text-size-group
                        v-model:color="form.goods_price_color"
                        v-model:size="form.goods_price_size"
                        default-color="rgba(255, 77, 99, 1)"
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
import { fill_corner_radius, old_padding, content_padding_10, migrate_content_padding_to_10 } from '@/utils/common';
const props = defineProps({
    value: { type: Object, default: () => ({}) },
    content: { type: Object, default: () => ({}) },
});
const form = reactive(props.value);
const content = computed(() => props.content || {});
// 样式面板不写 content，避免与预览 deep watch 互相触发

const title_visible = computed(() => String(content.value.title_show ?? '1') !== '0');
const title_bar_show = computed(() => (String(content.value.title_bar_show ?? '1') === '0' ? '0' : '1'));
const title_bar_type = computed(() => (content.value.title_bar_type === 'img-icon' ? 'img-icon' : 'line'));
const has_title_bar_icon = computed(() => !!content.value.title_bar_icon && !((content.value.title_bar_img || []) as any[]).length);
const show_goods_title = computed(() => Array.isArray(content.value.field_show) && content.value.field_show.includes('goods_title'));

if (!Array.isArray(form.content_color_list)) form.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
if (form.content_direction == null) form.content_direction = '90deg';
if (!Array.isArray(form.content_background_img)) form.content_background_img = [];
if (form.content_background_img_style == null) form.content_background_img_style = '2';
fill_corner_radius(form, 'content_radius', 8);
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = content_padding_10();
}
migrate_content_padding_to_10(form);
if (!form.header_padding || typeof form.header_padding !== 'object') {
    form.header_padding = { ...old_padding, padding: 0, padding_top: 0, padding_bottom: 0, padding_left: 0, padding_right: 0 };
} else if (
    form.header_padding_ready !== true &&
    Number(form.header_padding.padding_top) === 14 &&
    Number(form.header_padding.padding_bottom) === 10
) {
    // 清掉早期默认头部内边距，间距只留给「下方间距」
    form.header_padding.padding = 0;
    form.header_padding.padding_top = 0;
    form.header_padding.padding_bottom = 0;
    form.header_padding.padding_left = 0;
    form.header_padding.padding_right = 0;
    form.header_padding_ready = true;
} else if (form.header_padding_ready !== true) {
    form.header_padding_ready = true;
}
if (form.header_gap == null) form.header_gap = 8;
if (form.title_bar_size == null) form.title_bar_size = 14;
if (form.title_bar_icon_color == null) form.title_bar_icon_color = 'rgba(255, 77, 99, 1)';
if (form.gap == null) form.gap = 10;
if (form.goods_img_size == null) form.goods_img_size = 90;
if (form.goods_img_radius == null) form.goods_img_radius = 6;
if (form.goods_title_color == null) form.goods_title_color = 'rgba(51, 51, 51, 1)';
if (form.goods_title_size == null) form.goods_title_size = 12;
if (form.goods_price_color == null) form.goods_price_color = 'rgba(255, 77, 99, 1)';
if (form.goods_price_size == null) form.goods_price_size = 13;

const content_bg_event = (arry: color_list[], type: number) => {
    form.content_color_list = arry;
    form.content_direction = type.toString();
};
const common_styles_update = (val: Object) => {
    form.common_style = val;
};
</script>
<style lang="scss" scoped>
.styles { width: 100%; }
:deep(.form-item-child-label > .el-form-item__label) {
    width: calc(3em + 12px) !important;
    white-space: nowrap;
}
</style>
