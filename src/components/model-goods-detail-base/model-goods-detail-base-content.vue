<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">售价、标题、标签等由后台下发，此处仅选择展示风格。样式二在售价旁展示分享和收藏</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio v-for="item in theme_list" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">展示设置</div>
                <el-form-item label="是否显示">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in field_list" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item v-if="Array.isArray(form.field_show) && form.field_show.includes('tags')" label="标签位置">
                    <el-radio-group v-model="form.tag_position">
                        <el-radio value="before">标题前面</el-radio>
                        <el-radio value="row">独立行</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="分割线">
                    <el-switch v-model="form.divider_show"></el-switch>
                </el-form-item>
            </card-container>
            <template v-if="is_wholesale">
                <div class="divider-line"></div>
                <card-container class="mb-8">
                    <div class="mb-12">分享与收藏</div>
                    <el-form-item label="分享文字">
                        <el-input v-model="form.share_text" maxlength="6" placeholder="分享"></el-input>
                    </el-form-item>
                    <el-form-item label="分享图标">
                        <upload v-model="form.share_img" v-model:icon-value="form.share_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                    <el-form-item label="收藏文字">
                        <el-input v-model="form.collect_text" maxlength="6" placeholder="收藏"></el-input>
                    </el-form-item>
                    <el-form-item label="收藏图标">
                        <upload v-model="form.collect_img" v-model:icon-value="form.collect_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                </card-container>
            </template>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { goods_price_themes, goods_price_retail_fields, goods_price_wholesale_fields, goods_price_theme_fields, normalize_goods_price_fields, apply_best_goods_price_style } from '@/config/const/goods-detail-base';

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
const theme_list = goods_price_themes;

if (!['0', '1'].includes(String(form.theme ?? ''))) {
    form.theme = '0';
}
form.theme = String(form.theme);
form.field_show = normalize_goods_price_fields(form.theme, form.field_show, form);
if (form.tag_position !== 'before' && form.tag_position !== 'row') {
    form.tag_position = 'before';
}
if (form.divider_show == null) {
    form.divider_show = true;
}
if (form.share_text == null) {
    form.share_text = '分享';
}
if (form.share_icon === 'share' && form.share_icon_ready !== '1') {
    form.share_icon = 'share-circle';
}
if (!form.share_icon) {
    form.share_icon = 'share-circle';
}
if (form.share_icon_ready !== '1') {
    form.share_icon_ready = '1';
}
if (!Array.isArray(form.share_img)) {
    form.share_img = [];
}
if (form.collect_text == null) {
    form.collect_text = '收藏';
}
if (!form.collect_icon) {
    form.collect_icon = 'collect';
}
if (!Array.isArray(form.collect_img)) {
    form.collect_img = [];
}

const is_wholesale = computed(() => String(form.theme) === '1');
const field_list = computed(() => (is_wholesale.value ? goods_price_wholesale_fields : goods_price_retail_fields));

const theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0') === '1' ? '1' : '0';
    form.theme = next;
    form.field_show = [...goods_price_theme_fields(next)];
    if (next === '1') {
        form.wholesale_meta_ready = true;
    }
    if (props.styles && typeof props.styles === 'object') {
        apply_best_goods_price_style(props.styles as Record<string, any>, next);
    }
};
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
