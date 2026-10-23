<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme">
                        <el-radio value="0">列表</el-radio>
                        <el-radio value="1">九宫格</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.theme === '1'" label="每行数量">
                    <el-radio-group v-model="form.column">
                        <el-radio :value="3">三列</el-radio>
                        <el-radio :value="4">四列</el-radio>
                        <el-radio :value="5">五列</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.theme === '1'" label="展示样式">
                    <el-radio-group v-model="form.display_style">
                        <el-radio value="fixed">固定显示</el-radio>
                        <el-radio value="slide">分页滑动</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.theme === '1' && form.display_style === 'slide'" label="显示行数">
                    <el-radio-group v-model="form.row">
                        <el-radio :value="1">1行</el-radio>
                        <el-radio :value="2">2行</el-radio>
                        <el-radio :value="3">3行</el-radio>
                        <el-radio :value="4">4行</el-radio>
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
                <el-form-item label="图片/图标" class="align-s">
                    <el-row class="w">
                        <el-col :span="24">
                            <el-switch v-model="form.title_bar_show" active-value="1" inactive-value="0" @change="title_icon_change"></el-switch>
                        </el-col>
                    </el-row>
                    <el-row v-if="form.title_bar_show === '1'" class="mt-10 w">
                        <el-col :span="24">
                            <upload
                                v-model="form.title_bar_img"
                                v-model:icon-value="form.title_bar_icon"
                                is-icon
                                :limit="1"
                                size="50"
                            ></upload>
                        </el-col>
                    </el-row>
                </el-form-item>
                <el-form-item v-if="form.title_show == '1' || form.title_bar_show === '1'" label="对齐">
                    <el-radio-group v-model="form.title_align">
                        <el-radio value="left">居左</el-radio>
                        <el-radio value="center">居中</el-radio>
                        <el-radio value="right">居右</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.theme === '0'" label="右侧图标" class="align-s">
                    <el-row class="w">
                        <el-col :span="24">
                            <el-switch v-model="form.arrow_show" active-value="1" inactive-value="0" @change="arrow_show_change"></el-switch>
                        </el-col>
                    </el-row>
                    <el-row v-if="form.arrow_show == '1'" class="mt-10 w">
                        <el-col :span="24">
                            <upload
                                v-model="form.arrow_img"
                                v-model:icon-value="form.arrow_icon"
                                is-icon
                                :limit="1"
                                size="50"
                            ></upload>
                        </el-col>
                    </el-row>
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
                                <div class="flex-row align-c jc-c w h is-newline gap-20">
                                    <div class="service-upload flex-shrink">
                                        <upload v-model="row.img" v-model:icon-value="row.icon" is-icon :limit="1" size="72"></upload>
                                    </div>
                                    <div class="flex-col flex-1 jc-c gap-20">
                                        <el-form-item label="标题" class="mb-0 form-label-nowrap" label-width="70">
                                            <el-input v-model="row.title" placeholder="请输入标题" maxlength="10" show-word-limit clearable></el-input>
                                        </el-form-item>
                                        <el-form-item v-if="form.theme === '0'" label="右侧文案" class="mb-0 form-label-nowrap" label-width="70">
                                            <el-input
                                                v-model="row.right_text"
                                                placeholder="箭头左侧，可空"
                                                maxlength="12"
                                                show-word-limit
                                                clearable
                                            ></el-input>
                                        </el-form-item>
                                        <el-form-item label="链接" class="w mb-0 form-label-nowrap" label-width="70">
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
import { service_nav_default_icon, normalize_service_nav_content } from '@/config/const/service-nav';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
normalize_service_nav_content(form);

const title_icon_change = (val: string | number | boolean | undefined) => {
    form.title_bar_show = String(val) === '1' ? '1' : '0';
    form.title_bar_type = 'img-icon';
    if (form.title_bar_show !== '1') {
        return;
    }
    const has_img = Array.isArray(form.title_bar_img) && form.title_bar_img.length > 0;
    if (!has_img && !form.title_bar_icon) {
        form.title_bar_icon = service_nav_default_icon;
    }
};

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
        right_text: '',
        img: [],
        icon: 'setup',
        link: {},
    });
};

const arrow_show_change = (val: string | number | boolean | undefined) => {
    form.arrow_show = String(val) === '1' ? '1' : '0';
    if (form.arrow_show !== '1') {
        return;
    }
    if (!Array.isArray(form.arrow_img)) {
        form.arrow_img = [];
    }
    if (form.arrow_img.length === 0 && form.arrow_icon == null) {
        form.arrow_icon = 'arrow-right';
    }
};
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.tips {
    color: $cr-info-dark;
}
.service-upload {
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
.form-label-nowrap {
    :deep(.el-form-item__label) {
        white-space: nowrap;
        line-height: 32px;
    }
}
</style>
