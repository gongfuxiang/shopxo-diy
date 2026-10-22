<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">各优惠插件的名称汇总成一行。边框、文字、逗号只做展示</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme">
                        <el-radio v-for="item in themes" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">展示设置</div>
                <el-form-item label="右侧查看">
                    <el-switch v-model="form.view_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <template v-if="form.view_show === '1'">
                    <el-form-item label="查看文案">
                        <el-input v-model="form.view_text" maxlength="6" placeholder="查看"></el-input>
                    </el-form-item>
                    <el-form-item label="查看图标">
                        <upload v-model="form.view_img" v-model:icon-value="form.view_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                </template>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { goods_discount_info_themes, normalize_goods_discount_info_content } from '@/config/const/goods-detail-discount-info';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
const themes = goods_discount_info_themes;

normalize_goods_discount_info_content(form);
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
