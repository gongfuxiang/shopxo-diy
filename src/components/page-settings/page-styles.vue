<template>
    <div class="w h">
        <el-form :model="form" label-width="70">
            <card-container>
                <div class="mb-12">头部样式</div>
                <el-form-item label="顶部背景">
                    <div class="w h flex-col gap-10">
                        <el-radio-group v-model="form.header_background_type" @change="header_background_type_change_event">
                            <el-radio value="transparent">透明</el-radio>
                            <el-radio value="color_image">颜色/图片</el-radio>
                        </el-radio-group>
                        <template v-if="form.header_background_type === 'color_image'">
                            <mult-color-picker :value="form.header_background_color_list" :type="form.header_background_direction" @update:value="mult_color_picker_event"></mult-color-picker>
                            <div class="flex-row jc-sb align-c">
                                <div class="size-12">背景图</div>
                                <bg-btn-style v-model="form.header_background_img_style"></bg-btn-style>
                            </div>
                            <upload v-model="form.header_background_img" :limit="1"></upload>
                        </template>
                    </div>
                </el-form-item>
                <el-form-item label="状态栏">
                    <el-radio-group v-model="form.function_buttons_type">
                        <el-radio value="0">黑色</el-radio>
                        <el-radio value="1">白色</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="['1', '2', '3'].includes(page_content.theme)" label="标题名称">
                    <color-text-size-group v-model:color="form.header_background_title_color" v-model:typeface="form.header_background_title_typeface" v-model:size="form.header_background_title_size" v-model:up-color="form.up_slide_title_color" :is-up-slide-display="form.up_slide_display == '1'" default-color="#000000"></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="form.header_background_type == 'transparent'" label="沉浸样式">
                    <div class="flex-row align-c gap-10">
                        <el-switch v-model="form.immersive_style" active-value="1" inactive-value="0" @change="change_immersive_style"></el-switch>
                        <!-- <tooltip content="1.开启沉浸样式时，不可添加选项卡和选项卡轮播。<br/>2.并且商品选项卡和文章选项卡的选项卡置顶功能禁用"></tooltip> -->
                    </div>
                </el-form-item>
                <el-form-item v-if="form.header_background_type == 'transparent' && form.immersive_style === '1'" label="安全距离">
                    <div class="flex-row align-c gap-10">
                        <el-switch v-model="form.general_safe_distance_value" active-value="1" inactive-value="0" @change="general_safe_distance_value_change"></el-switch>
                        <tooltip content="开启后第一个组件上内边距将增加顶部安全距离+导航高度"></tooltip>
                    </div>
                </el-form-item>
                <el-form-item label="上滑展示">
                    <el-switch v-model="form.up_slide_display" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <template v-if="form.up_slide_display == '1'">
                    <el-form-item v-if="['2', '3'].includes(page_content.theme) && !isEmpty(page_content.logo)" label="上滑logo">
                        <upload v-model="form.up_slide_logo" :limit="1"></upload>
                    </el-form-item>
                    <el-form-item label="上滑背景">
                        <background-common v-model:color_list="form.up_slide_background_color_list" v-model:direction="form.up_slide_background_direction" v-model:img_style="form.up_slide_background_img_style" v-model:img="form.up_slide_background_img" @mult_color_picker_event="up_slide_mult_color_picker_event" />
                    </el-form-item>
                </template>
                <el-form-item v-if="page_content.data_alone_row_value.length > 0" label="换行间距">
                    <slider v-model="form.data_alone_row_space" :max="100"></slider>
                </el-form-item>
            </card-container>
            <div class="bg-f5 divider-line" />
            <card-container v-if="form.left_back_btn && form.up_slide_left_back_btn">
                <div class="mb-12">返回图标</div>
                <div class="size-12 cr-c mb-12">打开新页面才会出现返回按钮</div>
                <el-form-item label="背景">
                    <color-picker v-model="form.left_back_btn.bg" default-color=""></color-picker>
                </el-form-item>
                <el-form-item label="颜色">
                    <color-picker v-model="form.left_back_btn.color" default-color="#333"></color-picker>
                </el-form-item>
                <el-form-item label="图标大小">
                    <el-radio-group v-model="form.left_back_btn.icon_size">
                        <el-radio value="28">大</el-radio>
                        <el-radio value="23">中</el-radio>
                        <el-radio value="18">小</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.left_back_btn.radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.left_back_btn.padding"></padding>
                </el-form-item>
                <border-config label="边线" :size-max="50" default-color="" v-model:show="form.left_back_btn.border_is_show" v-model:color="form.left_back_btn.border_color" v-model:style="form.left_back_btn.border_style" v-model:size="form.left_back_btn.border_size"></border-config>
                <template v-if="form.up_slide_display == '1'">
                    <div class="up-slide-split flex-row align-c gap-8">
                        <div class="up-slide-split-line flex-1"></div>
                        <div class="flex-row align-c gap-8 flex-shrink">
                            <span class="size-12 cr-c">上滑</span>
                            <el-switch v-model="form.up_slide_left_back_btn.is_enable" active-value="1" inactive-value="0"></el-switch>
                        </div>
                        <div class="up-slide-split-line flex-1"></div>
                    </div>
                    <template v-if="form.up_slide_left_back_btn.is_enable == '1'">
                        <el-form-item label="背景">
                            <color-picker v-model="form.up_slide_left_back_btn.bg" default-color=""></color-picker>
                        </el-form-item>
                        <el-form-item label="颜色">
                            <color-picker v-model="form.up_slide_left_back_btn.color" default-color=""></color-picker>
                        </el-form-item>
                        <border-config label="边线" :size-max="50" default-color="" v-model:show="form.up_slide_left_back_btn.border_is_show" v-model:color="form.up_slide_left_back_btn.border_color" v-model:style="form.up_slide_left_back_btn.border_style" v-model:size="form.up_slide_left_back_btn.border_size"></border-config>
                    </template>
                </template>
            </card-container>
            <template v-if="['4', '5'].includes(page_content.theme)">
                <div class="bg-f5 divider-line" />
                <card-container>
                    <div class="mb-12">定位设置</div>
                    <el-form-item label="定位背景">
                        <background-common v-model:color_list="form.location_color_list" v-model:direction="form.location_direction" v-model:img_style="form.location_background_img_style" v-model:img="form.location_background_img" @mult_color_picker_event="location_mult_color_picker_event" />
                    </el-form-item>
                    <el-form-item label="定位颜色">
                        <div class="flex-col gap-10">
                            <div class="flex-row gap-10"><span v-if="form.up_slide_display == '1' && page_content.positioning_name_float !== '1'" class="desc-title">默认</span><color-picker v-model="form.location_color" default-color="#333"></color-picker></div>
                            <div v-if="form.up_slide_display == '1' && page_content.positioning_name_float !== '1'" class="flex-row gap-10"><span class="desc-title">上滑</span><color-picker v-model="form.up_slide_location_color"></color-picker></div>
                        </div>
                    </el-form-item>
                    <template v-if="!isEmpty(page_content.location_left_icon)">
                        <el-form-item label="左侧图标">
                            <el-radio-group v-model="form.location_left_icon_size">
                                <el-radio :value="14">大</el-radio>
                                <el-radio :value="12">中</el-radio>
                                <el-radio :value="8">小</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </template>
                    <template v-if="!isEmpty(page_content.location_right_icon)">
                        <el-form-item label="右侧图标">
                            <el-radio-group v-model="form.location_right_icon_size">
                                <el-radio :value="14">大</el-radio>
                                <el-radio :value="12">中</el-radio>
                                <el-radio :value="8">小</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </template>
                    <el-form-item label="圆角">
                        <radius :value="form.location_radius"></radius>
                    </el-form-item>
                    <el-form-item label="内间距">
                        <padding :value="form.location_padding"></padding>
                    </el-form-item>
                    <el-form-item label="外边距">
                        <margin :value="form.location_margin"></margin>
                    </el-form-item>
                    <!-- 边框处理 -->
                    <border-config v-model:show="form.location_border_show" v-model:color="form.location_border_color" v-model:style="form.location_border_style" v-model:size="form.location_border_size" :type-list="['color', 'style', 'size']" default-color="#FF3F3F"></border-config>
                </card-container>
            </template>
            <div class="bg-f5 divider-line" />
            <card-container>
                <div class="mb-12">左侧图标下拉 · 触发图标</div>
                <el-form-item label="背景">
                    <color-picker v-model="form.left_dropdown_bg" default-color=""></color-picker>
                </el-form-item>
                <el-form-item label="颜色">
                    <color-picker v-model="form.left_dropdown_color" default-color="#333"></color-picker>
                </el-form-item>
                <el-form-item label="图标大小">
                    <el-radio-group v-model="form.left_dropdown_icon_size">
                        <el-radio value="28">大</el-radio>
                        <el-radio value="23">中</el-radio>
                        <el-radio value="18">小</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.left_dropdown_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.left_dropdown_padding"></padding>
                </el-form-item>
                <border-config label="边线" :size-max="50" default-color="" v-model:show="form.left_dropdown_border_is_show" v-model:color="form.left_dropdown_border_color" v-model:style="form.left_dropdown_border_style" v-model:size="form.left_dropdown_border_size"></border-config>
                <template v-if="form.up_slide_display == '1' && form.up_slide_left_dropdown">
                    <div class="up-slide-split flex-row align-c gap-8">
                        <div class="up-slide-split-line flex-1"></div>
                        <div class="flex-row align-c gap-8 flex-shrink">
                            <span class="size-12 cr-c">上滑</span>
                            <el-switch v-model="form.up_slide_left_dropdown.is_enable" active-value="1" inactive-value="0"></el-switch>
                        </div>
                        <div class="up-slide-split-line flex-1"></div>
                    </div>
                    <template v-if="form.up_slide_left_dropdown.is_enable == '1'">
                        <el-form-item label="背景">
                            <color-picker v-model="form.up_slide_left_dropdown.bg" default-color=""></color-picker>
                        </el-form-item>
                        <el-form-item label="颜色">
                            <color-picker v-model="form.up_slide_left_dropdown.color" default-color=""></color-picker>
                        </el-form-item>
                        <border-config label="边线" :size-max="50" default-color="" v-model:show="form.up_slide_left_dropdown.border_is_show" v-model:color="form.up_slide_left_dropdown.border_color" v-model:style="form.up_slide_left_dropdown.border_style" v-model:size="form.up_slide_left_dropdown.border_size"></border-config>
                    </template>
                </template>
            </card-container>
            <div class="bg-f5 divider-line" />
            <card-container>
                <div class="mb-12">左侧图标下拉 · 列表</div>
                <el-form-item label="文字颜色">
                    <color-picker v-model="form.left_dropdown_list_color" default-color="#333"></color-picker>
                </el-form-item>
                <el-form-item label="字号">
                    <slider v-model="form.left_dropdown_list_size" :max="40"></slider>
                </el-form-item>
                <el-form-item label="图标大小">
                    <slider v-model="form.left_dropdown_list_icon_size" :max="40"></slider>
                </el-form-item>
                <el-form-item label="项间距">
                    <slider v-model="form.left_dropdown_list_space" :max="40"></slider>
                </el-form-item>
                <el-form-item label="图文间距">
                    <slider v-model="form.left_dropdown_list_gap" :max="40"></slider>
                </el-form-item>
                <el-form-item label="容器背景">
                    <color-picker v-model="form.left_dropdown_panel_bg" default-color="#ffffff"></color-picker>
                </el-form-item>
                <el-form-item label="容器宽度">
                    <slider v-model="form.left_dropdown_panel_width" :min="60" :max="300"></slider>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.left_dropdown_panel_padding"></padding>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.left_dropdown_panel_radius"></radius>
                </el-form-item>
                <border-config label="边线" :size-max="50" default-color="rgba(0, 0, 0, 0.08)" v-model:show="form.left_dropdown_panel_border_is_show" v-model:color="form.left_dropdown_panel_border_color" v-model:style="form.left_dropdown_panel_border_style" v-model:size="form.left_dropdown_panel_border_size"></border-config>
            </card-container>
            <div class="bg-f5 divider-line" />
            <card-container>
                <div class="mb-12">右侧图标样式</div>
                <el-form-item label="图标大小">
                    <el-radio-group v-model="form.img_size">
                        <el-radio value="28">大</el-radio>
                        <el-radio value="23">中</el-radio>
                        <el-radio value="18">小</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="图标间距">
                    <el-radio-group v-model="form.img_space">
                        <el-radio value="25">大</el-radio>
                        <el-radio value="15">中</el-radio>
                        <el-radio value="10">小</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="图标颜色">
                    <div class="flex-col gap-10">
                        <div class="flex-row gap-10"><span v-if="form.up_slide_display == '1'" class="desc-title">默认</span><color-picker v-model="form.img_color" default-color="#666"></color-picker></div>
                        <div v-if="form.up_slide_display == '1'" class="flex-row gap-10"><span class="desc-title">上滑</span><color-picker v-model="form.up_slide_icon_color"></color-picker></div>
                    </div>
                </el-form-item>
            </card-container>
        </el-form>
        <template v-if="['3', '5'].includes(content.theme)">
            <div class="bg-f5 divider-line" />
            <model-search-styles :value="form" :content="props.content" :is-show-common="false"></model-search-styles>
        </template>
        <div class="bg-f5 divider-line" />
        <common-styles :value="form.common_style" :is-margin="false" :is-shadow="false" :is-radius="false" :is-floating-up="false" :is-up-down="false" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { isEmpty } from "lodash";
import { fill_corner_radius, old_padding } from '@/utils/common';
import { normalize_header_icon_styles } from '@/config/const/header-nav';
import { commonStore } from '@/store';
const common_store = commonStore();
const props = defineProps({
    value: {
        type: Object,
        default: () => {
            return {};
        },
    },
    content: {
        type: Object,
        default: () => {},
    },
});
const emit = defineEmits(['update:value']);
const state = reactive({
    form: props.value,
    page_content: props.content,
});
// 如果需要解构，确保使用toRefs
const { form, page_content } = toRefs(state);

const ensure_left_dropdown_style = (style: Record<string, any>) => {
    if (!style || typeof style !== 'object') {
        return;
    }
    normalize_header_icon_styles(style);
    if (style.left_dropdown_bg == null) {
        style.left_dropdown_bg = '';
    }
    if (style.left_dropdown_color == null) {
        style.left_dropdown_color = '#333';
    }
    if (style.left_dropdown_icon_size == null || style.left_dropdown_icon_size === '') {
        style.left_dropdown_icon_size = '23';
    } else {
        // 兼容旧数据：滑块数字映射到大中小
        const n = Number(style.left_dropdown_icon_size);
        if (!['28', '23', '18'].includes(String(style.left_dropdown_icon_size)) && Number.isFinite(n)) {
            style.left_dropdown_icon_size = n >= 26 ? '28' : n <= 20 ? '18' : '23';
        } else {
            style.left_dropdown_icon_size = String(style.left_dropdown_icon_size);
        }
    }
    fill_corner_radius(style, 'left_dropdown_radius', 4);
    if (!style.left_dropdown_padding || typeof style.left_dropdown_padding !== 'object') {
        style.left_dropdown_padding = { ...old_padding, padding: 4, padding_top: 4, padding_right: 4, padding_bottom: 4, padding_left: 4 };
    }
    if (style.left_dropdown_border_is_show == null) {
        style.left_dropdown_border_is_show = '0';
    }
    if (!style.left_dropdown_border_style) {
        style.left_dropdown_border_style = 'solid';
    }
    // 未定义才补默认；null/'' 视为已清除
    if (style.left_dropdown_border_color === undefined) {
        style.left_dropdown_border_color = '#333';
    } else if (style.left_dropdown_border_color == null) {
        style.left_dropdown_border_color = '';
    }
    if (!style.left_dropdown_border_size || typeof style.left_dropdown_border_size !== 'object') {
        style.left_dropdown_border_size = { ...old_padding, padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
    }
    if (style.left_dropdown_panel_bg == null) {
        style.left_dropdown_panel_bg = '#ffffff';
    }
    if (style.left_dropdown_panel_width == null || style.left_dropdown_panel_width === '') {
        style.left_dropdown_panel_width = 120;
    }
    fill_corner_radius(style, 'left_dropdown_panel_radius', 8);
    if (!style.left_dropdown_panel_padding || typeof style.left_dropdown_panel_padding !== 'object') {
        style.left_dropdown_panel_padding = { ...old_padding, padding: 8, padding_top: 8, padding_right: 12, padding_bottom: 8, padding_left: 12 };
    }
    if (style.left_dropdown_panel_border_is_show == null) {
        style.left_dropdown_panel_border_is_show = '0';
    }
    if (!style.left_dropdown_panel_border_style) {
        style.left_dropdown_panel_border_style = 'solid';
    }
    if (style.left_dropdown_panel_border_color == null) {
        style.left_dropdown_panel_border_color = 'rgba(0, 0, 0, 0.08)';
    }
    if (!style.left_dropdown_panel_border_size || typeof style.left_dropdown_panel_border_size !== 'object') {
        style.left_dropdown_panel_border_size = { ...old_padding, padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
    }
    if (style.left_dropdown_list_color == null) {
        style.left_dropdown_list_color = '#333';
    }
    if (style.left_dropdown_list_size == null) {
        style.left_dropdown_list_size = 13;
    }
    if (style.left_dropdown_list_icon_size == null) {
        style.left_dropdown_list_icon_size = 16;
    }
    if (style.left_dropdown_list_space == null) {
        style.left_dropdown_list_space = 12;
    }
    if (style.left_dropdown_list_gap == null) {
        style.left_dropdown_list_gap = 8;
    }
};

// 首屏前先补齐，避免 left_back_btn 未定义
ensure_left_dropdown_style(form.value);

// 监听属性变化
watchEffect(() => {
    form.value = props.value;
    page_content.value = props.content;
    ensure_left_dropdown_style(form.value);
});
watch(
    () => form.value?.left_back_btn?.color,
    (c) => {
        if (form.value) {
            form.value.left_back_btn_color = c || '#333';
        }
    }
);
watch(
    () => form.value?.up_slide_left_back_btn?.color,
    (c) => {
        if (form.value) {
            form.value.up_slide_left_back_btn_color = c || '';
        }
    }
);

const header_background_type_change_event = (val: any) => {
    if (val === 'color_image') {
        form.value.immersive_style = '0';
        // 沉浸模式关闭的时候，安全距离关闭
        form.value.general_safe_distance_value = '0';
        common_store.set_is_general_safe_distance(false);
        common_store.set_is_immersion_model(false);
    } else {
        // 没有tabs的情况下，默认开启沉浸模式
        // if (!common_store.is_have_tabs) {
        form.value.immersive_style = '1';
        common_store.set_is_immersion_model(true);
        // }
    }
};

const common_styles_update = (val: Object) => {
    form.value.common_style = val;
};
const mult_color_picker_event = (arry: color_list[], type: number) => {
    form.value.header_background_color_list = arry;
    form.value.header_background_direction = type.toString();
};
const up_slide_mult_color_picker_event = (arry: color_list[], type: number) => {
    form.value.up_slide_background_color_list = arry;
    form.value.up_slide_background_direction = type.toString();
};
// 定位背景处理
const location_mult_color_picker_event = (arry: color_list[], type: number) => {
    form.value.location_color_list = arry;
    form.value.location_direction = type.toString();
};
const change_immersive_style = (val: string | number | boolean) => {
    if (val === '0') {
        // 沉浸模式关闭的时候，安全距离关闭
        // form.value.general_safe_distance_value = '0';
        // common_store.set_is_general_safe_distance(false);
        common_store.set_is_immersion_model(false);
    } else {
        // 沉浸模式开启的时候，安全距离打开
        // form.value.general_safe_distance_value = '1';
        // common_store.set_is_general_safe_distance(true);
        common_store.set_is_immersion_model(true);
    }
};

const general_safe_distance_value_change = (val: string | number | boolean) => {
    if (val === '0') {
        common_store.set_is_general_safe_distance(false);
        return;
    }
    common_store.set_is_general_safe_distance(true);
}
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
.desc-title {
    font-size: 1.2rem;
    color: #999;
}
.up-slide-split {
    margin: 16px 0 8px;
}
.up-slide-split-line {
    height: 1px;
    background: #e8e8e8;
}
</style>
