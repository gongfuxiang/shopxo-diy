<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <div class="tips mb-12">组合套餐由当前商品关联下发；套餐商品始终展示</div>
                <el-form-item label="显示标题">
                    <el-switch v-model="form.title_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="form.title_show === '1'" label="标题文案">
                    <el-input v-model="form.title_text" maxlength="20" placeholder="组合搭配" clearable></el-input>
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
                        <upload v-model="form.title_bar_img" v-model:icon-value="form.title_bar_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                </template>
                <el-form-item label="对齐方式">
                    <el-radio-group v-model="form.header_align">
                        <el-radio value="left">居左</el-radio>
                        <el-radio value="center">居中</el-radio>
                        <el-radio value="right">居右</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="按钮文案">
                    <el-input v-model="form.button_text" maxlength="8" placeholder="留空按类型：查看组合/搭配" clearable></el-input>
                </el-form-item>
                <el-form-item label="展示内容">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="自动滚动">
                    <el-switch v-model="form.is_roll" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="form.is_roll == '1'" label="间隔时间">
                    <slider v-model="form.interval_time" :min="1" :max="20"></slider>
                </el-form-item>
                <el-form-item label="滚动速度">
                    <slider v-model="form.scroll_duration" :min="100" :max="2000" :step="50"></slider>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import {
    goods_binding_fields,
    goods_binding_field_show,
    goods_binding_default_icon,
    normalize_goods_binding_content,
} from '@/config/const/plugins-goods-detail-binding';

const props = defineProps({
    value: { type: Object, default: () => ({}) },
});

const form = reactive(props.value);
const fields = goods_binding_fields;

normalize_goods_binding_content(form);
if (!Array.isArray(form.field_show) || !form.field_show.length) {
    form.field_show = [...goods_binding_field_show];
}

const title_bar_type_change = (val: string | number | boolean | undefined) => {
    form.title_bar_type = String(val) === 'img-icon' ? 'img-icon' : 'line';
    if (form.title_bar_type !== 'img-icon') return;
    const has_img = Array.isArray(form.title_bar_img) && form.title_bar_img.length > 0;
    if (!has_img && !form.title_bar_icon) {
        form.title_bar_icon = goods_binding_default_icon;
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
