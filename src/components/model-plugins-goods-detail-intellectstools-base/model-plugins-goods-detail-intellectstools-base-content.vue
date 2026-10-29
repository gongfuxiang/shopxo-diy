<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <div class="tips mb-12">内容来自智能工具箱的基础提示。没有提示时手机端不显示。预览文案只用于调整样式。</div>
                <el-form-item label="展示内容">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in show_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item v-if="show_icon" label="图标">
                    <upload v-model="form.icon_img" v-model:icon-value="form.icon" is-icon :limit="1" size="50"></upload>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { base_tips_fields, base_tips_field_show } from '@/config/const/plugins-goods-detail-intellectstools-base';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});
const form = reactive(props.value);
const show_fields = base_tips_fields;
if (!Array.isArray(form.field_show)) {
    form.field_show = [...base_tips_field_show];
}
if (form.icon == null) {
    form.icon = 'notice';
}
if (!Array.isArray(form.icon_img)) {
    form.icon_img = [];
}
const show_icon = computed(() => Array.isArray(form.field_show) && form.field_show.includes('icon'));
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
