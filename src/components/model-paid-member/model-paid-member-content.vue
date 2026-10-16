<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">角标内容、预计节省金额、操作文案等由后台下发，此处仅选择展示风格</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio value="0">样式一</el-radio>
                        <el-radio value="1">样式二</el-radio>
                        <el-radio value="2">样式三</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <el-form-item label="展示内容">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in paid_member_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { paid_member_fields, paid_member_field_show } from '@/config/const/paid-member';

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
if (!Array.isArray(form.field_show)) {
    form.field_show = [...paid_member_field_show];
}

const theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.theme = ['0', '1', '2'].includes(next) ? next : '0';
    if (!(props.styles && typeof props.styles === 'object')) {
        return;
    }
    const s = props.styles as any;
    if (form.theme === '0') {
        s.content_color_list = [{ color: 'rgba(255, 243, 214, 1)', color_percentage: undefined }];
        s.text_color = 'rgba(51, 51, 51, 1)';
        s.amount_color = 'rgba(255, 90, 70, 1)';
        s.action_color = 'rgba(196, 122, 58, 1)';
        s.badge_bg = 'rgba(43, 43, 43, 1)';
        s.badge_color = 'rgba(232, 211, 176, 1)';
        s.content_radius = 10;
    } else if (form.theme === '1') {
        s.content_color_list = [
            { color: 'rgba(55, 45, 35, 1)', color_percentage: undefined },
            { color: 'rgba(35, 30, 26, 1)', color_percentage: undefined },
        ];
        s.content_direction = '90deg';
        s.text_color = 'rgba(232, 211, 176, 1)';
        s.amount_color = 'rgba(255, 200, 120, 1)';
        s.action_color = 'rgba(43, 43, 43, 1)';
        s.action_bg = 'rgba(232, 211, 176, 1)';
        s.action_radius = 14;
        s.badge_bg = 'rgba(232, 211, 176, 1)';
        s.badge_color = 'rgba(43, 43, 43, 1)';
        s.content_radius = 12;
    } else {
        s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
        s.text_color = 'rgba(51, 51, 51, 1)';
        s.amount_color = 'rgba(255, 90, 70, 1)';
        s.action_color = 'rgba(255, 255, 255, 1)';
        s.action_bg = 'rgba(196, 122, 58, 1)';
        s.action_radius = 14;
        s.badge_bg = 'rgba(43, 43, 43, 1)';
        s.badge_color = 'rgba(232, 211, 176, 1)';
        s.accent_bar_color = 'rgba(196, 122, 58, 1)';
        s.content_radius = 10;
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
