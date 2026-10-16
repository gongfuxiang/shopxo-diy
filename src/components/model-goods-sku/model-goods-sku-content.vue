<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">对应商品信息中的几种规格展示方式；规格数据由后台下发，此处仅选风格</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio v-for="item in theme_list" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">展示设置</div>
                <el-form-item label="是否显示">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in visible_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import {
    goods_sku_themes,
    goods_sku_fields,
    goods_sku_theme_fields,
    apply_best_goods_sku_style,
} from '@/config/const/goods-sku';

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

if (!['0', '1', '2', '3'].includes(String(form.theme ?? ''))) {
    form.theme = '0';
}
form.theme = String(form.theme);
if (!Array.isArray(form.field_show)) {
    form.field_show = [...goods_sku_theme_fields(form.theme)];
}

const visible_fields = computed(() => {
    const t = String(form.theme ?? '0');
    if (t === '0') {
        return goods_sku_fields.filter((i) => i.value === 'img' || i.value === 'more');
    }
    if (t === '3') {
        return goods_sku_fields;
    }
    return goods_sku_fields.filter((i) => i.value !== 'desc');
});

const theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.theme = ['0', '1', '2', '3'].includes(next) ? next : '0';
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
