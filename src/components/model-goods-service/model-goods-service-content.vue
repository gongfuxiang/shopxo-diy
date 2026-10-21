<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">参数文案由后台下发，此处仅选择展示风格</div>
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
                        <el-checkbox v-for="item in goods_service_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { goods_service_fields, goods_service_field_show } from '@/config/const/goods-service';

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
    form.field_show = [...goods_service_field_show];
} else {
    const allow = new Set(goods_service_field_show.map(String));
    const filtered = form.field_show.map(String).filter((k) => allow.has(k));
    form.field_show = filtered.length > 0 ? filtered : [...goods_service_field_show];
}

const theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.theme = ['0', '1', '2'].includes(next) ? next : '0';
    if (!(props.styles && typeof props.styles === 'object')) {
        return;
    }
    const s = props.styles as any;
    s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
    s.content_radius = 16;
    if (form.theme === '0') {
        s.row_gap = 14;
        s.label_color = 'rgba(153, 153, 153, 1)';
        s.label_width = 36;
    } else if (form.theme === '1') {
        s.row_gap = 0;
        s.divider_color = 'rgba(240, 240, 240, 1)';
        s.label_color = 'rgba(153, 153, 153, 1)';
        s.label_width = 36;
    } else {
        s.row_gap = 12;
        s.label_bg = 'rgba(245, 245, 245, 1)';
        s.label_color = 'rgba(102, 102, 102, 1)';
        s.label_radius = 4;
        s.label_width = 36;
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
