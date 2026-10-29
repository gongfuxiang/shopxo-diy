<template>
    <div class="styles">
        <el-form :model="form" label-width="90">
            <card-container>
                <div class="mb-12">卡片设置</div>
                <el-form-item label="插件背景">
                    <el-switch v-model="form.use_plugin_bg" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <div class="tips mb-12">开启后叠加插件详情头图（多为透明图），背景色仍可设置并铺在图片下方。</div>
                <el-form-item v-if="form.use_plugin_bg == '1'" label="背景色">
                    <mult-color-picker :value="form.content_color_list" :type="form.content_direction" @update:value="content_bg_event"></mult-color-picker>
                </el-form-item>
                <el-form-item v-else label="卡片背景">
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
                <border-config
                    label="边线"
                    :size-max="50"
                    default-color="rgba(106, 60, 251, 1)"
                    v-model:show="form.card_border_is_show"
                    v-model:color="form.card_border_color"
                    v-model:style="form.card_border_style"
                    v-model:size="form.card_border_size"
                ></border-config>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">标题</div>
                <el-form-item label="文字颜色">
                    <color-picker v-model="form.title_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="字体大小">
                    <slider v-model="form.title_size" :min="12" :max="50"></slider>
                </el-form-item>
                <el-form-item label="字重">
                    <el-radio-group v-model="form.title_weight">
                        <el-radio value="normal">常规</el-radio>
                        <el-radio value="bold">加粗</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">倒计时容器</div>
                <el-form-item label="背景">
                    <color-picker v-model="form.timer_wrap_bg" default-color=""></color-picker>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.timer_wrap_padding"></padding>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.timer_wrap_radius"></radius>
                </el-form-item>
                <border-config
                    label="边线"
                    :size-max="50"
                    default-color="rgba(255, 255, 255, 0.35)"
                    v-model:show="form.timer_wrap_border_is_show"
                    v-model:color="form.timer_wrap_border_color"
                    v-model:style="form.timer_wrap_border_style"
                    v-model:size="form.timer_wrap_border_size"
                ></border-config>
                <el-form-item label="提示色">
                    <color-picker v-model="form.timer_label_color" default-color="rgba(255, 255, 255, 0.9)"></color-picker>
                </el-form-item>
                <el-form-item label="提示字号">
                    <slider v-model="form.timer_label_size" :min="10" :max="18"></slider>
                </el-form-item>
                <el-form-item label="分隔符色">
                    <color-picker v-model="form.timer_sep_color" default-color="rgba(255, 255, 255, 0.9)"></color-picker>
                </el-form-item>
                <el-form-item label="分隔符字号">
                    <slider v-model="form.timer_sep_size" :min="10" :max="50"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">倒计时数字</div>
                <el-form-item label="文字颜色">
                    <color-picker v-model="form.timer_color" default-color="rgba(106, 60, 251, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="字号">
                    <slider v-model="form.timer_size" :min="10" :max="50"></slider>
                </el-form-item>
                <el-form-item label="背景">
                    <color-picker v-model="form.timer_bg" default-color="rgba(255, 255, 255, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.timer_padding"></padding>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.timer_radius"></radius>
                </el-form-item>
                <border-config
                    label="边线"
                    :size-max="50"
                    default-color="rgba(106, 60, 251, 1)"
                    v-model:show="form.timer_border_is_show"
                    v-model:color="form.timer_border_color"
                    v-model:style="form.timer_border_style"
                    v-model:size="form.timer_border_size"
                ></border-config>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">定金与提示</div>
                <el-form-item label="定金颜色">
                    <color-picker v-model="form.deposit_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="定金字号">
                    <slider v-model="form.deposit_size" :min="11" :max="18"></slider>
                </el-form-item>
                <el-form-item label="提示颜色">
                    <color-picker v-model="form.tips_color" default-color="rgba(255, 255, 255, 0.85)"></color-picker>
                </el-form-item>
                <el-form-item label="提示字号">
                    <slider v-model="form.tips_size" :min="10" :max="16"></slider>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_padding } from '@/utils/common';
import { normalize_goods_detail_presale_style } from '@/config/const/plugins-goods-detail-presale';

const props = defineProps({
    value: { type: Object, default: () => ({}) },
    content: { type: Object, default: () => ({}) },
});
const form = reactive(props.value);
normalize_goods_detail_presale_style(form, props.content);

if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: 'rgba(106, 60, 251, 1)', color_percentage: undefined }];
}
if (form.content_direction == null) form.content_direction = '90deg';
if (!Array.isArray(form.content_background_img)) form.content_background_img = [];
if (form.content_background_img_style == null) form.content_background_img_style = '2';
fill_corner_radius(form, 'content_radius', 8);
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = { ...old_padding, padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 12, padding_right: 12 };
}
if (form.title_color == null) form.title_color = 'rgba(255, 255, 255, 1)';
if (form.title_size == null) form.title_size = 15;
if (form.title_weight == null) form.title_weight = 'bold';
if (form.timer_label_color == null) form.timer_label_color = 'rgba(255, 255, 255, 0.9)';
if (form.timer_label_size == null) form.timer_label_size = 12;
if (form.timer_color == null) form.timer_color = 'rgba(106, 60, 251, 1)';
if (form.timer_size == null) form.timer_size = 13;
if (form.timer_bg == null) form.timer_bg = 'rgba(255, 255, 255, 1)';
if (form.deposit_color == null) form.deposit_color = 'rgba(255, 255, 255, 1)';
if (form.deposit_size == null) form.deposit_size = 13;
if (form.tips_color == null) form.tips_color = 'rgba(255, 255, 255, 0.92)';
if (form.tips_size == null) form.tips_size = 11;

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
.tips { color: #bbb; font-size: 11px; line-height: 1.5; }
:deep(.form-item-child-label > .el-form-item__label) {
    width: calc(3em + 12px) !important;
    white-space: nowrap;
}
</style>
