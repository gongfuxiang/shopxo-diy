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
                    <radius :value="form.content_radius"></radius>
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
                    <div class="mb-12">未签</div>
                    <el-form-item label="颜色">
                        <color-picker v-model="form.pending_icon_color" default-color="rgba(255, 248, 224, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="背景">
                        <color-picker v-model="form.pending_bg_color" default-color="rgba(245, 185, 66, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="大小">
                        <slider v-model="form.pending_icon_size" :min="10" :max="100"></slider>
                    </el-form-item>
                    <el-form-item label="圆角">
                        <radius :value="form.pending_radius"></radius>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.pending_padding"></padding>
                    </el-form-item>
                    <div class="mb-12">已签</div>
                    <el-form-item label="颜色">
                        <color-picker v-model="form.done_icon_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="背景">
                        <color-picker v-model="form.done_bg_color" default-color="rgba(255, 77, 79, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="大小">
                        <slider v-model="form.done_icon_size" :min="10" :max="100"></slider>
                    </el-form-item>
                    <el-form-item label="圆角">
                        <radius :value="form.done_radius"></radius>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.done_padding"></padding>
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
                        <div class="flex-col w gap-10">
                            <el-form-item label="图标" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-text-size-group
                                    v-model:color="form.reward_icon_color"
                                    v-model:size="form.reward_icon_size"
                                    default-color="rgba(232, 163, 23, 1)"
                                    slider-name="大小"
                                    :type-list="['color', 'size']"
                                ></color-text-size-group>
                            </el-form-item>
                            <el-form-item label="数字" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-text-size-group
                                    v-model:color="form.reward_color"
                                    v-model:size="form.reward_size"
                                    default-color="rgba(255, 90, 70, 1)"
                                    :type-list="['color', 'size']"
                                ></color-text-size-group>
                            </el-form-item>
                            <el-form-item label="间距" :label-width="36" class="mb-0 w form-item-child-label">
                                <slider v-model="form.reward_gap" :min="0" :max="100"></slider>
                            </el-form-item>
                        </div>
                    </el-form-item>
                    <el-form-item label="副文案">
                        <color-text-size-group
                            v-model:color="form.desc_color"
                            v-model:size="form.desc_size"
                            default-color="rgba(153, 153, 153, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                </template>
            </card-container>
            <template v-if="theme === '1'">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">左边图标</div>
                    <el-form-item label="颜色">
                        <color-picker v-model="form.gift_icon_color" default-color="rgba(234, 126, 63, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="大小">
                        <slider v-model="form.gift_icon_size" :min="10" :max="100"></slider>
                    </el-form-item>
                    <el-form-item label="背景">
                        <color-picker v-model="form.gift_bg_color" default-color="rgba(255, 236, 220, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.gift_padding"></padding>
                    </el-form-item>
                    <el-form-item label="圆角">
                        <radius :value="form.gift_radius"></radius>
                    </el-form-item>
                </card-container>
            </template>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">按钮设置</div>
                <el-form-item label="背景">
                    <color-picker v-model="form.button_bg_color" default-color="rgba(255, 77, 79, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="颜色">
                    <color-picker v-model="form.button_text_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="字号">
                    <slider v-model="form.button_size" :min="10" :max="100"></slider>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.button_padding"></padding>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.button_radius"></radius>
                </el-form-item>
                <border-config
                    label="边线"
                    :size-max="50"
                    v-model:show="form.button_border_is_show"
                    v-model:color="form.button_border_color"
                    v-model:style="form.button_border_style"
                    v-model:size="form.button_border_size"
                ></border-config>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_padding } from '@/utils/common';
import { ensure_signin_day_chip } from '@/config/const/plugins-signin';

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
fill_corner_radius(form, 'content_radius', 12);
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
if (form.done_icon_size == null) {
    form.done_icon_size = 14;
}
if (form.pending_bg_color == null) {
    form.pending_bg_color = 'rgba(245, 185, 66, 1)';
}
if (form.pending_icon_color == null) {
    form.pending_icon_color = 'rgba(255, 248, 224, 1)';
}
if (form.pending_icon_size == null) {
    form.pending_icon_size = 14;
}
ensure_signin_day_chip(form);
if (form.button_bg_color == null) {
    form.button_bg_color = 'rgba(255, 77, 79, 1)';
}
if (form.button_text_color == null) {
    form.button_text_color = 'rgba(255, 255, 255, 1)';
}
if (form.button_size == null) {
    form.button_size = 13;
}
fill_corner_radius(form, 'button_radius', 20);
if (!form.button_padding || typeof form.button_padding !== 'object') {
    form.button_padding = {
        ...old_padding,
        padding_top: 6,
        padding_right: 14,
        padding_bottom: 6,
        padding_left: 14,
    };
}
if (form.button_border_is_show == null || form.button_border_is_show === '') {
    form.button_border_is_show = '0';
}
if (form.button_border_color == null) {
    form.button_border_color = 'rgba(51, 51, 51, 1)';
}
if (!form.button_border_style) {
    form.button_border_style = 'solid';
}
if (!form.button_border_size || typeof form.button_border_size !== 'object') {
    form.button_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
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
if (form.reward_gap == null) {
    form.reward_gap = 4;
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
fill_corner_radius(form, 'gift_radius', 100);
if (!form.gift_padding || typeof form.gift_padding !== 'object') {
    form.gift_padding = {
        ...old_padding,
        padding: 10,
        padding_top: 10,
        padding_right: 10,
        padding_bottom: 10,
        padding_left: 10,
    };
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

const color_keys = ['day_label_color', 'pending_icon_color', 'pending_bg_color', 'done_icon_color', 'done_bg_color', 'title_color', 'reward_color', 'reward_icon_color', 'desc_color', 'gift_icon_color', 'gift_bg_color', 'button_bg_color', 'button_text_color', 'button_border_color'];
watch(
    () => color_keys.map((key) => form[key]),
    (vals) => {
        vals.forEach((val, index) => {
            if (val == null) {
                form[color_keys[index]] = '';
            }
        });
    }
);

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
