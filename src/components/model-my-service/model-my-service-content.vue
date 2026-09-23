<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme">
                        <el-radio value="0">样式一</el-radio>
                        <el-radio value="1">样式二</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.theme === '0'" label="每行数量">
                    <el-radio-group v-model="form.column">
                        <el-radio :value="3">三列</el-radio>
                        <el-radio :value="4">四列</el-radio>
                        <el-radio :value="5">五列</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">标题设置</div>
                <el-form-item label="显示标题">
                    <el-switch v-model="form.title_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="form.title_show == '1'" label="标题">
                    <el-input v-model="form.title" placeholder="请输入标题" maxlength="12" show-word-limit clearable></el-input>
                </el-form-item>
                <el-form-item v-if="form.theme === '1'" label="右侧箭头">
                    <el-switch v-model="form.arrow_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="card-container">
                <div class="mb-12">内容设置</div>
                <div class="tips mt-10 mb-20 size-12">可添加多个服务入口，建议尺寸90*90px</div>
                <div class="nav-list">
                    <drag :data="form.service_list" type="card" :space-col="27" @remove="remove" @on-sort="on_sort">
                        <template #default="{ row }">
                            <div class="flex-1 flex-col gap-10">
                                <div class="flex-row align-c jc-c w h is-newline">
                                    <upload v-model="row.img" v-model:icon-value="row.icon" is-icon :limit="1" size="72"></upload>
                                    <div class="flex-col flex-1 jc-c gap-20">
                                        <el-form-item label="标题" class="mb-0" label-width="50">
                                            <el-input v-model="row.title" placeholder="请输入标题" maxlength="10" show-word-limit clearable></el-input>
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
import { isEmpty } from 'lodash';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);

const remove = (index: number) => {
    form.service_list.splice(index, 1);
};
const on_sort = (item: any) => {
    form.service_list = item;
};
const add = () => {
    form.service_list.push({
        id: get_math(),
        title: '服务标题',
        img: [],
        icon: 'setup',
        link: {},
    });
};

onMounted(() => {
    if (form.theme === undefined) {
        form.theme = '0';
    }
    if (form.title_show === undefined) {
        form.title_show = '1';
    }
    if (form.arrow_show === undefined) {
        form.arrow_show = '1';
    }
    if (form.title === undefined) {
        form.title = '我的服务';
    }
    if (form.column === undefined) {
        form.column = 4;
    }
    if (isEmpty(form.service_list)) {
        form.service_list = [];
    } else {
        form.service_list.forEach((item: any) => {
            if (item.icon === undefined) {
                item.icon = '';
            }
            if (!Array.isArray(item.img)) {
                item.img = [];
            }
        });
    }
});
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.tips {
    color: $cr-info-dark;
}
</style>
