<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">零售到手价 / 批发起批，数据由后台下发，此处仅选风格</div>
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
                        <el-checkbox v-for="item in field_list" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import {
    goods_price_themes,
    goods_price_retail_fields,
    goods_price_wholesale_fields,
    goods_price_theme_fields,
    apply_best_goods_price_style,
} from '@/config/const/goods-price';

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
const theme_list = goods_price_themes;

if (!['0', '1'].includes(String(form.theme ?? ''))) {
    form.theme = '0';
}
form.theme = String(form.theme);
if (!Array.isArray(form.field_show)) {
    form.field_show = [...goods_price_theme_fields(form.theme)];
}

const field_list = computed(() =>
    String(form.theme) === '1' ? goods_price_wholesale_fields : goods_price_retail_fields
);

const theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0') === '1' ? '1' : '0';
    form.theme = next;
    form.field_show = [...goods_price_theme_fields(next)];
    if (props.styles && typeof props.styles === 'object') {
        apply_best_goods_price_style(props.styles as Record<string, any>, next);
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
