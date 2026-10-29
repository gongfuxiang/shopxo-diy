<template>
    <div class="content">
        <el-form :model="form" label-width="90" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">展示内容</div>
                <div class="tips mb-12">数据来自预售插件详情接口；仅进行中活动在手机端显示。标题文案跟随插件配置。</div>
                <el-form-item label="显示标题">
                    <el-switch v-model="form.title_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item label="显示倒计时">
                    <el-switch v-model="form.countdown_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item label="显示定金">
                    <el-switch v-model="form.deposit_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item label="显示提示">
                    <el-switch v-model="form.tips_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item label="时间分隔符">
                    <el-input v-model="form.timer_sep" maxlength="4" placeholder="默认 :" clearable></el-input>
                </el-form-item>
                <div class="tips">可自定义或清空；清空后数字之间无分隔符。</div>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { normalize_goods_detail_presale_content } from '@/config/const/plugins-goods-detail-presale';

const props = defineProps({
    value: { type: Object, default: () => ({}) },
});
const form = reactive(props.value);
normalize_goods_detail_presale_content(form);
</script>
<style lang="scss" scoped>
.content { width: 100%; }
.tips { color: #bbb; font-size: 11px; line-height: 1.5; }
</style>
