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
                    <radius :value="form.content_radius"></radius>
                </el-form-item>
                <el-form-item label="内容内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">规格样式</div>
                <el-form-item v-if="!flat" label="条目间距">
                    <slider v-model="form.sku_item_gap" :min="0" :max="24"></slider>
                </el-form-item>
                <template v-if="flat">
                    <el-form-item label="规格层间距">
                        <slider v-model="form.flat_level_gap" :min="0" :max="100"></slider>
                    </el-form-item>
                    <el-form-item label="规格值间距">
                        <slider v-model="form.flat_value_gap" :min="0" :max="100"></slider>
                    </el-form-item>
                    <el-form-item label="标题间距">
                        <slider v-model="form.flat_title_gap" :min="0" :max="100"></slider>
                    </el-form-item>
                    <el-form-item label="规格名称">
                        <color-text-size-group
                            v-model:color="form.flat_name_color"
                            v-model:typeface="form.flat_name_weight"
                            v-model:size="form.flat_name_size"
                            default-color="rgba(51, 51, 51, 1)"
                            :type-list="['color', 'typeface', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                </template>
                <el-form-item v-if="flat" label="规格值">
                    <color-text-size-group
                        v-model:color="form.sku_text_color"
                        v-model:size="form.sku_text_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="!flat && theme !== '0' && theme !== '3'" label="规格值">
                    <color-text-size-group
                        v-model:color="form.sku_text_color"
                        v-model:size="form.sku_text_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="!flat && theme === '3'" label="规格值">
                    <color-text-size-group
                        v-model:color="form.sku_float_text_color"
                        v-model:size="form.sku_text_size"
                        default-color="rgba(0, 0, 0, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="规格选中">
                    <color-text-size-group
                        v-model:color="form.sku_active_color"
                        v-model:size="form.sku_active_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="!flat && theme === '0' ? ['color'] : ['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="!flat" label="规格数量">
                    <color-text-size-group
                        v-model:color="form.sku_count_color"
                        v-model:size="form.sku_count_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="!flat" label="箭头">
                    <color-text-size-group
                        v-model:color="form.sku_arrow_color"
                        v-model:size="form.sku_arrow_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="flat" label="售价">
                    <color-text-size-group
                        v-model:color="form.flat_price_color"
                        v-model:size="form.flat_price_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="flat" label="售价符号">
                    <color-text-size-group
                        v-model:color="form.flat_symbol_color"
                        v-model:size="form.flat_symbol_size"
                        default-color="rgba(255, 77, 79, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="flat" label="原价">
                    <color-text-size-group
                        v-model:color="form.flat_market_color"
                        v-model:size="form.flat_market_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="间距" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.flat_price_gap" :min="0" :max="100"></slider>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item v-if="flat" label="库存">
                    <color-text-size-group
                        v-model:color="form.flat_stock_color"
                        v-model:size="form.flat_stock_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="间距" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.flat_stock_gap" :min="0" :max="100"></slider>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item label="规格图片">
                    <slider v-model="form.sku_img_size" :min="24" :max="flat ? 120 : 80"></slider>
                </el-form-item>
                <el-form-item v-if="flat || theme === '1'" label="规格底色">
                    <color-picker v-model="form.sku_bg_color" default-color="rgba(245, 245, 245, 1)"></color-picker>
                </el-form-item>
                <template v-if="flat">
                    <el-form-item label="未选边框">
                        <color-picker v-model="form.sku_border_color" default-color="rgba(0, 0, 0, 0)"></color-picker>
                    </el-form-item>
                    <el-form-item label="不可选">
                        <div class="flex-col w gap-10">
                            <div class="flex-row align-c gap-10">
                                <span class="mini-label">文字</span>
                                <color-picker v-model="form.sku_dont_color" default-color="rgba(180, 179, 179, 1)"></color-picker>
                            </div>
                            <div class="flex-row align-c gap-10">
                                <span class="mini-label">底色</span>
                                <color-picker v-model="form.sku_dont_bg" default-color="rgba(255, 255, 255, 1)"></color-picker>
                            </div>
                            <div class="flex-row align-c gap-10">
                                <span class="mini-label">边框</span>
                                <color-picker v-model="form.sku_dont_border" default-color="rgba(235, 234, 234, 1)"></color-picker>
                            </div>
                        </div>
                    </el-form-item>
                    <el-form-item label="无库存">
                        <div class="flex-col w gap-10">
                            <div class="flex-row align-c gap-10">
                                <span class="mini-label">文字</span>
                                <color-picker v-model="form.sku_disabled_color" default-color="rgba(210, 207, 207, 1)"></color-picker>
                            </div>
                            <div class="flex-row align-c gap-10">
                                <span class="mini-label">底色</span>
                                <color-picker v-model="form.sku_disabled_bg" default-color="rgba(255, 255, 255, 1)"></color-picker>
                            </div>
                            <div class="flex-row align-c gap-10">
                                <span class="mini-label">边框</span>
                                <color-picker v-model="form.sku_disabled_border" default-color="rgba(213, 213, 213, 1)"></color-picker>
                            </div>
                        </div>
                    </el-form-item>
                </template>
                <template v-if="!flat && theme === '3'">
                    <el-form-item label="浮层底色">
                        <color-picker v-model="form.sku_float_bg" default-color="rgba(245, 245, 245, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="浮层选中底">
                        <color-picker v-model="form.sku_float_active_bg" default-color="rgba(255, 255, 255, 1)"></color-picker>
                    </el-form-item>
                </template>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_padding } from '@/utils/common';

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
    return ['0', '1', '2', '3', '4'].includes(t) ? t : '0';
});
const flat = computed(() => theme.value === '4');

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
if (form.sku_text_color == null) form.sku_text_color = 'rgba(51, 51, 51, 1)';
if (form.sku_text_size == null) form.sku_text_size = 12;
if (form.sku_active_color == null) form.sku_active_color = 'rgba(255, 77, 79, 1)';
if (form.sku_active_size == null) form.sku_active_size = 12;
if (form.sku_bg_color == null) form.sku_bg_color = 'rgba(245, 245, 245, 1)';
if (form.sku_border_color == null) form.sku_border_color = 'rgba(0, 0, 0, 0)';
if (form.sku_dont_color == null) form.sku_dont_color = 'rgba(180, 179, 179, 1)';
if (form.sku_dont_bg == null) form.sku_dont_bg = 'rgba(255, 255, 255, 1)';
if (form.sku_dont_border == null) form.sku_dont_border = 'rgba(235, 234, 234, 1)';
if (form.sku_disabled_color == null) form.sku_disabled_color = 'rgba(210, 207, 207, 1)';
if (form.sku_disabled_bg == null) form.sku_disabled_bg = 'rgba(255, 255, 255, 1)';
if (form.sku_disabled_border == null) form.sku_disabled_border = 'rgba(213, 213, 213, 1)';
if (form.sku_count_color == null) form.sku_count_color = 'rgba(255, 77, 79, 1)';
if (form.sku_count_size == null) form.sku_count_size = 11;
if (form.sku_arrow_color == null) form.sku_arrow_color = form.sku_count_color || 'rgba(255, 77, 79, 1)';
if (form.sku_arrow_size == null) form.sku_arrow_size = 12;
if (form.sku_img_size == null) form.sku_img_size = 44;
if (form.sku_item_gap == null) form.sku_item_gap = 8;
if (form.flat_level_gap == null) form.flat_level_gap = 14;
if (form.flat_value_gap == null) form.flat_value_gap = 8;
if (form.flat_title_gap == null) form.flat_title_gap = 8;
if (form.flat_name_color == null) form.flat_name_color = 'rgba(51, 51, 51, 1)';
if (form.flat_name_weight == null) form.flat_name_weight = '400';
if (form.flat_name_size == null) form.flat_name_size = 12;
if (form.flat_price_color == null) form.flat_price_color = 'rgba(255, 77, 79, 1)';
if (form.flat_price_size == null) form.flat_price_size = 16;
if (form.flat_symbol_color == null) form.flat_symbol_color = 'rgba(255, 77, 79, 1)';
if (form.flat_symbol_size == null) form.flat_symbol_size = 14;
if (form.flat_market_color == null) form.flat_market_color = 'rgba(153, 153, 153, 1)';
if (form.flat_market_size == null) form.flat_market_size = 12;
if (form.flat_price_gap == null) form.flat_price_gap = 8;
if (form.flat_stock_color == null) form.flat_stock_color = 'rgba(153, 153, 153, 1)';
if (form.flat_stock_size == null) form.flat_stock_size = 12;
if (form.flat_stock_gap == null) form.flat_stock_gap = 8;
if (
    form.sku_float_bg == null ||
    form.sku_float_bg === 'rgba(0, 0, 0, 0.45)' ||
    form.sku_float_bg === 'rgba(0,0,0,0.45)' ||
    form.sku_float_bg === 'rgba(0, 0, 0, 0.22)' ||
    form.sku_float_bg === 'rgba(0,0,0,0.22)' ||
    form.sku_float_bg === 'rgba(0, 0, 0, 0.12)' ||
    form.sku_float_bg === 'rgba(0,0,0,0.12)' ||
    form.sku_float_bg === 'rgba(255, 255, 255, 0.72)' ||
    form.sku_float_bg === 'rgba(255,255,255,0.72)'
) {
    form.sku_float_bg = 'rgba(245, 245, 245, 1)';
}
if (form.sku_float_active_bg == null) form.sku_float_active_bg = 'rgba(255, 255, 255, 1)';
if (
    form.sku_float_text_color == null ||
    form.sku_float_text_color === 'rgba(255, 255, 255, 1)' ||
    form.sku_float_text_color === 'rgba(255,255,255,1)'
) {
    form.sku_float_text_color = 'rgba(0, 0, 0, 1)';
}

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
    :deep(.el-form-item__label) {
        width: calc(5em + 12px) !important;
        white-space: nowrap;
    }
    :deep(.form-item-child-label > .el-form-item__label) {
        width: calc(2em + 12px) !important;
        white-space: nowrap;
    }
}
.mini-label {
    width: 2em;
    flex-shrink: 0;
    color: #999;
    font-size: 12px;
    line-height: 1;
}
</style>
