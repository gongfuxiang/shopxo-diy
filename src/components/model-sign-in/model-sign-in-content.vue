<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">签到天数、奖励、文案等由后台下发，此处仅选择展示风格</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio value="0">样式一</el-radio>
                        <el-radio value="1">样式二</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    styles: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);

if (form.theme == null) {
    form.theme = '0';
}

/** 切换风格时套用默认配色 */
const theme_change = (val: string | number | boolean | undefined) => {
    form.theme = String(val ?? '0');
    if (!(props.styles && typeof props.styles === 'object')) {
        return;
    }
    const s = props.styles as any;
    if (form.theme === '0') {
        s.content_color_list = [
            { color: 'rgba(255, 246, 248, 1)', color_percentage: undefined },
            { color: 'rgba(245, 248, 255, 1)', color_percentage: undefined },
        ];
        s.content_direction = '90deg';
        s.content_radius = 12;
        s.button_bg_color = 'rgba(255, 77, 79, 1)';
        s.button_text_color = 'rgba(255, 255, 255, 1)';
        s.button_radius = 20;
    } else {
        s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
        s.content_direction = '90deg';
        s.content_radius = 12;
        s.button_bg_color = 'rgba(255, 77, 79, 1)';
        s.button_text_color = 'rgba(255, 255, 255, 1)';
        s.button_radius = 20;
        s.gift_bg_color = 'rgba(255, 236, 220, 1)';
    }
};
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.tips {
    color: #bbb;
    font-size: 11px;
    line-height: 1.5;
}
</style>
