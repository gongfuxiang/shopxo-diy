<template>
    <div class="styles">
        <el-form :model="form" label-width="70">
            <card-container>
                <div class="mb-12">内容设置</div>
                <el-form-item label="内容背景">
                    <background-common
                        v-model:color_list="form.content_color_list"
                        v-model:direction="form.content_direction"
                        @mult_color_picker_event="content_bg_event"
                    />
                </el-form-item>
                <el-form-item label="内容圆角">
                    <slider v-model="form.content_radius" :min="0" :max="24"></slider>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">状态项设置</div>
                <el-form-item label="文字">
                    <color-text-size-group
                        v-model:color="form.item_color"
                        v-model:size="form.item_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="图标">
                    <color-text-size-group
                        v-model:color="form.icon_color"
                        v-model:size="form.icon_size"
                        default-color="rgba(51, 51, 51, 1)"
                        slider-name="大小"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="竖线">
                    <color-text-size-group
                        v-model:color="form.divider_color"
                        v-model:size="form.divider_width"
                        default-color="rgba(238, 238, 238, 1)"
                        slider-name="宽度"
                        :slider-max="50"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <margin :value="form.divider_margin" :max="50"></margin>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">角标设置</div>
                <div class="tips mb-12 size-12">有数据才显示，无数据不显示；此处仅配置样式</div>
                <el-form-item label="文字">
                    <color-text-size-group
                        v-model:color="form.badge_color"
                        v-model:size="form.badge_size"
                        default-color="#fff"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="区域颜色">
                    <color-picker v-model="form.badge_bg_color" default-color="#ff3f3f"></color-picker>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { old_margin } from '@/utils/common';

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
        padding: 0,
        padding_top: 0,
        padding_bottom: 0,
        padding_left: 0,
        padding_right: 0,
    };
}
if (form.badge_color == null) {
    form.badge_color = '#fff';
}
if (form.badge_size == null) {
    form.badge_size = 10;
}
if (form.badge_bg_color == null) {
    form.badge_bg_color = '#ff3f3f';
}
if (form.divider_color == null) {
    form.divider_color = 'rgba(238, 238, 238, 1)';
}
if (form.divider_width == null) {
    form.divider_width = 1;
}
if (!form.divider_margin || typeof form.divider_margin !== 'object') {
    // 兼容旧版 divider_height：转成上下边距
    const old_h = Number(form.divider_height);
    const side = Number.isFinite(old_h) && old_h > 0 ? Math.max(0, Math.round((72 - old_h) / 2)) : 12;
    form.divider_margin = {
        ...old_margin,
        margin_top: side,
        margin_bottom: side,
    };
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
