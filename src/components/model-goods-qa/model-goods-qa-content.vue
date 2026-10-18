<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">头部风格有视觉差异（强调色 / 弱化 / 胶囊描边 / 色条）；底栏提问才显示「我要提问」</div>
                <el-form-item label="头部风格">
                    <el-radio-group v-model="form.header_theme" @change="header_theme_change">
                        <el-radio v-for="item in header_themes" :key="'h-' + item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="左侧装饰">
                    <el-switch v-model="form.title_bar_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <template v-if="form.title_bar_show === '1'">
                    <el-form-item label="装饰类型">
                        <el-radio-group v-model="form.title_bar_type" @change="title_bar_type_change">
                            <el-radio value="line">竖线</el-radio>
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
                        <el-checkbox v-for="item in visible_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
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
} from '@/config/const/goods-qa';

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
if (!['0', '1'].includes(String(form.header_theme ?? ''))) {
    form.header_theme = '0';
}
if (!['0', '1', '2', '3'].includes(String(form.list_theme ?? ''))) {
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
        form.title_bar_icon = 'setup';
    }
};

/** 底栏提问才展示「我要提问」字段（对齐评价时间列表） */
const visible_fields = computed(() => {
    if (form.list_theme === '3') {
        return goods_qa_fields;
    }
    return goods_qa_fields.filter((i) => i.value !== 'action');
});

const style_target = () => (props.styles && typeof props.styles === 'object' ? (props.styles as Record<string, any>) : null);

const header_theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.header_theme = ['0', '1'].includes(next) ? next : '0';
    form.qa_theme_split_ready = '1';
    form.qa_header_v3_ready = '1';
    form.qa_header_v4_ready = '1';
    // 色条标题：强制开竖线；胶囊入口保留侧边装饰（默认开）
    if (form.header_theme === '1') {
        form.title_bar_show = '1';
        form.title_bar_type = 'line';
    } else if (form.title_bar_show == null || form.title_bar_show === '') {
        form.title_bar_show = '1';
    }
    const s = style_target();
    if (s) {
        apply_best_qa_header_style(s, form.header_theme);
    }
};

const list_theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.list_theme = ['0', '1', '2', '3'].includes(next) ? next : '0';
    form.theme = list_theme_to_legacy_qa(form.list_theme);
    form.qa_theme_split_ready = '1';
    if (!Array.isArray(form.field_show)) {
        form.field_show = [...goods_qa_field_show];
    }
    if (form.list_theme === '3' && !form.field_show.includes('action')) {
        form.field_show.push('action');
    }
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
