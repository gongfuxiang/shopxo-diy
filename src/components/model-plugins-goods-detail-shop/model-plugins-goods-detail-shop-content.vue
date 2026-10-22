<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <div class="tips mb-12">店铺 Logo、认证图标、名称和简介由当前商品所属店铺下发</div>
                <el-form-item label="展示内容">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item v-if="show_desc" label="简介行数">
                    <el-radio-group v-model="form.desc_row">
                        <el-radio value="1">一行</el-radio>
                        <el-radio value="2">两行</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { goods_shop_fields, goods_shop_field_show, normalize_goods_shop_content } from '@/config/const/plugins-goods-detail-shop';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
const fields = goods_shop_fields;

normalize_goods_shop_content(form);
if (!Array.isArray(form.field_show)) {
    form.field_show = [...goods_shop_field_show];
}

const show_desc = computed(() => Array.isArray(form.field_show) && form.field_show.includes('desc'));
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
