<template>
    <div class="styles">
        <el-form :model="form" label-width="70">
            <card-container>
                <div class="mb-12">内容区域</div>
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
            <template v-if="title_show == '1'">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">标题设置</div>
                    <el-form-item label="色值">
                        <color-picker v-model="form.title_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.title_size" :min="12" :max="20"></slider>
                    </el-form-item>
                </card-container>
            </template>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">服务项设置</div>
                <el-form-item label="文字颜色">
                    <color-picker v-model="form.item_color"></color-picker>
                </el-form-item>
                <el-form-item label="文字字号">
                    <slider v-model="form.item_size" :min="10" :max="16"></slider>
                </el-form-item>
                <el-form-item label="图标颜色">
                    <color-picker v-model="form.icon_color"></color-picker>
                </el-form-item>
                <el-form-item label="图标大小">
                    <slider v-model="form.icon_size" :min="16" :max="48"></slider>
                </el-form-item>
                <el-form-item label="图标圆角">
                    <slider v-model="form.icon_radius" :min="0" :max="24"></slider>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.item_padding"></padding>
                </el-form-item>
                <template v-if="theme === '1' && arrow_show === '1'">
                    <el-form-item label="箭头颜色">
                        <color-picker v-model="form.arrow_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="箭头大小">
                        <slider v-model="form.arrow_size" :min="10" :max="20"></slider>
                    </el-form-item>
                </template>
                <template v-if="theme === '1'">
                    <el-form-item label="分割线色">
                        <color-picker v-model="form.divider_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="分割线高度">
                        <slider v-model="form.divider_height" :min="0" :max="20"></slider>
                    </el-form-item>
                    <el-form-item label="分割线边距">
                        <margin :value="form.divider_margin"></margin>
                    </el-form-item>
                </template>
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
});

const form = ref(props.value);
const title_show = computed(() => String(props.titleShow ?? '1'));
const theme = computed(() => String(props.theme ?? '0'));
const arrow_show = computed(() => String(props.arrowShow ?? '1'));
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
    const g = typeof form.value.item_gap === 'number' ? form.value.item_gap : 16;
    const half = Math.max(Math.round(g / 2), 0);
    form.value.item_padding = {
        padding: g,
        padding_top: g,
        padding_bottom: g,
        padding_left: half,
        padding_right: half,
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
if (form.value.icon_radius === undefined) {
    form.value.icon_radius = 0;
}
if (form.value.icon_color === undefined) {
    form.value.icon_color = 'rgba(51, 51, 51, 1)';
}
ensure_item_padding();
if (form.value.arrow_color === undefined) {
    form.value.arrow_color = 'rgba(153, 153, 153, 1)';
}
if (form.value.arrow_size === undefined) {
    form.value.arrow_size = 12;
}
if (form.value.divider_color === undefined) {
    form.value.divider_color = 'rgba(240, 240, 240, 1)';
}
if (form.value.divider_height === undefined) {
    form.value.divider_height = 1;
}
if (form.value.divider_margin === undefined) {
    form.value.divider_margin = { ...old_margin };
} else {
    form.value.divider_margin = ensure_margin(form.value.divider_margin);
}
if (!Array.isArray(form.value.content_color_list) || form.value.content_color_list.length === 0) {
    form.value.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
}
if (!Array.isArray(form.value.content_background_img)) {
    form.value.content_background_img = [];
}
if (form.value.content_background_img_style === undefined) {
    form.value.content_background_img_style = '0';
}
if (form.value.content_radius === undefined) {
    form.value.content_radius = 10;
}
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
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
</style>
