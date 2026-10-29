<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container v-if="show_header">
                <div class="mb-12">标题样式</div>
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
                        <el-form-item label="长条上色">
                            <color-picker v-model="form.title_bar_color" default-color="rgba(255, 77, 99, 1)"></color-picker>
                        </el-form-item>
                        <el-form-item label="长条下色">
                            <color-picker v-model="form.title_bar_color_end" default-color="rgba(255, 176, 192, 1)"></color-picker>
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
                <el-form-item label="头部内边距">
                    <padding :value="form.header_padding"></padding>
                </el-form-item>
                <el-form-item label="下方间距">
                    <slider v-model="form.header_gap" :min="0" :max="40"></slider>
                </el-form-item>
            </card-container>
            <div v-if="show_header" class="divider-line"></div>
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
                <el-form-item v-if="is_list" label="行间距">
                    <slider v-model="form.row_gap" :min="0" :max="28"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">文案设置</div>
                <el-form-item v-if="is_list" label="参数名称">
                    <color-text-size-group
                        v-model:color="form.label_color"
                        v-model:size="form.label_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="宽度" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.label_width" :min="28" :max="120"></slider>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item :label="is_list ? '参数值' : '内容'">
                    <color-text-size-group
                        v-model:color="form.value_color"
                        v-model:size="form.value_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="!is_list" label="箭头">
                    <color-text-size-group
                        v-model:color="form.arrow_color"
                        v-model:size="form.arrow_size"
                        default-color="rgba(204, 204, 204, 1)"
                        slider-name="大小"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="is_list && limit_on" label="查看全部">
                    <color-text-size-group
                        v-model:color="form.more_color"
                        v-model:size="form.more_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="is_list && limit_on" label="全部箭头">
                    <color-text-size-group
                        v-model:color="form.more_arrow_color"
                        v-model:size="form.more_arrow_size"
                        default-color="rgba(153, 153, 153, 1)"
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
import { isEmpty } from 'lodash';
import { fill_corner_radius, old_padding, content_padding_10, migrate_content_padding_to_10 } from '@/utils/common';
import { normalize_goods_service_content } from '@/config/const/goods-detail-params';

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
if (props.content && typeof props.content === 'object') {
    normalize_goods_service_content(props.content as Record<string, any>);
}
const is_list = computed(() => String(props.content?.theme ?? '0') === '1');
const limit_on = computed(() => String(props.content?.limit_show ?? '1') !== '0');
const title_visible = computed(() => String(props.content?.title_show ?? '1') !== '0');
const title_bar_show = computed(() => (String(props.content?.title_bar_show ?? '1') === '0' ? '0' : '1'));
const title_bar_type = computed(() => (props.content?.title_bar_type === 'img-icon' ? 'img-icon' : 'line'));
const has_title_bar_icon = computed(() => !isEmpty(props.content?.title_bar_icon));
const show_header = computed(() => title_visible.value || title_bar_show.value === '1');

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
fill_corner_radius(form, 'content_radius', 16);
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = content_padding_10();
}
if (!form.header_padding || typeof form.header_padding !== 'object') {
    form.header_padding = {
        ...old_padding,
        padding: 0,
        padding_top: 0,
        padding_bottom: 0,
        padding_left: 0,
        padding_right: 0,
    };
}
migrate_content_padding_to_10(form);
if (form.row_gap == null) {
    form.row_gap = 14;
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
if (form.value_color == null) {
    form.value_color = 'rgba(51, 51, 51, 1)';
}
if (form.value_size == null) {
    form.value_size = 13;
}
if (form.arrow_color == null) {
    form.arrow_color = 'rgba(204, 204, 204, 1)';
}
if (form.arrow_size == null) {
    form.arrow_size = 12;
}
if (form.more_color == null) {
    form.more_color = 'rgba(153, 153, 153, 1)';
}
if (form.more_size == null) {
    form.more_size = 13;
}
if (form.more_arrow_color == null) {
    form.more_arrow_color = 'rgba(153, 153, 153, 1)';
}
if (form.more_arrow_size == null) {
    form.more_arrow_size = 12;
}
if (form.header_gap == null) form.header_gap = 8;
if (form.title_color == null) form.title_color = 'rgba(51, 51, 51, 1)';
if (form.title_size == null) form.title_size = 15;
if (form.title_weight == null) form.title_weight = 'bold';
if (form.title_bar_color == null) form.title_bar_color = 'rgba(255, 77, 99, 1)';
if (form.title_bar_color_end == null) form.title_bar_color_end = 'rgba(255, 176, 192, 1)';
if (form.title_bar_size == null) form.title_bar_size = 14;
if (form.title_bar_icon_color == null) form.title_bar_icon_color = 'rgba(255, 77, 99, 1)';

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
