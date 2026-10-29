<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <div class="tips mb-12">详情展示对齐经典商品详情页：站点开启「详情内容顶部展示相册」时顶部显示商品相册；开启「使用独立手机端详情」展示手机详情，否则展示电脑端详情。此处仅配置标题与装饰</div>
                <el-form-item label="显示标题">
                    <el-switch v-model="form.title_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="form.title_show === '1'" label="标题文案">
                    <el-input v-model="form.title_text" maxlength="20" placeholder="商品详情" clearable></el-input>
                </el-form-item>
                <el-form-item label="左侧装饰">
                    <el-switch v-model="form.title_bar_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <template v-if="form.title_bar_show === '1'">
                    <el-form-item label="装饰类型">
                        <el-radio-group v-model="form.title_bar_type" @change="title_bar_type_change">
                            <el-radio value="line">装饰竖条</el-radio>
                            <el-radio value="img-icon">图片/图标</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item v-if="form.title_bar_type === 'img-icon'" label="图片/图标">
                        <upload
                            v-model="form.title_bar_img"
                            v-model:icon-value="form.title_bar_icon"
                            is-icon
                            :limit="1"
                            size="50"
                        ></upload>
                    </el-form-item>
                </template>
                <el-form-item label="对齐方式">
                    <el-radio-group v-model="form.header_align">
                        <el-radio v-for="item in aligns" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import {
    goods_intro_aligns,
    goods_intro_default_icon,
    normalize_goods_intro_content,
} from '@/config/const/goods-detail-detail';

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
const aligns = goods_intro_aligns;

normalize_goods_intro_content(form);

/** 切到图片/图标时，写入默认选中图标（数据与展示一致） */
const title_bar_type_change = (val: string | number | boolean | undefined) => {
    form.title_bar_type = String(val) === 'img-icon' ? 'img-icon' : 'line';
    if (form.title_bar_type !== 'img-icon') {
        return;
    }
    const has_img = Array.isArray(form.title_bar_img) && form.title_bar_img.length > 0;
    if (!has_img && !form.title_bar_icon) {
        form.title_bar_icon = goods_intro_default_icon;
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
