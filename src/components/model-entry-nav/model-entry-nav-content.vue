<template>
    <div class="content">
        <el-form :model="form" :label-width="is_line ? 80 : 70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>

            <!-- 横向导航：展示设置 -->
            <template v-if="is_line">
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
                    <el-form-item label="分割线">
                        <el-switch v-model="form.divider_show" active-value="1" inactive-value="0"></el-switch>
                    </el-form-item>
                </card-container>
            </template>

            <!-- 我的服务：风格 / 标题 -->
            <template v-else>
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
                    <el-form-item v-if="form.theme === '0'" label="展示样式">
                        <el-radio-group v-model="form.display_style">
                            <el-radio value="fixed">固定显示</el-radio>
                            <el-radio value="slide">分页滑动</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item v-if="form.theme === '0' && form.display_style === 'slide'" label="显示行数">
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
                    <el-form-item v-if="form.theme === '1'" label="右侧图标" class="align-s">
                        <el-row class="w">
                            <el-col :span="24">
                                <el-switch v-model="form.arrow_show" active-value="1" inactive-value="0"></el-switch>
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
            </template>

            <div class="divider-line"></div>
            <entry-nav-list-editor
                :list="entry_list"
                :title="is_line ? '入口设置' : '内容设置'"
                :tips="list_tips"
                :title-max="is_line ? 8 : 10"
                :upload-size="is_line ? 64 : 72"
                :default-item="default_item"
            />
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { isEmpty } from 'lodash';

/**
 * 入口类内容面板：variant=line 横向导航 | service 我的服务
 * 列表字段兼容 nav_list / service_list，不改存量 key
 */
const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    variant: {
        type: String,
        default: 'line', // line | service
    },
});

const form = reactive(props.value);
const is_line = computed(() => props.variant === 'line');

const entry_list = computed(() => {
    if (is_line.value) {
        if (!Array.isArray(form.nav_list)) {
            form.nav_list = [];
        }
        return form.nav_list;
    }
    if (!Array.isArray(form.service_list)) {
        form.service_list = [];
    }
    return form.service_list;
});

const list_tips = computed(() =>
    is_line.value
        ? '可自由添加；无标题/无图标时不占位显示；建议图标尺寸 36*36'
        : '可添加多个服务入口，建议尺寸90*90px'
);

const default_item = computed(() =>
    is_line.value
        ? { title: '', img: [], icon: '', link: {} }
        : { title: '服务标题', img: [], icon: 'setup', link: {} }
);

onMounted(() => {
    if (is_line.value) {
        if (form.layout == null) {
            form.layout = 'left';
        }
        if (form.column == null) {
            form.column = 2;
        }
        if (form.divider_show == null) {
            form.divider_show = '1';
        }
        if (!Array.isArray(form.nav_list)) {
            form.nav_list = [];
        }
    } else {
        if (form.theme === undefined) {
            form.theme = '0';
        }
        if (form.title_show === undefined) {
            form.title_show = '1';
        }
        if (form.arrow_show === undefined) {
            form.arrow_show = '1';
        }
        if (!Array.isArray(form.arrow_img)) {
            form.arrow_img = [];
        }
        if (form.arrow_icon === undefined) {
            form.arrow_icon = 'arrow-right';
        }
        if (form.title === undefined) {
            form.title = '我的服务';
        }
        if (form.column === undefined) {
            form.column = 4;
        }
        if (form.display_style === undefined) {
            form.display_style = 'fixed';
        }
        if (form.row === undefined) {
            form.row = 1;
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
    }
});
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
</style>
