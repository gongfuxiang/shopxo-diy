<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">内容设置</div>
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
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">文案设置</div>
                <template v-if="theme === '0'">
                    <el-form-item label="天数字">
                        <color-text-size-group
                            v-model:color="form.day_label_color"
                            v-model:size="form.day_label_size"
                            default-color="rgba(153, 153, 153, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="已签背景">
                        <color-picker v-model="form.done_bg_color" default-color="rgba(255, 77, 79, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="已签勾色">
                        <color-picker v-model="form.done_icon_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                    </el-form-item>
                </template>
                <template v-else>
                    <el-form-item label="标题">
                        <color-text-size-group
                            v-model:color="form.title_color"
                            v-model:typeface="form.title_weight"
                            v-model:size="form.title_size"
                            default-color="rgba(51, 51, 51, 1)"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="奖励">
                        <color-text-size-group
                            v-model:color="form.reward_color"
                            v-model:size="form.reward_size"
                            default-color="rgba(255, 90, 70, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="奖励图标">
                        <upload
                            v-model="form.reward_icon_img"
                            v-model:icon-value="form.reward_icon"
                            is-icon
                            type="img"
                            :limit="1"
                            :size="40"
                        ></upload>
                    </el-form-item>
                    <el-form-item label="奖励图标色">
                        <color-text-size-group
                            v-model:color="form.reward_icon_color"
                            v-model:size="form.reward_icon_size"
                            default-color="rgba(232, 163, 23, 1)"
                            slider-name="大小"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="副文案">
                        <color-text-size-group
                            v-model:color="form.desc_color"
                            v-model:size="form.desc_size"
                            default-color="rgba(153, 153, 153, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="礼盒图标">
                        <upload
                            v-model="form.gift_icon_img"
                            v-model:icon-value="form.gift_icon"
                            is-icon
                            type="img"
                            :limit="1"
                            :size="40"
                        ></upload>
                    </el-form-item>
                    <el-form-item label="礼盒图标色">
                        <color-text-size-group
                            v-model:color="form.gift_icon_color"
                            v-model:size="form.gift_icon_size"
                            default-color="rgba(234, 126, 63, 1)"
                            slider-name="大小"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="礼盒背景">
                        <color-picker v-model="form.gift_bg_color" default-color="rgba(255, 236, 220, 1)"></color-picker>
                    </el-form-item>
                </template>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">按钮设置</div>
                <el-form-item label="背景色">
                    <color-picker v-model="form.button_bg_color" default-color="rgba(255, 77, 79, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="文字">
                    <color-text-size-group
                        v-model:color="form.button_text_color"
                        v-model:size="form.button_size"
                        default-color="rgba(255, 255, 255, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="圆角">
                    <slider v-model="form.button_radius" :min="0" :max="28"></slider>
                </el-form-item>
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
const theme = computed(() => String(props.content?.theme ?? '0'));

if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [
        { color: 'rgba(255, 246, 248, 1)', color_percentage: undefined },
        { color: 'rgba(245, 248, 255, 1)', color_percentage: undefined },
    ];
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
if (form.day_label_color == null) {
    form.day_label_color = 'rgba(153, 153, 153, 1)';
}
if (form.day_label_size == null) {
    form.day_label_size = 10;
}
if (form.done_bg_color == null) {
    form.done_bg_color = 'rgba(255, 77, 79, 1)';
}
if (form.done_icon_color == null) {
    form.done_icon_color = 'rgba(255, 255, 255, 1)';
}
if (form.button_bg_color == null) {
    form.button_bg_color = 'rgba(255, 77, 79, 1)';
}
if (form.button_text_color == null) {
    form.button_text_color = 'rgba(255, 255, 255, 1)';
}
if (form.button_size == null) {
    form.button_size = 13;
}
if (form.button_radius == null) {
    form.button_radius = 20;
}
if (form.title_color == null) {
    form.title_color = 'rgba(51, 51, 51, 1)';
}
if (form.title_size == null) {
    form.title_size = 14;
}
if (form.title_weight == null) {
    form.title_weight = 'bold';
}
if (form.reward_color == null) {
    form.reward_color = 'rgba(255, 90, 70, 1)';
}
if (form.reward_size == null) {
    form.reward_size = 14;
}
if (!Array.isArray(form.reward_icon_img)) {
    form.reward_icon_img = [];
}
if (form.reward_icon == null) {
    form.reward_icon = 'points-terse';
}
if (form.reward_icon_color == null) {
    form.reward_icon_color = 'rgba(232, 163, 23, 1)';
}
if (form.reward_icon_size == null) {
    form.reward_icon_size = 14;
}
if (form.desc_color == null) {
    form.desc_color = 'rgba(153, 153, 153, 1)';
}
if (form.desc_size == null) {
    form.desc_size = 11;
}
if (form.gift_bg_color == null) {
    form.gift_bg_color = 'rgba(255, 236, 220, 1)';
}
if (!Array.isArray(form.gift_icon_img)) {
    form.gift_icon_img = [];
}
if (form.gift_icon == null) {
    form.gift_icon = 'gift';
}
if (form.gift_icon_color == null) {
    form.gift_icon_color = 'rgba(234, 126, 63, 1)';
}
if (form.gift_icon_size == null) {
    form.gift_icon_size = 28;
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
