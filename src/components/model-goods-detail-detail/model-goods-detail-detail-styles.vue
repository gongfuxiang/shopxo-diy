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
                <div class="tips mb-12">详情正文由后台下发；预览为占位提示</div>
                <el-form-item label="内容背景">
                    <background-common
                        v-model:color_list="form.content_color_list"
                        v-model:direction="form.content_direction"
                        v-model:img_style="form.content_background_img_style"
                        v-model:img="form.content_background_img"
                        @mult_color_picker_event="content_bg_event"
                    />
                </el-form-item>
                <el-form-item label="内容内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
                <el-form-item label="内容圆角">
                    <radius :value="form.content_radius"></radius>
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
import { normalize_goods_intro_content } from '@/config/const/goods-detail-detail';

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
    normalize_goods_intro_content(props.content as Record<string, any>);
}
const title_visible = computed(() => String(props.content?.title_show ?? '1') !== '0');
const title_bar_show = computed(() => (String(props.content?.title_bar_show ?? '0') === '1' ? '1' : '0'));
const title_bar_type = computed(() => (props.content?.title_bar_type === 'img-icon' ? 'img-icon' : 'line'));
const has_title_bar_icon = computed(() => !isEmpty(props.content?.title_bar_icon));

if (!form.common_style || typeof form.common_style !== 'object') {
    form.common_style = {};
}
if (!Array.isArray(form.common_style.color_list)) {
    form.common_style.color_list = [{ color: 'rgba(245, 245, 245, 1)', color_percentage: undefined }];
}
// length===0 表示用户清空，不再回填外层背景
if (form.header_bg == null) form.header_bg = '';
if (!form.header_padding || typeof form.header_padding !== 'object') {
    form.header_padding = {
        ...old_padding,
        padding: 0,
        padding_top: 0,
        padding_bottom: 0,
        padding_left: 0,
        padding_right: 0,
    };
} else if (
    form.header_padding_ready !== true &&
    Number(form.header_padding.padding_top) === 14 &&
    Number(form.header_padding.padding_bottom) === 10
) {
    form.header_padding.padding = 0;
    form.header_padding.padding_top = 0;
    form.header_padding.padding_bottom = 0;
    form.header_padding.padding_left = 0;
    form.header_padding.padding_right = 0;
    if (!Number.isFinite(Number(form.header_gap)) || Number(form.header_gap) === 0) {
        form.header_gap = 8;
    }
    form.header_padding_ready = true;
} else if (form.header_padding_ready !== true) {
    form.header_padding_ready = true;
}
if (form.header_gap == null) form.header_gap = 8;
if (form.title_color == null) form.title_color = 'rgba(51, 51, 51, 1)';
if (form.title_size == null) form.title_size = 15;
if (form.title_weight == null) form.title_weight = 'bold';
if (form.title_bar_color == null) form.title_bar_color = 'rgba(255, 77, 99, 1)';
if (form.title_bar_color_end == null) form.title_bar_color_end = 'rgba(255, 176, 192, 1)';
if (form.title_bar_size == null) form.title_bar_size = 14;
if (form.title_bar_icon_color == null) form.title_bar_icon_color = 'rgba(255, 77, 99, 1)';
if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
}
if (form.content_direction == null) form.content_direction = '90deg';
if (!Array.isArray(form.content_background_img)) form.content_background_img = [];
if (form.content_background_img_style == null) form.content_background_img_style = '2';
fill_corner_radius(form, 'content_radius', 10);
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = content_padding_10();
}
migrate_content_padding_to_10(form);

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
    color: #bbb;
    font-size: 11px;
    line-height: 1.5;
}
</style>
