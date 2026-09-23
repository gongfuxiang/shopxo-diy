<template>
    <div class="styles">
        <el-form :model="form" label-width="70">
            <card-container>
                <div class="mb-12">内容区域</div>
                <el-form-item label="内容背景">
                    <background-common
                        v-model:color_list="form.content_color_list"
                        v-model:direction="form.content_direction"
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
                <div class="mb-12">状态项</div>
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
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">角标</div>
                <div class="tips mb-12 size-12">有数据才显示，无数据不显示；此处仅配置样式</div>
                <el-form-item label="文字颜色">
                    <color-picker v-model="form.badge_color" default-color="#fff"></color-picker>
                </el-form-item>
                <el-form-item label="字号">
                    <slider v-model="form.badge_size" :min="8" :max="16"></slider>
                </el-form-item>
                <el-form-item label="区域颜色">
                    <color-picker v-model="form.badge_bg_color" default-color="#ff3f3f"></color-picker>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">分割线</div>
                <div class="tips mb-12 size-12">全部入口左侧竖线；宽度为 0 时不显示</div>
                <el-form-item label="竖线颜色">
                    <color-picker v-model="form.divider_color" default-color="rgba(238, 238, 238, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="竖线宽度">
                    <slider v-model="form.divider_width" :min="0" :max="8"></slider>
                </el-form-item>
                <el-form-item label="竖线高度">
                    <slider v-model="form.divider_height" :min="0" :max="80"></slider>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = ref(props.value);
const valid_directions = ['90deg', '180deg', '45deg', '315deg'];
if (!valid_directions.includes(form.value.content_direction)) {
    form.value.content_direction = '90deg';
}
if (!form.value.content_padding || typeof form.value.content_padding !== 'object') {
    form.value.content_padding = {
        padding: 0,
        padding_top: 0,
        padding_bottom: 0,
        padding_left: 0,
        padding_right: 0,
    };
}
if (form.value.badge_color == null) {
    form.value.badge_color = '#fff';
}
if (form.value.badge_size == null) {
    form.value.badge_size = 10;
}
if (form.value.badge_bg_color == null) {
    form.value.badge_bg_color = '#ff3f3f';
}
if (form.value.divider_color == null) {
    form.value.divider_color = 'rgba(238, 238, 238, 1)';
}
if (form.value.divider_width == null) {
    form.value.divider_width = 1;
}
if (form.value.divider_height == null) {
    form.value.divider_height = 48;
}

const content_bg_event = (arry: color_list[], type: number) => {
    form.value.content_color_list = arry;
    form.value.content_direction = type.toString();
};
const common_styles_update = (val: Object) => {
    form.value.common_style = val;
};
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
.tips {
    color: #999;
}
</style>
