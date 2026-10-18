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
                    <slider v-model="form.content_radius" :min="0" :max="24"></slider>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">价格设置</div>
                <el-form-item label="主色">
                    <color-picker v-model="form.accent_color"></color-picker>
                </el-form-item>
                <el-form-item label="指示器未选">
                    <color-picker v-model="form.indicator_color"></color-picker>
                </el-form-item>
                <el-form-item v-if="is_retail" label="价格标签">
                    <color-text-size-group
                        v-model:color="form.price_label_color"
                        v-model:size="form.price_label_size"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item :label="is_retail ? '到手价' : '现价'">
                    <color-text-size-group
                        v-model:color="form.price_color"
                        v-model:size="form.price_size"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="原价">
                    <color-text-size-group
                        v-model:color="form.market_price_color"
                        v-model:size="form.market_price_size"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <template v-if="is_retail">
                    <el-form-item label="SVIP图标">
                        <upload v-model="form.svip_icon_img" v-model:icon-value="form.svip_icon" is-icon type="img" :limit="1" :size="40"></upload>
                    </el-form-item>
                    <el-form-item label="SVIP文字">
                        <color-text-size-group
                            v-model:color="form.svip_tag_color"
                            v-model:size="form.svip_size"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.svip_tag_bg"></color-picker>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                    <el-form-item label="SVIP价格">
                        <color-text-size-group
                            v-model:color="form.svip_price_color"
                            :type-list="['color']"
                        >
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.svip_price_bg"></color-picker>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                </template>
                <el-form-item v-if="!is_retail" label="折扣色">
                    <color-text-size-group
                        v-model:color="form.discount_color"
                        v-model:size="form.discount_size"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
            </card-container>
            <template v-if="is_retail">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">文案设置</div>
                    <el-form-item label="标题">
                        <color-text-size-group
                            v-model:color="form.title_color"
                            v-model:typeface="form.title_weight"
                            v-model:size="form.title_size"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="辅助信息">
                        <color-text-size-group
                            v-model:color="form.meta_color"
                            v-model:size="form.meta_size"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="标签">
                        <color-text-size-group
                            v-model:color="form.tag_color"
                            v-model:size="form.tag_size"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="边框" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.tag_border_color"></color-picker>
                            </el-form-item>
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.tag_bg_color"></color-picker>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                    <el-form-item label="规格文字">
                        <color-text-size-group
                            v-model:color="form.sku_text_color"
                            v-model:size="form.sku_text_size"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="规格选中">
                        <color-text-size-group
                            v-model:color="form.sku_active_color"
                            v-model:size="form.sku_active_size"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="规格数量">
                        <color-text-size-group
                            v-model:color="form.sku_count_color"
                            v-model:size="form.sku_count_size"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="规格图片">
                        <slider v-model="form.sku_img_size" :min="24" :max="80"></slider>
                    </el-form-item>
                    <el-form-item v-if="theme === '1'" label="规格底色">
                        <color-picker v-model="form.sku_bg_color"></color-picker>
                    </el-form-item>
                    <template v-if="theme === '3'">
                        <el-form-item label="浮层底色">
                            <color-picker v-model="form.sku_float_bg"></color-picker>
                        </el-form-item>
                        <el-form-item label="浮层选中底">
                            <color-picker v-model="form.sku_float_active_bg"></color-picker>
                        </el-form-item>
                        <el-form-item label="浮层文字">
                            <color-picker v-model="form.sku_float_text_color"></color-picker>
                        </el-form-item>
                        <el-form-item label="浮层副文案">
                            <color-picker v-model="form.sku_float_desc_color"></color-picker>
                        </el-form-item>
                    </template>
                </card-container>
            </template>
            <template v-else>
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">会员与优惠</div>
                    <el-form-item label="会员角标">
                        <color-text-size-group
                            v-model:color="form.member_tag_color"
                            v-model:size="form.member_tag_size"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.member_tag_bg"></color-picker>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                    <el-form-item label="优惠标签">
                        <color-text-size-group
                            v-model:color="form.coupon_color"
                            v-model:size="form.coupon_size"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.coupon_bg"></color-picker>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                    <el-form-item label="操作">
                        <color-text-size-group
                            v-model:color="form.action_color"
                            v-model:size="form.action_size"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="操作图标">
                        <slider v-model="form.action_icon_size" :min="12" :max="32"></slider>
                    </el-form-item>
                    <el-form-item label="分割线">
                        <color-picker v-model="form.divider_color"></color-picker>
                    </el-form-item>
                </card-container>
            </template>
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
const is_retail = computed(() => theme.value !== '4');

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
    form.content_radius = 16;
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
if (form.accent_color == null) {
    form.accent_color = 'rgba(255, 77, 79, 1)';
}
if (form.indicator_color == null) {
    form.indicator_color = 'rgba(255, 255, 255, 0.75)';
}
if (form.price_label_color == null) {
    form.price_label_color = 'rgba(255, 77, 79, 1)';
}
if (form.price_label_size == null) {
    form.price_label_size = 11;
}
if (form.price_color == null) {
    form.price_color = 'rgba(255, 77, 79, 1)';
}
if (form.price_size == null) {
    form.price_size = 22;
}
if (form.market_price_color == null) {
    form.market_price_color = 'rgba(153, 153, 153, 1)';
}
if (form.market_price_size == null) {
    form.market_price_size = 12;
}
if (form.svip_tag_bg == null) {
    form.svip_tag_bg = 'rgba(43, 43, 43, 1)';
}
if (form.svip_tag_color == null) {
    form.svip_tag_color = 'rgba(232, 211, 176, 1)';
}
if (form.svip_price_bg == null) {
    form.svip_price_bg = 'rgba(245, 230, 200, 1)';
}
if (form.svip_price_color == null) {
    form.svip_price_color = 'rgba(51, 51, 51, 1)';
}
if (form.svip_size == null) {
    form.svip_size = 10;
}
if (!Array.isArray(form.svip_icon_img)) {
    form.svip_icon_img = [];
}
if (form.svip_icon == null) {
    form.svip_icon = '';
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
if (form.meta_color == null) {
    form.meta_color = 'rgba(153, 153, 153, 1)';
}
if (form.meta_size == null) {
    form.meta_size = 11;
}
if (form.tag_color == null) {
    form.tag_color = 'rgba(255, 77, 79, 1)';
}
if (form.tag_border_color == null) {
    form.tag_border_color = 'rgba(255, 77, 79, 1)';
}
if (form.tag_bg_color == null) {
    form.tag_bg_color = 'rgba(255, 255, 255, 1)';
}
if (form.tag_size == null) {
    form.tag_size = 10;
}
if (form.sku_text_color == null) {
    form.sku_text_color = 'rgba(51, 51, 51, 1)';
}
if (form.sku_text_size == null) {
    form.sku_text_size = 12;
}
if (form.sku_active_color == null) {
    form.sku_active_color = 'rgba(255, 77, 79, 1)';
}
if (form.sku_active_size == null) {
    form.sku_active_size = 12;
}
if (form.sku_bg_color == null) {
    form.sku_bg_color = 'rgba(245, 245, 245, 1)';
}
if (form.sku_count_color == null) {
    form.sku_count_color = 'rgba(255, 77, 79, 1)';
}
if (form.sku_count_size == null) {
    form.sku_count_size = 11;
}
if (form.sku_img_size == null) {
    form.sku_img_size = 44;
}
if (form.sku_float_bg == null) {
    form.sku_float_bg = 'rgba(0, 0, 0, 0.45)';
}
if (form.sku_float_active_bg == null) {
    form.sku_float_active_bg = 'rgba(255, 255, 255, 1)';
}
if (form.sku_float_text_color == null) {
    form.sku_float_text_color = 'rgba(255, 255, 255, 1)';
}
if (form.sku_float_desc_color == null) {
    form.sku_float_desc_color = 'rgba(255, 255, 255, 0.75)';
}
if (form.discount_color == null) {
    form.discount_color = 'rgba(255, 140, 50, 1)';
}
if (form.discount_size == null) {
    form.discount_size = 22;
}
if (form.member_tag_bg == null) {
    form.member_tag_bg = 'rgba(255, 140, 50, 1)';
}
if (form.member_tag_color == null) {
    form.member_tag_color = 'rgba(255, 255, 255, 1)';
}
if (form.member_tag_size == null) {
    form.member_tag_size = 10;
}
if (form.coupon_bg == null) {
    form.coupon_bg = 'rgba(255, 140, 50, 1)';
}
if (form.coupon_color == null) {
    form.coupon_color = 'rgba(255, 255, 255, 1)';
}
if (form.coupon_size == null) {
    form.coupon_size = 10;
}
if (form.action_color == null) {
    form.action_color = 'rgba(153, 153, 153, 1)';
}
if (form.action_size == null) {
    form.action_size = 10;
}
if (form.action_icon_size == null) {
    form.action_icon_size = 18;
}
if (form.divider_color == null) {
    form.divider_color = 'rgba(240, 240, 240, 1)';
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
