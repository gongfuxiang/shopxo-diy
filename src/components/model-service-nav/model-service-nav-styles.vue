<template>
    <div class="styles">
        <el-form :model="form" label-width="70">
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
                <el-form-item v-if="title_show == '1'" label="标题">
                    <color-text-size-group
                        v-model:color="form.title_color"
                        v-model:size="form.title_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <template v-if="title_bar_show === '1'">
                    <el-form-item label="图标大小">
                        <slider v-model="form.title_bar_size" :min="10" :max="100"></slider>
                    </el-form-item>
                    <el-form-item v-if="has_title_bar_icon" label="图标颜色">
                        <color-picker v-model="form.title_bar_icon_color" default-color="rgba(255, 77, 99, 1)"></color-picker>
                    </el-form-item>
                </template>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">服务项设置</div>
                <el-form-item label="图标">
                    <color-text-size-group
                        v-model:color="form.icon_color"
                        v-model:size="form.icon_size"
                        default-color="rgba(51, 51, 51, 1)"
                        slider-name="大小"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="文字">
                    <color-text-size-group
                        v-model:color="form.item_color"
                        v-model:size="form.item_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="间距">
                    <slider v-model="form.icon_text_gap" :min="0" :max="40"></slider>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.item_padding"></padding>
                </el-form-item>
                <template v-if="theme === '0'">
                    <el-form-item label="右侧文案">
                        <color-text-size-group
                            v-model:color="form.right_text_color"
                            v-model:size="form.right_text_size"
                            default-color="rgba(153, 153, 153, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item v-if="arrow_show === '1'" label="右侧图标">
                        <color-text-size-group
                            v-model:color="form.arrow_color"
                            v-model:size="form.arrow_size"
                            default-color="rgba(153, 153, 153, 1)"
                            slider-name="大小"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                </template>
                <template v-if="theme === '0'">
                    <el-form-item label="分割线">
                        <color-text-size-group
                            v-model:color="form.divider_color"
                            v-model:size="form.divider_height"
                            slider-name="高度"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="类型" :label-width="36" class="mb-0 w form-item-child-label">
                                <el-radio-group v-model="form.divider_style">
                                    <el-radio value="dashed"><icon name="line-point" class="re top-2" size="32"></icon></el-radio>
                                    <el-radio value="solid"><icon name="line" class="re top-2" size="32"></icon></el-radio>
                                    <el-radio value="dotted"><icon name="line-point" class="re top-2" size="32"></icon></el-radio>
                                </el-radio-group>
                            </el-form-item>
                            <el-form-item label="边距" :label-width="36" class="mb-0 w form-item-child-label">
                                <margin :value="form.divider_margin"></margin>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                </template>
            </card-container>
            <template v-if="theme === '1' && display_style === 'slide'">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">轮播设置</div>
                    <el-form-item label="自动轮播">
                        <el-switch v-model="form.is_roll" active-value="1" inactive-value="0" />
                    </el-form-item>
                    <template v-if="form.is_roll == '1'">
                        <el-form-item label="间隔时间">
                            <slider v-model="form.interval_time" :min="1" :max="100"></slider>
                        </el-form-item>
                    </template>
                    <el-form-item v-if="row === 1" label="滚动方式">
                        <el-radio-group v-model="form.rolling_fashion">
                            <el-radio value="translation">平移</el-radio>
                            <el-radio value="cut-screen">切屏</el-radio>
                        </el-radio-group>
                    </el-form-item>
                </card-container>
                <div class="divider-line"></div>
                <card-container>
                    <carousel-indicator :value="form"></carousel-indicator>
                </card-container>
            </template>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { isEmpty } from 'lodash';
import { old_margin } from '@/utils/common';
import { normalize_service_nav_style } from '@/config/const/service-nav';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    theme: {
        type: String,
        default: '0',
    },
    titleShow: {
        type: String,
        default: '1',
    },
    arrowShow: {
        type: String,
        default: '1',
    },
    displayStyle: {
        type: String,
        default: 'fixed',
    },
    row: {
        type: [Number, String],
        default: 1,
    },
    content: {
        type: Object,
        default: () => ({}),
    },
});

const form = ref(props.value);
const title_show = computed(() => String(props.titleShow ?? '1'));
const theme = computed(() => String(props.theme ?? '0'));
const arrow_show = computed(() => String(props.arrowShow ?? '1'));
const display_style = computed(() => String(props.displayStyle ?? 'fixed'));
const row = computed(() => Number(props.row) || 1);
const title_bar_show = computed(() => (String(props.content?.title_bar_show ?? '0') === '1' ? '1' : '0'));
const has_title_bar_icon = computed(() => !isEmpty(props.content?.title_bar_icon));
const valid_directions = ['90deg', '180deg', '45deg', '315deg'];
if (!valid_directions.includes(form.value.content_direction)) {
    form.value.content_direction = '90deg';
}

const content_bg_event = (arry: color_list[], type: number) => {
    form.value.content_color_list = arry;
    form.value.content_direction = type.toString();
};
const common_styles_update = (val: Object) => {
    form.value.common_style = val;
};

/** 兼容旧数字边距 → margin 对象 */
const ensure_margin = (val: any) => {
    if (val && typeof val === 'object' && 'margin_top' in val) {
        return val;
    }
    const n = typeof val === 'number' ? val : 0;
    return { ...old_margin, margin: n, margin_top: n, margin_bottom: n, margin_left: n, margin_right: n };
};

/** 旧 item_gap / 数字 → padding 对象（须在 setup 同步执行，否则 padding 组件会绑到空对象） */
const ensure_item_padding = () => {
    if (form.value.item_padding && typeof form.value.item_padding === 'object' && 'padding_top' in form.value.item_padding) {
        return;
    }
    form.value.item_padding = {
        padding: 0,
        padding_top: 10,
        padding_bottom: 10,
        padding_left: 0,
        padding_right: 0,
    };
};

// 默认同步补齐，保证 <padding :value="form.item_padding"> 能绑到真实对象
if (form.value.title_color === undefined) {
    form.value.title_color = 'rgba(51, 51, 51, 1)';
}
if (form.value.title_size === undefined) {
    form.value.title_size = 15;
}
if (form.value.item_color === undefined) {
    form.value.item_color = 'rgba(51, 51, 51, 1)';
}
if (form.value.item_size === undefined) {
    form.value.item_size = 12;
}
if (form.value.icon_size === undefined) {
    form.value.icon_size = 28;
}
if (form.value.icon_color === undefined) {
    form.value.icon_color = 'rgba(51, 51, 51, 1)';
}
if (form.value.icon_text_gap == null || form.value.icon_text_gap === '') {
    form.value.icon_text_gap = 12;
}
ensure_item_padding();
if (form.value.arrow_color === undefined) {
    form.value.arrow_color = 'rgba(153, 153, 153, 1)';
}
if (form.value.arrow_size === undefined) {
    form.value.arrow_size = 12;
}
if (form.value.right_text_color === undefined) {
    form.value.right_text_color = 'rgba(153, 153, 153, 1)';
}
if (form.value.right_text_size === undefined) {
    form.value.right_text_size = 12;
}
if (form.value.divider_color === undefined) {
    form.value.divider_color = 'rgba(240, 240, 240, 1)';
}
if (form.value.divider_height === undefined) {
    form.value.divider_height = 1;
}
if (!form.value.divider_style) {
    form.value.divider_style = 'solid';
}
if (form.value.divider_margin === undefined) {
    form.value.divider_margin = { ...old_margin };
} else {
    form.value.divider_margin = ensure_margin(form.value.divider_margin);
}
if (!Array.isArray(form.value.content_color_list)) {
    form.value.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
}
if (!Array.isArray(form.value.content_background_img)) {
    form.value.content_background_img = [];
}
if (form.value.content_background_img_style === undefined) {
    form.value.content_background_img_style = '0';
}
normalize_service_nav_style(form.value);
if (form.value.content_padding === undefined || typeof form.value.content_padding === 'number') {
    const n = typeof form.value.content_padding === 'number' ? form.value.content_padding : 14;
    form.value.content_padding = {
        padding: n,
        padding_top: n,
        padding_bottom: n,
        padding_left: n,
        padding_right: n,
    };
}
if (form.value.is_roll === undefined) {
    form.value.is_roll = '1';
}
if (form.value.interval_time === undefined) {
    form.value.interval_time = 3;
}
if (form.value.rolling_fashion === undefined) {
    form.value.rolling_fashion = 'translation';
}
if (form.value.is_show === undefined) {
    form.value.is_show = '1';
}
if (form.value.indicator_style === undefined) {
    form.value.indicator_style = 'dot';
}
if (form.value.indicator_new_location === undefined) {
    form.value.indicator_new_location = 'bottom';
}
if (form.value.indicator_location === undefined) {
    form.value.indicator_location = 'center';
}
if (form.value.indicator_size === undefined) {
    form.value.indicator_size = 5;
}
if (form.value.indicator_bottom === undefined) {
    form.value.indicator_bottom = 16;
}
if (!form.value.indicator_radius || typeof form.value.indicator_radius !== 'object') {
    form.value.indicator_radius = {
        radius: 4,
        radius_top_left: 4,
        radius_top_right: 4,
        radius_bottom_left: 4,
        radius_bottom_right: 4,
    };
}
if (form.value.actived_color === undefined) {
    form.value.actived_color = '#2A94FF';
}
if (form.value.color === undefined) {
    form.value.color = '#DDDDDD';
}
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
</style>
