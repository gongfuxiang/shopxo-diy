<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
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
                <el-form-item label="外边距">
                    <margin :value="form.content_margin"></margin>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">价格设置</div>
                <el-form-item label="售价">
                    <color-text-size-group
                        v-model:color="form.accent_color"
                        v-model:size="form.price_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="!wholesale" label="售价标签">
                    <color-text-size-group
                        v-model:color="form.price_label_color"
                        v-model:size="form.price_label_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="内边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <padding :value="form.price_label_padding"></padding>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item label="售价符号">
                    <color-text-size-group
                        v-model:color="form.price_symbol_color"
                        v-model:size="form.price_symbol_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="原价">
                    <color-text-size-group
                        v-model:color="form.market_price_color"
                        v-model:size="form.market_price_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="间距" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.market_price_gap" :min="0" :max="100"></slider>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">文字设置</div>
                <el-form-item label="标题">
                    <color-text-size-group
                        v-model:color="form.title_color"
                        v-model:typeface="form.title_weight"
                        v-model:size="form.title_size"
                        default-color="rgba(51, 51, 51, 1)"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="简述">
                    <color-text-size-group
                        v-model:color="form.brief_color"
                        v-model:size="form.brief_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="间距" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.brief_gap" :min="0" :max="40"></slider>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item label="辅助信息">
                    <color-text-size-group
                        v-model:color="form.meta_color"
                        v-model:size="form.meta_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="分割线" :label-width="36" class="mb-0 w form-item-child-label">
                            <div class="flex-row align-c gap-12">
                                <el-switch v-model="divider_show"></el-switch>
                                <color-picker v-if="divider_show" v-model="form.divider_color" default-color="rgba(247, 247, 247, 1)"></color-picker>
                            </div>
                        </el-form-item>
                        <el-form-item label="间距" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.meta_gap" :min="0" :max="40"></slider>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item label="标签">
                    <color-text-size-group
                        v-model:color="form.tag_color"
                        v-model:size="form.tag_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="边框" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.tag_border_color" default-color="rgba(255, 77, 79, 1)"></color-picker>
                        </el-form-item>
                        <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.tag_bg_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                            <radius :value="form.tag_radius"></radius>
                        </el-form-item>
                        <el-form-item label="内边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <padding :value="form.tag_padding"></padding>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
                <template v-if="wholesale">
                    <el-form-item label="售价标签">
                        <color-text-size-group
                            v-model:color="form.member_tag_color"
                            v-model:size="form.member_tag_size"
                            default-color="rgba(255, 255, 255, 1)"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.member_tag_bg" default-color="rgba(255, 77, 79, 1)"></color-picker>
                            </el-form-item>
                            <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                                <radius :value="form.member_tag_radius"></radius>
                            </el-form-item>
                            <el-form-item label="内边距" :label-width="36" class="mb-0 w form-item-child-label">
                                <padding :value="form.member_tag_padding"></padding>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                    <el-form-item label="操作">
                        <color-text-size-group
                            v-model:color="form.action_color"
                            v-model:size="form.action_size"
                            default-color="rgba(153, 153, 153, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="操作图标">
                        <slider v-model="form.action_icon_size" :min="12" :max="32"></slider>
                    </el-form-item>
                </template>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_margin, old_padding } from '@/utils/common';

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
const divider_show = computed({
    get: () => props.content?.divider_show !== false,
    set: (val: boolean) => {
        if (props.content) {
            props.content.divider_show = val;
        }
    },
});
const wholesale = computed(() => String(props.content?.theme ?? '') === '1');
const red = 'rgba(255, 77, 79, 1)';

if (!form.common_style || typeof form.common_style !== 'object') {
    form.common_style = {};
}
if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
}
if (form.content_direction == null) form.content_direction = '90deg';
if (!Array.isArray(form.content_background_img)) form.content_background_img = [];
if (form.content_background_img_style == null) form.content_background_img_style = '2';
fill_corner_radius(form, 'content_radius', 16);
if (!form.content_margin || typeof form.content_margin !== 'object') {
    form.content_margin = { ...old_margin };
}
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = {
        ...old_padding,
        padding: 14,
        padding_top: 14,
        padding_bottom: 14,
        padding_left: 14,
        padding_right: 14,
    };
}
const old_orange = 'rgba(255, 140, 50, 1)';
if (form.price_bind_ready !== true) {
    const price = form.price_color === old_orange ? red : form.price_color;
    if (price) {
        form.accent_color = price;
    }
    form.price_bind_ready = true;
}
if (form.accent_color == null || form.accent_color === old_orange) {
    form.accent_color = red;
}
form.price_color = form.accent_color;
if (form.member_tag_bg == null || form.member_tag_bg === old_orange) {
    form.member_tag_bg = red;
}
if (form.price_label_color == null) form.price_label_color = red;
if (form.price_label_size == null) form.price_label_size = 11;
if (form.price_label_padding == null || typeof form.price_label_padding !== 'object') {
    form.price_label_padding = { padding: 0, padding_top: 0, padding_bottom: 0, padding_left: 0, padding_right: 0 };
}
if (form.price_size == null) form.price_size = 22;
if (form.price_symbol_color == null) form.price_symbol_color = red;
if (form.price_symbol_size == null) form.price_symbol_size = 14;
if (form.market_price_color == null) form.market_price_color = 'rgba(153, 153, 153, 1)';
if (form.market_price_size == null) form.market_price_size = 12;
if (form.market_price_gap == null) form.market_price_gap = 8;
if (form.title_color == null) form.title_color = 'rgba(51, 51, 51, 1)';
if (form.title_size == null) form.title_size = 14;
if (form.brief_color == null) form.brief_color = 'rgba(153, 153, 153, 1)';
if (form.brief_size == null || form.brief_size === '') form.brief_size = 12;
if (form.brief_gap == null || form.brief_gap === '') form.brief_gap = 6;
if (form.meta_gap == null || form.meta_gap === '') form.meta_gap = 8;
if (form.title_weight == null) form.title_weight = 'bold';
if (form.meta_color == null) form.meta_color = 'rgba(153, 153, 153, 1)';
if (form.meta_size == null) form.meta_size = 11;
if (form.tag_color == null) form.tag_color = red;
if (form.tag_border_color == null) form.tag_border_color = red;
if (form.tag_bg_color == null) form.tag_bg_color = 'rgba(255, 255, 255, 1)';
if (form.tag_size == null) form.tag_size = 10;
if (form.tag_radius == null || typeof form.tag_radius !== 'object') {
    form.tag_radius = { radius: 3, radius_top_left: 3, radius_top_right: 3, radius_bottom_left: 3, radius_bottom_right: 3 };
}
if (form.tag_padding == null || typeof form.tag_padding !== 'object') {
    form.tag_padding = { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 6, padding_right: 6 };
}
if (form.member_tag_color == null) form.member_tag_color = 'rgba(255, 255, 255, 1)';
if (form.member_tag_size == null) form.member_tag_size = 10;
if (form.member_tag_radius == null || typeof form.member_tag_radius !== 'object') {
    form.member_tag_radius = { radius: 4, radius_top_left: 4, radius_top_right: 4, radius_bottom_left: 4, radius_bottom_right: 4 };
}
if (form.member_tag_padding == null || typeof form.member_tag_padding !== 'object') {
    form.member_tag_padding = { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 6, padding_right: 6 };
}
if (form.action_color == null) form.action_color = 'rgba(153, 153, 153, 1)';
if (form.action_size == null) form.action_size = 10;
if (form.action_icon_size == null) form.action_icon_size = 18;
if (form.divider_color == null || form.divider_color === 'rgba(240, 240, 240, 1)' || form.divider_color === 'rgba(240,240,240,1)') {
    form.divider_color = 'rgba(247, 247, 247, 1)';
}

const content_bg_event = (arry: color_list[], type: number) => {
    form.content_color_list = arry;
    form.content_direction = type.toString();
};
const common_styles_update = (value: any) => {
    form.common_style = value;
};
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
    :deep(.form-item-child-label > .el-form-item__label) {
        width: calc(3em + 12px) !important;
        white-space: nowrap;
    }
}
</style>
