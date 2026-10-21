<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <div class="tips">阶梯价格、折扣和起批量由后台下发</div>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">展示设置</div>
                <el-form-item label="更多" class="more-label">
                    <el-switch v-model="form.more_show"></el-switch>
                </el-form-item>
                <template v-if="form.more_show !== false">
                    <el-form-item label="更多文字" class="more-label">
                        <el-input v-model="form.more_text" maxlength="6" placeholder="更多"></el-input>
                    </el-form-item>
                    <el-form-item label="更多图标" class="more-label">
                        <upload v-model="form.more_img" v-model:icon-value="form.more_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                </template>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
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

if (form.content_top == null) {
    form.content_top = {};
}
if (form.more_show == null) {
    form.more_show = true;
}
if (form.more_text == null) {
    form.more_text = '更多';
}
if (form.more_icon == null || form.more_icon === '' || form.more_icon === 'arrow-right') {
    form.more_icon = 'category-more';
}
if (!Array.isArray(form.more_img)) {
    form.more_img = [];
}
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
.more-label :deep(.el-form-item__label) {
    width: calc(4em + 12px) !important;
    white-space: nowrap;
}
</style>
