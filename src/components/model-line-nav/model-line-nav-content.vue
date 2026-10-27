<template>
    <div class="content">
        <el-form :model="form" label-width="100" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">展示设置</div>
                <el-form-item label="布局方式">
                    <el-radio-group v-model="form.layout">
                        <el-radio value="left">左右（图标左）</el-radio>
                        <el-radio value="top">上下（图标上）</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="每行数量">
                    <el-radio-group v-model="form.column">
                        <el-radio :value="2">两列</el-radio>
                        <el-radio :value="3">三列</el-radio>
                        <el-radio :value="4">四列</el-radio>
                        <el-radio :value="5">五列</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="竖向分割线">
                    <el-switch v-model="form.divider_v_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item label="横向分割线">
                    <el-switch v-model="form.divider_h_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="card-container">
                <div class="mb-12">入口设置</div>
                <div class="tips mt-10 mb-20 size-12">可自由添加；无标题/无图标时不占位显示；建议图标尺寸 36*36</div>
                <div class="nav-list">
                    <drag :data="form.nav_list" type="card" :space-col="27" @remove="remove" @on-sort="on_sort">
                        <template #default="{ row }">
                            <div class="flex-1 flex-col gap-10">
                                <div class="flex-row align-c jc-c w h is-newline gap-20">
                                    <div class="line-upload flex-shrink">
                                        <upload v-model="row.img" v-model:icon-value="row.icon" is-icon :limit="1" size="64"></upload>
                                    </div>
                                    <div class="flex-col flex-1 jc-c gap-20">
                                        <el-form-item label="标题" class="mb-0" label-width="50">
                                            <el-input v-model="row.title" placeholder="请输入标题" maxlength="8" show-word-limit clearable></el-input>
                                        </el-form-item>
                                        <el-form-item label="链接" class="w mb-0" label-width="50">
                                            <url-value v-model="row.link"></url-value>
                                        </el-form-item>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </drag>
                </div>
                <el-button class="mt-20 mb-20 w" @click="add">+添加</el-button>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { get_math } from '@/utils';
import { ensure_line_nav_links } from '@/config/const/line-nav';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
if (!Array.isArray(form.nav_list)) {
    form.nav_list = [];
} else {
    form.nav_list.forEach((item: any) => {
        if (!Array.isArray(item.img)) {
            item.img = [];
        }
        // 没设过图标才补默认。空字符串是用户清掉的，保持为空
        if (item.icon == null && item.img.length === 0) {
            item.icon = 'setup';
        }
    });
    ensure_line_nav_links(form.nav_list);
}
if (form.layout == null) {
    form.layout = 'left';
}
if (form.column == null) {
    form.column = 2;
}
if (form.divider_v_show == null) {
    form.divider_v_show = form.divider_show ?? '1';
}
if (form.divider_h_show == null) {
    form.divider_h_show = '1';
}

const remove = (index: number) => {
    form.nav_list.splice(index, 1);
};
const on_sort = (item: any) => {
    form.nav_list = item;
};
const add = () => {
    form.nav_list.push({
        id: get_math(),
        title: '导航名称',
        img: [],
        icon: 'list-dot',
        link: {},
    });
};
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.tips {
    color: #999;
}
.line-upload {
    :deep(> .flex-col.h) {
        height: auto;
        justify-content: center;
    }
    :deep(.upload-btn) {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    :deep(.upload-btn .flex-col) {
        gap: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
    }
}
</style>
