<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">单行为一行排开；九宫格为图标在上、名称在下；左图右文为图标在左、名称在右。箭头只在单行显示</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio v-for="item in themes" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.theme === '1' || form.theme === '2'" label="显示设置">
                    <el-radio-group v-model="form.column">
                        <el-radio :value="2">两列展示</el-radio>
                        <el-radio :value="3">三列展示</el-radio>
                        <el-radio :value="4">四列展示</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="card-container-br">
                <div class="mb-12">自动读取</div>
                <div class="tips mb-12">读取后台已启用的商品服务，图标和名称来自服务配置</div>
                <el-form-item label="关键字">
                    <el-input v-model="keywords" placeholder="请输入服务名称关键字" clearable @blur="keyword_blur"></el-input>
                </el-form-item>
                <el-form-item label="读取数量">
                    <el-input-number v-model="form.number" :min="1" :max="50" type="number" placeholder="请输入读取数量" value-on-clear="min" class="w number-show" controls-position="right"></el-input-number>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <el-form-item label="展示内容">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in show_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="点击弹窗">
                    <el-switch v-model="form.popup_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { goods_tips_fields, goods_tips_field_show, goods_tips_themes, normalize_goods_tips_content } from '@/config/const/plugins-goods-detail-goodsservice';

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
const themes = goods_tips_themes;
const show_fields = computed(() => (String(form.theme ?? '0') === '0' ? goods_tips_fields : goods_tips_fields.filter((item) => item.value !== 'arrow')));

normalize_goods_tips_content(form);
if (!Array.isArray(form.field_show)) {
    form.field_show = [...goods_tips_field_show];
}
if (form.keywords == null) {
    form.keywords = '';
}
if (form.number == null || Number(form.number) < 1) {
    form.number = 10;
}
const keywords = ref(form.keywords);
const keyword_blur = () => {
    form.keywords = keywords.value;
};

const theme_change = (val: string | number | boolean | undefined) => {
    const raw = String(val ?? '0');
    const next = raw === '3' ? '2' : ['0', '1', '2'].includes(raw) ? raw : '0';
    form.theme = next;
    if (!(props.styles && typeof props.styles === 'object')) {
        return;
    }
    const s = props.styles as Record<string, any>;
    if (next === '1') {
        s.icon_size = 22;
        s.text_size = 12;
        s.item_gap = 12;
    } else if (next === '2') {
        s.icon_size = 16;
        s.text_size = 13;
        s.item_gap = 12;
    } else {
        s.icon_size = 14;
        s.text_size = 12;
        s.item_gap = 14;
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
