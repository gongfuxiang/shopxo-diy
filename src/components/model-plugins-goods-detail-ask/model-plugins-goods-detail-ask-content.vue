<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">头部与商品评价同一套：去提问、查看全部、胶囊提问。切换时带上该风格的默认样式</div>
                <el-form-item label="头部风格">
                    <el-radio-group v-model="form.header_theme" @change="header_theme_change">
                        <el-radio v-for="item in header_themes" :key="'h-' + item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="右侧名称">
                    <el-input v-model="form.right_text" maxlength="8" :placeholder="form.header_theme === '1' ? '查看全部' : '去提问'"></el-input>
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
                <el-form-item label="列表风格">
                    <el-radio-group v-model="form.list_theme" @change="list_theme_change">
                        <el-radio v-for="item in list_themes" :key="'l-' + item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <el-form-item label="展示内容">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in goods_qa_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="标题文案">
                    <el-input v-model="form.title_text" maxlength="12" placeholder="商品问答" clearable></el-input>
                </el-form-item>
                <el-form-item label="对齐方式">
                    <el-radio-group v-model="form.header_align">
                        <el-radio value="left">居左</el-radio>
                        <el-radio value="center">居中</el-radio>
                        <el-radio value="right">居右</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="底部提问">
                    <el-switch v-model="form.ask_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <template v-if="form.ask_show === '1'">
                    <el-form-item label="提问文字">
                        <el-input v-model="form.ask_text" maxlength="12" placeholder="我要提问"></el-input>
                    </el-form-item>
                    <el-form-item label="箭头图标">
                        <upload v-model="form.ask_img" v-model:icon-value="form.ask_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                </template>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import {
    goods_qa_fields,
    goods_qa_field_show,
    goods_qa_header_themes,
    goods_qa_list_themes,
    normalize_goods_qa_content,
    list_theme_to_legacy_qa,
    apply_best_qa_header_style,
    apply_best_qa_list_style,
} from '@/config/const/plugins-goods-detail-ask';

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
const header_themes = goods_qa_header_themes;
const list_themes = goods_qa_list_themes;

normalize_goods_qa_content(form);

if (!Array.isArray(form.field_show)) {
    form.field_show = [...goods_qa_field_show];
    form.title_field_ready = '1';
}
if (!['0', '1', '2'].includes(String(form.header_theme ?? ''))) {
    form.header_theme = '0';
}
if (!['0', '1', '2'].includes(String(form.list_theme ?? ''))) {
    form.list_theme = '0';
}
form.header_theme = String(form.header_theme);
form.list_theme = String(form.list_theme);
form.theme = list_theme_to_legacy_qa(form.list_theme);
form.qa_theme_split_ready = '1';
form.qa_header_v3_ready = '1';
form.qa_header_v4_ready = '1';

if (form.title_bar_show == null || form.title_bar_show === '') {
    form.title_bar_show = '1';
}
if (!['line', 'img-icon'].includes(String(form.title_bar_type ?? ''))) {
    form.title_bar_type = 'line';
}
if (!Array.isArray(form.title_bar_img)) {
    form.title_bar_img = [];
}
if (form.title_bar_icon == null) {
    form.title_bar_icon = '';
}
// 默认图标仅在切换「图片/图标」时写入，避免打开面板把已清空图标又填回

const title_bar_type_change = (val: string | number | boolean | undefined) => {
    form.title_bar_type = String(val) === 'img-icon' ? 'img-icon' : 'line';
    if (form.title_bar_type !== 'img-icon') {
        return;
    }
    const has_img = Array.isArray(form.title_bar_img) && form.title_bar_img.length > 0;
    if (!has_img && !form.title_bar_icon) {
        form.title_bar_icon = 'menu-recommend';
    }
};

const style_target = () => (props.styles && typeof props.styles === 'object' ? (props.styles as Record<string, any>) : null);

const header_theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.header_theme = ['0', '1', '2'].includes(next) ? next : '0';
    form.right_text = form.header_theme === '1' ? '查看全部' : '去提问';
    form.qa_header_v5_ready = '1';
    const s = style_target();
    if (s) {
        apply_best_qa_header_style(s, form.header_theme);
    }
};

const list_theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.list_theme = ['0', '1', '2'].includes(next) ? next : '0';
    form.theme = list_theme_to_legacy_qa(form.list_theme);
    form.qa_theme_split_ready = '1';
    const s = style_target();
    if (s) {
        apply_best_qa_list_style(s, form.list_theme);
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
