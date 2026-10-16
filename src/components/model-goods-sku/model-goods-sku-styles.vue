<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">卡片设置</div>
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
                    <slider v-model="form.content_radius" :min="0" :max="24"></slider>
                </el-form-item>
                <el-form-item label="内容内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
                <el-form-item label="条目间距">
                    <slider v-model="form.sku_item_gap" :min="0" :max="24"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">规格样式</div>
                <el-form-item label="规格图片">
                    <slider v-model="form.sku_img_size" :min="24" :max="80"></slider>
                </el-form-item>
                <el-form-item v-if="theme !== '0'" label="规格文字">
                    <color-text-size-group
                        v-model:color="form.sku_text_color"
                        v-model:size="form.sku_text_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="theme === '2' || theme === '3'" label="规格选中">
                    <color-text-size-group
                        v-model:color="form.sku_active_color"
                        v-model:size="form.sku_active_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-else label="选中描边">
                    <color-picker v-model="form.sku_active_color" default-color="rgba(255, 77, 79, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="更多入口">
                    <color-text-size-group
                        v-model:color="form.sku_count_color"
                        v-model:size="form.sku_count_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="theme === '1'" label="横条底色">
                    <color-picker v-model="form.sku_bg_color" default-color="rgba(245, 245, 245, 1)"></color-picker>
                </el-form-item>
                <template v-if="theme === '3'">
                    <el-form-item label="胶囊底色">
                        <color-picker v-model="form.sku_float_bg" default-color="rgba(245, 245, 245, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="选中底色">
                        <color-picker v-model="form.sku_float_active_bg" default-color="rgba(255, 255, 255, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="胶囊文字">
                        <color-picker v-model="form.sku_float_text_color" default-color="rgba(51, 51, 51, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="胶囊描述">
                        <color-picker v-model="form.sku_float_desc_color" default-color="rgba(153, 153, 153, 1)"></color-picker>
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
const theme = computed(() => {
    const t = String(props.content?.theme ?? '');
    return ['0', '1', '2', '3'].includes(t) ? t : '0';
});

if (!form.common_style || typeof form.common_style !== 'object') {
    form.common_style = {};
}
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
    form.content_radius = 12;
}
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = {
        ...old_padding,
        padding: 12,
        padding_top: 12,
        padding_bottom: 12,
        padding_left: 12,
        padding_right: 12,
    };
}
if (form.sku_text_color == null) form.sku_text_color = 'rgba(51, 51, 51, 1)';
if (form.sku_text_size == null) form.sku_text_size = 12;
if (form.sku_active_color == null) form.sku_active_color = 'rgba(255, 77, 79, 1)';
if (form.sku_active_size == null) form.sku_active_size = 12;
if (form.sku_bg_color == null) form.sku_bg_color = 'rgba(245, 245, 245, 1)';
if (form.sku_count_color == null) form.sku_count_color = 'rgba(255, 77, 79, 1)';
if (form.sku_count_size == null) form.sku_count_size = 11;
if (form.sku_img_size == null) form.sku_img_size = 44;
if (form.sku_item_gap == null) form.sku_item_gap = 8;
if (form.sku_float_bg == null) form.sku_float_bg = 'rgba(245, 245, 245, 1)';
if (form.sku_float_active_bg == null) form.sku_float_active_bg = 'rgba(255, 255, 255, 1)';
if (form.sku_float_text_color == null) form.sku_float_text_color = 'rgba(51, 51, 51, 1)';
if (form.sku_float_desc_color == null) form.sku_float_desc_color = 'rgba(153, 153, 153, 1)';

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
