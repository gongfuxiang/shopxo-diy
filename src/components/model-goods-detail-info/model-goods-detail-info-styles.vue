<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">相册设置</div>
                <el-form-item label="样式">
                    <el-radio-group v-model="form.hero_height_mode">
                        <el-radio value="square">正方形</el-radio>
                        <el-radio value="screen">屏幕高度比例</el-radio>
                        <el-radio value="custom">自定义</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.hero_height_mode === 'custom'" label="高度">
                    <slider v-model="form.hero_height" :min="160" :max="600"></slider>
                </el-form-item>
                <el-form-item v-else-if="form.hero_height_mode === 'screen'" label="高度比例">
                    <slider v-model="form.hero_height_ratio" :min="20" :max="100"></slider>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.hero_radius"></radius>
                </el-form-item>
                <el-form-item label="占位底色">
                    <background-common
                        v-model:color_list="form.hero_color_list"
                        v-model:direction="form.hero_direction"
                        @mult_color_picker_event="hero_bg_event"
                    />
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">指示器</div>
                <template v-if="is_media">
                    <el-form-item label="背景色">
                        <color-picker v-model="form.indicator_media_bg" default-color="rgba(0, 0, 0, 0.45)"></color-picker>
                    </el-form-item>
                    <el-form-item label="颜色">
                        <color-picker v-model="form.indicator_media_color" default-color="rgba(255, 255, 255, 0.9)"></color-picker>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.indicator_media_size" :min="10" :max="24"></slider>
                    </el-form-item>
                    <el-form-item label="背景圆角">
                        <radius :value="form.indicator_media_radius"></radius>
                    </el-form-item>
                    <el-form-item label="背景边距">
                        <padding :value="form.indicator_media_padding"></padding>
                    </el-form-item>
                    <border-config
                        label="边线"
                        :size-max="50"
                        v-model:show="form.indicator_media_border_is_show"
                        v-model:color="form.indicator_media_border_color"
                        v-model:style="form.indicator_media_border_style"
                        v-model:size="form.indicator_media_border_size"
                    ></border-config>
                    <el-form-item label="选中背景">
                        <color-picker v-model="form.indicator_media_active_bg" default-color="rgba(255, 255, 255, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="选中颜色">
                        <color-picker v-model="form.indicator_media_active_color" default-color="rgba(51, 51, 51, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="选中字号">
                        <slider v-model="form.indicator_media_active_size" :min="10" :max="24"></slider>
                    </el-form-item>
                    <el-form-item label="选中圆角">
                        <radius :value="form.indicator_media_active_radius"></radius>
                    </el-form-item>
                    <el-form-item label="选中边距">
                        <padding :value="form.indicator_media_active_padding"></padding>
                    </el-form-item>
                    <border-config
                        label="选中边线"
                        :size-max="50"
                        v-model:show="form.indicator_media_active_border_is_show"
                        v-model:color="form.indicator_media_active_border_color"
                        v-model:style="form.indicator_media_active_border_style"
                        v-model:size="form.indicator_media_active_border_size"
                    ></border-config>
                </template>
                <template v-else-if="is_number">
                    <el-form-item label="数字颜色">
                        <color-picker v-model="form.indicator_num_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="背景色">
                        <color-picker v-model="form.indicator_num_bg" default-color="rgba(0, 0, 0, 0.45)"></color-picker>
                    </el-form-item>
                    <el-form-item label="数字大小">
                        <slider v-model="form.indicator_num_size" :min="10" :max="24"></slider>
                    </el-form-item>
                    <el-form-item label="背景圆角">
                        <slider v-model="form.indicator_num_radius" :min="0" :max="20"></slider>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.indicator_num_padding"></padding>
                    </el-form-item>
                </template>
                <template v-else>
                    <el-form-item label="选中色">
                        <color-picker v-model="form.indicator_active_color" default-color="rgba(255, 77, 79, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="未选中">
                        <color-picker v-model="form.indicator_color" default-color="rgba(255, 255, 255, 0.75)"></color-picker>
                    </el-form-item>
                </template>
                <el-form-item label="靠边间距">
                    <slider v-model="form.indicator_bottom" :min="0" :max="200"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">视频控件</div>
                <el-form-item label="背景色">
                    <color-picker v-model="form.video_ctrl_bg" default-color="rgba(0, 0, 0, 0.45)"></color-picker>
                </el-form-item>
                <el-form-item label="图标颜色">
                    <color-picker v-model="form.video_ctrl_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="图标大小">
                    <slider v-model="form.video_ctrl_size" :min="12" :max="32"></slider>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.video_ctrl_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.video_ctrl_padding"></padding>
                </el-form-item>
                <el-form-item label="间距">
                    <slider v-model="form.video_ctrl_gap" :min="0" :max="24"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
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
                <el-form-item v-if="is_retail" label="售价标签">
                    <color-text-size-group
                        v-model:color="form.price_label_color"
                        v-model:size="form.price_label_size"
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
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="间距" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.market_price_gap" :min="0" :max="100"></slider>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
            </card-container>
            <template v-if="is_retail">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">文字设置</div>
                    <el-form-item label="标题">
                        <color-text-size-group
                            v-model:color="form.title_color"
                            v-model:typeface="form.title_weight"
                            v-model:size="form.title_size"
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
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="边框" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.tag_border_color"></color-picker>
                            </el-form-item>
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.tag_bg_color"></color-picker>
                            </el-form-item>
                            <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                                <radius :value="form.tag_radius"></radius>
                            </el-form-item>
                            <el-form-item label="内边距" :label-width="36" class="mb-0 w form-item-child-label">
                                <padding :value="form.tag_padding"></padding>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                </card-container>
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">规格设置</div>
                    <el-form-item v-if="theme === '2'" label="分割线">
                        <div class="flex-col gap-12 w">
                            <div class="flex-row align-c gap-12">
                                <el-switch v-model="sku_divider_show"></el-switch>
                                <color-picker v-if="sku_divider_show" v-model="form.sku_divider_color" default-color="rgba(247, 247, 247, 1)"></color-picker>
                            </div>
                            <el-form-item label="间距" :label-width="36" class="mb-0 w form-item-child-label">
                                <slider v-model="form.sku_gap" :min="0" :max="40"></slider>
                            </el-form-item>
                        </div>
                    </el-form-item>
                    <el-form-item v-if="theme !== '0' && theme !== '3'" label="规格值">
                        <color-text-size-group
                            v-model:color="form.sku_text_color"
                            v-model:size="form.sku_text_size"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item v-if="theme === '3'" label="规格值">
                        <color-text-size-group
                            v-model:color="form.sku_float_text_color"
                            v-model:size="form.sku_text_size"
                            default-color="rgba(255, 255, 255, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="规格选中">
                        <color-text-size-group
                            v-model:color="form.sku_active_color"
                            v-model:size="form.sku_active_size"
                            :type-list="theme === '0' ? ['color'] : ['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="规格数量">
                        <color-text-size-group
                            v-model:color="form.sku_count_color"
                            v-model:size="form.sku_count_size"
                            default-color="rgba(255, 77, 79, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="箭头">
                        <color-text-size-group
                            v-model:color="form.sku_arrow_color"
                            v-model:size="form.sku_arrow_size"
                            default-color="rgba(255, 77, 79, 1)"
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
                    </template>
                </card-container>
            </template>
            <template v-else>
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">文字设置</div>
                    <el-form-item label="标题">
                        <color-text-size-group
                            v-model:color="form.title_color"
                            v-model:typeface="form.title_weight"
                            v-model:size="form.title_size"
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
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="边框" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.tag_border_color"></color-picker>
                            </el-form-item>
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.tag_bg_color"></color-picker>
                            </el-form-item>
                            <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                                <radius :value="form.tag_radius"></radius>
                            </el-form-item>
                            <el-form-item label="内边距" :label-width="36" class="mb-0 w form-item-child-label">
                                <padding :value="form.tag_padding"></padding>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                    <el-form-item label="售价标签">
                        <color-text-size-group
                            v-model:color="form.member_tag_color"
                            v-model:size="form.member_tag_size"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                                <color-picker v-model="form.member_tag_bg"></color-picker>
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
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="操作图标">
                        <slider v-model="form.action_icon_size" :min="12" :max="32"></slider>
                    </el-form-item>
                </card-container>
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">规格设置</div>
                    <el-form-item label="分割线">
                        <div class="flex-col gap-12 w">
                            <div class="flex-row align-c gap-12">
                                <el-switch v-model="sku_divider_show"></el-switch>
                                <color-picker v-if="sku_divider_show" v-model="form.sku_divider_color" default-color="rgba(247, 247, 247, 1)"></color-picker>
                            </div>
                            <el-form-item label="间距" :label-width="36" class="mb-0 w form-item-child-label">
                                <slider v-model="form.sku_gap" :min="0" :max="40"></slider>
                            </el-form-item>
                        </div>
                    </el-form-item>
                    <el-form-item label="规格标题">
                        <color-text-size-group
                            v-model:color="form.sku_title_color"
                            v-model:size="form.sku_title_size"
                            default-color="rgba(153, 153, 153, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="规格值">
                        <color-text-size-group
                            v-model:color="form.sku_text_color"
                            v-model:size="form.sku_text_size"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="箭头">
                        <color-text-size-group
                            v-model:color="form.sku5_arrow_color"
                            v-model:size="form.sku_arrow_size"
                            default-color="rgba(153, 153, 153, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                </card-container>
            </template>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_margin, old_padding } from '@/utils/common';
import { clear_goods_info_outer_padding_default, fill_goods_info_card_radius } from '@/config/const/goods-detail-info';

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
const sku_divider_show = computed({
    get: () => {
        if (props.content?.sku_divider_show == null || props.content?.sku_divider_show === '') {
            return props.content?.divider_show !== false;
        }
        return props.content.sku_divider_show !== false;
    },
    set: (val: boolean) => {
        if (props.content) {
            props.content.sku_divider_show = val;
        }
    },
});
clear_goods_info_outer_padding_default(form);
const theme = computed(() => String(props.content?.theme ?? '0'));
const is_retail = computed(() => theme.value !== '4');
const is_number = computed(() => String(props.content?.indicator_type || 'dot') === 'number');
const is_media = computed(() => String(props.content?.indicator_type || 'dot') === 'media');

if (form.hero_height_mode === 'fixed') {
    form.hero_height_mode = 'custom';
} else if (!['square', 'screen', 'custom'].includes(String(form.hero_height_mode))) {
    form.hero_height_mode = 'square';
}
if (form.hero_height == null || !(Number(form.hero_height) > 0)) {
    form.hero_height = 375;
}
if (form.hero_height_ratio == null || !(Number(form.hero_height_ratio) > 0)) {
    form.hero_height_ratio = 50;
}
fill_corner_radius(form, 'hero_radius', 0);
if (!Array.isArray(form.hero_color_list)) {
    form.hero_color_list = [{ color: 'rgba(244, 252, 255, 1)', color_percentage: undefined }];
}
if (form.hero_direction == null) {
    form.hero_direction = '90deg';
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
fill_goods_info_card_radius(form);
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
if (form.accent_color == null || form.accent_color === 'rgba(255, 140, 50, 1)') {
    form.accent_color = 'rgba(255, 77, 79, 1)';
}
if (form.indicator_active_color == null || form.indicator_active_color === 'rgba(255, 140, 50, 1)') {
    form.indicator_active_color = 'rgba(255, 77, 79, 1)';
}
if (form.indicator_color == null) {
    form.indicator_color = 'rgba(255, 255, 255, 0.75)';
}
if (form.indicator_bottom == null) {
    form.indicator_bottom = 20;
}
if (form.indicator_num_size == null) {
    form.indicator_num_size = 12;
}
if (!form.indicator_num_padding || typeof form.indicator_num_padding !== 'object') {
    form.indicator_num_padding = { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 };
}
if (form.indicator_num_color == null) {
    form.indicator_num_color = 'rgba(255, 255, 255, 1)';
}
if (form.indicator_num_bg == null) {
    form.indicator_num_bg = 'rgba(0, 0, 0, 0.45)';
}
if (form.indicator_num_radius == null) {
    form.indicator_num_radius = 10;
}
if (form.indicator_media_bg == null) {
    form.indicator_media_bg = 'rgba(0, 0, 0, 0.45)';
}
if (form.indicator_media_color == null) {
    form.indicator_media_color = 'rgba(255, 255, 255, 0.9)';
}
if (form.indicator_media_size == null || !(Number(form.indicator_media_size) > 0)) {
    form.indicator_media_size = 11;
}
fill_corner_radius(form, 'indicator_media_radius', 12);
if (!form.indicator_media_padding || typeof form.indicator_media_padding !== 'object') {
    form.indicator_media_padding = { ...old_padding, padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 2, padding_right: 2 };
}
if (form.indicator_media_border_is_show == null || form.indicator_media_border_is_show === '') {
    form.indicator_media_border_is_show = '0';
}
if (form.indicator_media_border_color == null) {
    form.indicator_media_border_color = 'rgba(255, 255, 255, 0.35)';
}
if (!form.indicator_media_border_style) {
    form.indicator_media_border_style = 'solid';
}
if (!form.indicator_media_border_size || typeof form.indicator_media_border_size !== 'object') {
    form.indicator_media_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
}
if (form.indicator_media_active_bg == null) {
    form.indicator_media_active_bg = 'rgba(255, 255, 255, 1)';
}
if (form.indicator_media_active_color == null) {
    form.indicator_media_active_color = 'rgba(51, 51, 51, 1)';
}
if (form.indicator_media_active_size == null || !(Number(form.indicator_media_active_size) > 0)) {
    form.indicator_media_active_size = form.indicator_media_size == null || !(Number(form.indicator_media_size) > 0) ? 11 : Number(form.indicator_media_size);
}
fill_corner_radius(form, 'indicator_media_active_radius', 10);
if (!form.indicator_media_active_padding || typeof form.indicator_media_active_padding !== 'object') {
    form.indicator_media_active_padding = { ...old_padding, padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 };
}
if (form.indicator_media_active_border_is_show == null || form.indicator_media_active_border_is_show === '') {
    form.indicator_media_active_border_is_show = '0';
}
if (form.indicator_media_active_border_color == null) {
    form.indicator_media_active_border_color = 'rgba(255, 255, 255, 1)';
}
if (!form.indicator_media_active_border_style) {
    form.indicator_media_active_border_style = 'solid';
}
if (!form.indicator_media_active_border_size || typeof form.indicator_media_active_border_size !== 'object') {
    form.indicator_media_active_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
}
if (form.video_ctrl_bg == null) {
    form.video_ctrl_bg = 'rgba(0, 0, 0, 0.45)';
}
if (form.video_ctrl_color == null) {
    form.video_ctrl_color = 'rgba(255, 255, 255, 1)';
}
fill_corner_radius(form, 'video_ctrl_radius', 14);
if (
    form.video_ctrl_radius &&
    typeof form.video_ctrl_radius === 'object' &&
    Number(form.video_ctrl_radius.radius) === 28 &&
    Number(form.video_ctrl_radius.radius_top_left) === 28 &&
    Number(form.video_ctrl_radius.radius_top_right) === 28 &&
    Number(form.video_ctrl_radius.radius_bottom_left) === 28 &&
    Number(form.video_ctrl_radius.radius_bottom_right) === 28
) {
    form.video_ctrl_radius = { radius: 14, radius_top_left: 14, radius_top_right: 14, radius_bottom_left: 14, radius_bottom_right: 14 };
}
if (!form.video_ctrl_padding || typeof form.video_ctrl_padding !== 'object') {
    form.video_ctrl_padding = { ...old_padding, padding: 6, padding_top: 6, padding_bottom: 6, padding_left: 6, padding_right: 6 };
} else if (
    Number(form.video_ctrl_padding.padding_top) === 12 &&
    Number(form.video_ctrl_padding.padding_bottom) === 12 &&
    Number(form.video_ctrl_padding.padding_left) === 12 &&
    Number(form.video_ctrl_padding.padding_right) === 12
) {
    form.video_ctrl_padding = { ...old_padding, padding: 6, padding_top: 6, padding_bottom: 6, padding_left: 6, padding_right: 6 };
}
if (form.video_ctrl_size == null || !(Number(form.video_ctrl_size) > 0) || Number(form.video_ctrl_size) === 16) {
    form.video_ctrl_size = 14;
}
if (form.video_ctrl_gap == null) {
    form.video_ctrl_gap = 8;
}
if (form.price_label_color == null) {
    form.price_label_color = 'rgba(255, 77, 79, 1)';
}
if (form.price_label_size == null) {
    form.price_label_size = 11;
}
if (form.price_label_padding == null || typeof form.price_label_padding !== 'object') {
    form.price_label_padding = { padding: 0, padding_top: 0, padding_bottom: 0, padding_left: 0, padding_right: 0 };
}
if (form.price_color == null || form.price_color === 'rgba(255, 140, 50, 1)') {
    form.price_color = 'rgba(255, 77, 79, 1)';
}
if (form.price_size == null) {
    form.price_size = 22;
}
if (form.price_symbol_color == null) {
    form.price_symbol_color = 'rgba(255, 77, 79, 1)';
}
if (form.price_symbol_size == null) {
    form.price_symbol_size = 14;
}
if (form.market_price_color == null) {
    form.market_price_color = 'rgba(153, 153, 153, 1)';
}
if (form.market_price_size == null) {
    form.market_price_size = 12;
}
if (form.market_price_gap == null) {
    form.market_price_gap = 8;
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
if (form.brief_color == null) {
    form.brief_color = 'rgba(153, 153, 153, 1)';
}
if (form.brief_size == null || form.brief_size === '') {
    form.brief_size = 12;
}
if (form.brief_gap == null || form.brief_gap === '') {
    form.brief_gap = 6;
}
if (form.meta_gap == null || form.meta_gap === '') {
    form.meta_gap = 8;
}
if (form.meta_color == null) {
    form.meta_color = 'rgba(153, 153, 153, 1)';
}
if (form.meta_size == null) {
    form.meta_size = 11;
}
if (form.sku_title_color == null) {
    form.sku_title_color = form.meta_color || 'rgba(153, 153, 153, 1)';
}
if (form.sku_title_size == null) {
    form.sku_title_size = form.meta_size || 11;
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
if (form.tag_radius == null || typeof form.tag_radius !== 'object') {
    form.tag_radius = { radius: 3, radius_top_left: 3, radius_top_right: 3, radius_bottom_left: 3, radius_bottom_right: 3 };
}
if (form.tag_padding == null || typeof form.tag_padding !== 'object') {
    form.tag_padding = { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 6, padding_right: 6 };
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
if (form.sku_arrow_color == null) {
    form.sku_arrow_color = form.sku_count_color || 'rgba(255, 77, 79, 1)';
}
if (form.sku5_arrow_color == null) {
    form.sku5_arrow_color = 'rgba(153, 153, 153, 1)';
}
if (form.sku_arrow_size == null) {
    form.sku_arrow_size = 12;
}
if (form.sku_img_size == null) {
    form.sku_img_size = 44;
}
if (form.sku_float_bg == null || form.sku_float_bg === 'rgba(0, 0, 0, 0.22)' || form.sku_float_bg === 'rgba(0,0,0,0.22)') {
    form.sku_float_bg = 'rgba(0, 0, 0, 0.45)';
}
if (form.sku_float_active_bg == null) {
    form.sku_float_active_bg = 'rgba(255, 255, 255, 1)';
}
if (form.sku_float_text_color == null) {
    form.sku_float_text_color = 'rgba(255, 255, 255, 1)';
}
if (form.discount_color == null || form.discount_color === 'rgba(255, 140, 50, 1)') {
    form.discount_color = 'rgba(255, 77, 79, 1)';
}
if (form.discount_size == null) {
    form.discount_size = 22;
}
if (form.member_tag_bg == null || form.member_tag_bg === 'rgba(255, 140, 50, 1)') {
    form.member_tag_bg = 'rgba(255, 77, 79, 1)';
}
if (form.member_tag_color == null) {
    form.member_tag_color = 'rgba(255, 255, 255, 1)';
}
if (form.member_tag_size == null) {
    form.member_tag_size = 10;
}
if (form.member_tag_radius == null || typeof form.member_tag_radius !== 'object') {
    form.member_tag_radius = { radius: 4, radius_top_left: 4, radius_top_right: 4, radius_bottom_left: 4, radius_bottom_right: 4 };
}
if (form.member_tag_padding == null || typeof form.member_tag_padding !== 'object') {
    form.member_tag_padding = { padding: 0, padding_top: 2, padding_bottom: 2, padding_left: 6, padding_right: 6 };
}
if (form.coupon_bg == null || form.coupon_bg === 'rgba(255, 140, 50, 1)') {
    form.coupon_bg = 'rgba(255, 77, 79, 1)';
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
if (form.divider_color == null || form.divider_color === 'rgba(240, 240, 240, 1)' || form.divider_color === 'rgba(240,240,240,1)') {
    form.divider_color = 'rgba(247, 247, 247, 1)';
}
if (form.sku_divider_color == null || form.sku_divider_color === '') {
    form.sku_divider_color = form.divider_color;
}
if (form.sku_gap == null || form.sku_gap === '') {
    form.sku_gap = 12;
}

const hero_bg_event = (arry: color_list[], type: number) => {
    form.hero_color_list = arry;
    form.hero_direction = type.toString();
};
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
    :deep(.form-item-child-label > .el-form-item__label) {
        width: calc(3em + 12px) !important;
        white-space: nowrap;
    }
}
</style>
