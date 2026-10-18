<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">展示设置</div>
                <div class="tips mb-12">主图由商品相册下发；可控制是否显示轮播指示器</div>
                <el-form-item label="是否显示">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in goods_hero_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { goods_hero_fields, goods_hero_field_show } from '@/config/const/goods-hero';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
if (!Array.isArray(form.field_show)) {
    form.field_show = [...goods_hero_field_show];
}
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
