<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">主图设置</div>
                <el-form-item label="主图高度">
                    <slider v-model="form.hero_height" :min="160" :max="600"></slider>
                </el-form-item>
                <el-form-item label="圆角">
                    <slider v-model="form.content_radius" :min="0" :max="24"></slider>
                </el-form-item>
                <el-form-item label="占位底色">
                    <background-common
                        v-model:color_list="form.content_color_list"
                        v-model:direction="form.content_direction"
                        @mult_color_picker_event="content_bg_event"
                    />
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">指示器</div>
                <el-form-item label="选中色">
                    <color-picker v-model="form.accent_color" default-color="rgba(255, 77, 79, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="未选中">
                    <color-picker v-model="form.indicator_color" default-color="rgba(255, 255, 255, 0.75)"></color-picker>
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

const form = reactive(props.value);

if (!form.common_style || typeof form.common_style !== 'object') {
    form.common_style = {};
}
if (form.hero_height == null || !(Number(form.hero_height) > 0)) {
    form.hero_height = 375;
}
if (form.content_radius == null) {
    form.content_radius = 0;
}
if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: 'rgba(244, 252, 255, 1)', color_percentage: undefined }];
}
// length===0 表示用户清空，不再回填占位底色
if (form.content_direction == null) {
    form.content_direction = '90deg';
}
if (form.accent_color == null) {
    form.accent_color = 'rgba(255, 77, 79, 1)';
}
if (form.indicator_color == null) {
    form.indicator_color = 'rgba(255, 255, 255, 0.75)';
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
}
</style>
