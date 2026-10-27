<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">参数文案由后台下发，此处仅选择展示风格。样式二按列表直接展示，左侧参数名称、右侧参数值</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio value="0">样式一</el-radio>
                        <el-radio value="1">样式二</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">展示设置</div>
                <el-form-item label="显示标题">
                    <el-switch v-model="form.title_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="form.title_show === '1'" label="标题文案">
                    <el-input v-model="form.title_text" maxlength="20" placeholder="商品参数" clearable></el-input>
                </el-form-item>
                <el-form-item label="左侧装饰">
                    <el-switch v-model="form.title_bar_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <template v-if="form.title_bar_show === '1'">
                    <el-form-item label="装饰类型">
                        <el-radio-group v-model="form.title_bar_type" @change="title_bar_type_change">
                            <el-radio value="line">长条</el-radio>
                            <el-radio value="img-icon">图片/图标</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item v-if="form.title_bar_type === 'img-icon'" label="图片/图标">
                        <upload v-model="form.title_bar_img" v-model:icon-value="form.title_bar_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                </template>
                <el-form-item label="对齐方式">
                    <el-radio-group v-model="form.header_align">
                        <el-radio v-for="item in aligns" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
                <template v-if="form.theme === '1'">
                    <el-form-item label="展示数量">
                        <el-switch v-model="form.limit_show" active-value="1" inactive-value="0"></el-switch>
                    </el-form-item>
                    <template v-if="form.limit_show === '1'">
                        <el-form-item label="数量">
                            <slider v-model="form.limit_count" :min="1" :max="20"></slider>
                        </el-form-item>
                        <el-form-item label="查看全部">
                            <el-input v-model="form.more_text" maxlength="12" placeholder="查看全部"></el-input>
                        </el-form-item>
                        <el-form-item label="箭头图标">
                            <upload v-model="form.more_img" v-model:icon-value="form.more_icon" is-icon :limit="1" size="50"></upload>
                        </el-form-item>
                    </template>
                </template>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { corner_radius } from '@/utils/common';
import { goods_service_aligns, normalize_goods_service_content } from '@/config/const/goods-detail-params';
import { goods_intro_default_icon } from '@/config/const/goods-detail-detail';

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
const aligns = goods_service_aligns;

normalize_goods_service_content(form);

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

const theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0') === '1' ? '1' : '0';
    form.theme = next;
    if (!(props.styles && typeof props.styles === 'object')) {
        return;
    }
    const s = props.styles as any;
    s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
    s.content_radius = corner_radius(16);
    if (next === '0') {
        s.row_gap = 14;
        s.label_color = 'rgba(153, 153, 153, 1)';
        s.label_width = 36;
    } else {
        s.row_gap = 12;
        s.label_color = 'rgba(153, 153, 153, 1)';
        s.label_width = 72;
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
