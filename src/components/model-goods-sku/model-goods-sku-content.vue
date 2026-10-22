<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">平铺选择按层级在页面直接选，例如颜色、尺码，最后是数量和库存、售价和原价，不再打开规格弹窗。其余风格是规格入口。</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio v-for="item in theme_list" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { goods_sku_themes, goods_sku_theme_fields, apply_best_goods_sku_style } from '@/config/const/goods-detail-spec';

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
const theme_list = goods_sku_themes;

const themes = ['0', '1', '2', '3', '4'];
if (form.flat_mode === true) {
    form.theme = '4';
    form.flat_mode = false;
}
if (!themes.includes(String(form.theme ?? ''))) {
    form.theme = '0';
}
form.theme = String(form.theme);
if (!Array.isArray(form.field_show)) {
    form.field_show = [...goods_sku_theme_fields(form.theme)];
}

const theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.theme = themes.includes(next) ? next : '0';
    form.field_show = [...goods_sku_theme_fields(form.theme)];
    if (props.styles && typeof props.styles === 'object') {
        apply_best_goods_sku_style(props.styles as Record<string, any>, form.theme);
    }
};
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.tips {
    color: #999;
    font-size: 12px;
    line-height: 1.5;
}
</style>
