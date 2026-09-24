<template>
    <card-container class="card-container">
        <div class="mb-12">{{ title }}</div>
        <div v-if="tips" class="tips mt-10 mb-20 size-12">{{ tips }}</div>
        <div class="nav-list">
            <drag :data="list" type="card" :space-col="27" @remove="on_remove" @on-sort="on_sort">
                <template #default="{ row }">
                    <div class="flex-1 flex-col gap-10">
                        <div class="flex-row align-c jc-c w h is-newline gap-20">
                            <div class="entry-upload flex-shrink">
                                <upload v-model="row.img" v-model:icon-value="row.icon" is-icon :limit="1" :size="uploadSize"></upload>
                            </div>
                            <div class="flex-col flex-1 jc-c gap-20">
                                <el-form-item label="标题" class="mb-0" label-width="50">
                                    <el-input
                                        v-model="row.title"
                                        :placeholder="titlePlaceholder"
                                        :maxlength="titleMax"
                                        show-word-limit
                                        clearable
                                    ></el-input>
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
        <el-button class="mt-20 mb-20 w" @click="on_add">+添加</el-button>
    </card-container>
</template>
<script setup lang="ts">
import { get_math } from '@/utils';

const props = withDefaults(
    defineProps<{
        /** 入口列表（就地修改，与 DIY 表单同源） */
        list: any[];
        title?: string;
        tips?: string;
        titleMax?: number;
        titlePlaceholder?: string;
        uploadSize?: number;
        defaultItem?: Record<string, any>;
    }>(),
    {
        title: '内容设置',
        tips: '',
        titleMax: 10,
        titlePlaceholder: '请输入标题',
        uploadSize: 72,
        defaultItem: () => ({
            title: '',
            img: [],
            icon: '',
            link: {},
        }),
    }
);

const on_remove = (index: number) => {
    props.list.splice(index, 1);
};
const on_sort = (item: any) => {
    props.list.splice(0, props.list.length, ...item);
};
const on_add = () => {
    props.list.push({
        id: get_math(),
        ...props.defaultItem,
    });
};
</script>
<style lang="scss" scoped>
.tips {
    color: #999;
}
.entry-upload {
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
