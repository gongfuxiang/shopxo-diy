<template>
    <div class="styles">
        <el-form :model="form" :label-width="is_line ? 80 : 70">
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
                <el-form-item v-if="is_service && title_show == '1'" label="标题">
                    <color-text-size-group
                        v-model:color="form.title_color"
                        v-model:size="form.title_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">{{ is_line ? '入口设置' : '服务项设置' }}</div>
                <el-form-item label="文字">
                    <color-text-size-group
                        v-model:color="form.item_color"
                        v-model:typeface="form.item_weight"
                        v-model:size="form.item_size"
                        :default-color="item_default_color"
                        :type-list="is_line ? ['color', 'typeface', 'size'] : ['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="图标">
                    <color-text-size-group
                        v-model:color="form.icon_color"
                        v-model:size="form.icon_size"
                        :default-color="item_default_color"
                        slider-name="大小"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="is_line" label="图文间距">
                    <slider v-model="form.icon_text_gap" :min="0" :max="24"></slider>
                </el-form-item>
                <el-form-item :label="is_line ? '项内边距' : '内边距'">
                    <padding :value="form.item_padding"></padding>
                </el-form-item>
                <template v-if="is_line">
                    <el-form-item label="竖线">
                        <color-text-size-group
                            v-model:color="form.divider_color"
                            v-model:size="form.divider_width"
                            default-color="rgba(232, 220, 196, 0.35)"
                            slider-name="宽度"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="边距" :label-width="36" class="mb-0 w form-item-child-label">
                                <margin :value="form.divider_margin"></margin>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                </template>
                <template v-if="is_service && theme === '1' && arrow_show === '1'">
                    <el-form-item label="右侧图标">
                        <color-text-size-group
                            v-model:color="form.arrow_color"
                            v-model:size="form.arrow_size"
                            default-color="rgba(153, 153, 153, 1)"
                            slider-name="大小"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                </template>
                <template v-if="is_service && theme === '1'">
                    <el-form-item label="横线">
                        <color-text-size-group
                            v-model:color="form.divider_color"
                            v-model:size="form.divider_height"
                            slider-name="高度"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="边距" :label-width="36" class="mb-0 w form-item-child-label">
                                <margin :value="form.divider_margin"></margin>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                </template>
            </card-container>
            <template v-if="is_service && theme === '0' && display_style === 'slide'">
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
import { old_margin, old_padding } from '@/utils/common';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    variant: {
        type: String,
        default: 'line',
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
});

const form = reactive(props.value);
const is_line = computed(() => props.variant === 'line');
const is_service = computed(() => props.variant === 'service');
const title_show = computed(() => String(props.titleShow ?? '1'));
const theme = computed(() => String(props.theme ?? '0'));
const arrow_show = computed(() => String(props.arrowShow ?? '1'));
const display_style = computed(() => String(props.displayStyle ?? 'fixed'));
const row = computed(() => Number(props.row) || 1);
const item_default_color = computed(() =>
    is_line.value ? 'rgba(232, 220, 196, 1)' : 'rgba(51, 51, 51, 1)'
);

const valid_directions = ['90deg', '180deg', '45deg', '315deg'];
if (!valid_directions.includes(form.content_direction)) {
    form.content_direction = '90deg';
}

const ensure_margin = (val: any) => {
    if (val && typeof val === 'object' && 'margin_top' in val) {
        return val;
    }
    const n = typeof val === 'number' ? val : 0;
    return { ...old_margin, margin: n, margin_top: n, margin_bottom: n, margin_left: n, margin_right: n };
};

if (!form.content_padding || typeof form.content_padding !== 'object') {
    const n = typeof form.content_padding === 'number' ? form.content_padding : is_line.value ? 12 : 14;
    form.content_padding = {
        padding: n,
        padding_top: n,
        padding_bottom: n,
        padding_left: n,
        padding_right: n,
    };
}
if (form.item_color == null) {
    form.item_color = item_default_color.value;
}
if (form.item_size == null) {
    form.item_size = is_line.value ? 13 : 12;
}
if (form.item_weight == null) {
    form.item_weight = '400';
}
if (form.icon_color == null) {
    form.icon_color = item_default_color.value;
}
if (form.icon_size == null) {
    form.icon_size = is_line.value ? 18 : 28;
}
if (form.icon_text_gap == null) {
    form.icon_text_gap = form.item_gap ?? 8;
}
if (!form.item_padding || typeof form.item_padding !== 'object') {
    if (is_line.value) {
        form.item_padding = { ...old_padding, padding_left: 8, padding_right: 8 };
    } else {
        form.item_padding = {
            padding: 0,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 0,
            padding_right: 0,
        };
    }
}
if (form.divider_color == null) {
    form.divider_color = is_line.value ? 'rgba(232, 220, 196, 0.35)' : 'rgba(240, 240, 240, 1)';
}
if (form.divider_width == null) {
    form.divider_width = 1;
}
if (form.divider_height == null) {
    form.divider_height = 1;
}
if (!form.divider_margin || typeof form.divider_margin !== 'object') {
    form.divider_margin = is_line.value
        ? { ...old_margin, margin_top: 10, margin_bottom: 10 }
        : { ...old_margin };
} else if (is_service.value) {
    form.divider_margin = ensure_margin(form.divider_margin);
}
if (!Array.isArray(form.content_background_img)) {
    form.content_background_img = [];
}
if (form.content_background_img_style == null) {
    form.content_background_img_style = is_line.value ? '2' : '0';
}
if (form.content_radius == null) {
    form.content_radius = is_line.value ? 12 : 10;
}
if (!Array.isArray(form.content_color_list) || form.content_color_list.length === 0) {
    form.content_color_list = [
        {
            color: is_line.value ? 'rgba(44, 51, 68, 1)' : 'rgba(255, 255, 255, 1)',
            color_percentage: undefined,
        },
    ];
}
if (is_service.value) {
    if (form.title_color === undefined) {
        form.title_color = 'rgba(51, 51, 51, 1)';
    }
    if (form.title_size === undefined) {
        form.title_size = 15;
    }
    if (form.arrow_color === undefined) {
        form.arrow_color = 'rgba(153, 153, 153, 1)';
    }
    if (form.arrow_size === undefined) {
        form.arrow_size = 12;
    }
    if (form.is_roll === undefined) {
        form.is_roll = '1';
    }
    if (form.interval_time === undefined) {
        form.interval_time = 3;
    }
    if (form.rolling_fashion === undefined) {
        form.rolling_fashion = 'translation';
    }
    if (form.is_show === undefined) {
        form.is_show = '1';
    }
    if (form.indicator_style === undefined) {
        form.indicator_style = 'dot';
    }
    if (form.indicator_new_location === undefined) {
        form.indicator_new_location = 'bottom';
    }
    if (form.indicator_location === undefined) {
        form.indicator_location = 'center';
    }
    if (form.indicator_size === undefined) {
        form.indicator_size = 5;
    }
    if (form.indicator_bottom === undefined) {
        form.indicator_bottom = 16;
    }
    if (!form.indicator_radius || typeof form.indicator_radius !== 'object') {
        form.indicator_radius = {
            radius: 4,
            radius_top_left: 4,
            radius_top_right: 4,
            radius_bottom_left: 4,
            radius_bottom_right: 4,
        };
    }
    if (form.actived_color === undefined) {
        form.actived_color = '#2A94FF';
    }
    if (form.color === undefined) {
        form.color = '#DDDDDD';
    }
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
