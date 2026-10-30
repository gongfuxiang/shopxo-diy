<template>
    <div class="w h bg-f">
        <el-form :model="form" label-width="70">
            <card-container>
                <el-form-item label="选择风格">
                    <theme-select v-model="form.theme" :data="base_list.themeList" @update:model-value="themeChange"></theme-select>
                </el-form-item>
                <template v-if="['1', '2', '3'].includes(form.theme)">
                    <el-form-item v-if="['2', '3'].includes(form.theme)" label="logo">
                        <upload v-model="form.logo" :limit="1"></upload>
                    </el-form-item>
                    <el-form-item label="页面标题">
                        <el-input v-model="form.title" placeholder="请输入标题名称" clearable></el-input>
                    </el-form-item>
                    <el-form-item label="链接地址">
                        <url-value v-model="form.link"></url-value>
                    </el-form-item>
                    <el-form-item v-if="(['3'].includes(form.theme) && form.data_alone_row_value.includes('search')) || ['1', '2'].includes(form.theme)" :label="['1', '2'].includes(form.theme) ? '展示位置' : '标题/logo'">
                        <el-radio-group v-model="form.indicator_location" is-button>
                            <el-tooltip content="左对齐" placement="top" effect="dark">
                                <el-radio-button value="flex-start">
                                    <icon name="iconfont icon-left"></icon>
                                </el-radio-button>
                            </el-tooltip>
                            <el-tooltip content="居中" placement="top" effect="dark">
                                <el-radio-button value="center">
                                    <icon name="iconfont icon-center"></icon>
                                </el-radio-button>
                            </el-tooltip>
                            <el-tooltip content="右对齐" placement="top" effect="dark">
                                <el-radio-button value="flex-end">
                                    <icon name="iconfont icon-right"></icon>
                                </el-radio-button>
                            </el-tooltip>
                        </el-radio-group>
                    </el-form-item>
                </template>
                <template v-if="['4', '5'].includes(form.theme)">
                    <el-form-item label="定位名称">
                        <el-input v-model="form.positioning_name" placeholder="请输入默认定位名称" clearable></el-input>
                    </el-form-item>
                    <template v-if="['5'].includes(form.theme)">
                        <el-form-item label="搜索融合">
                            <el-switch v-model="form.positioning_name_float" active-value="1" inactive-value="0"></el-switch>
                        </el-form-item>
                    </template>
                </template>
                <el-form-item label="数据换行">
                    <el-checkbox-group v-model="form.data_alone_row_value" @change="data_alone_row_change">
                        <el-checkbox v-for="item in base_list.list_show_list.filter((item) => item.type.includes(form.theme))" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="返回按钮">
                    <div class="flex-row align-c gap-10">
                        <el-switch v-model="form.is_left_back_btn_show" active-value="1" inactive-value="0"></el-switch>
                        <tooltip content="当从其他页面进入时有效"></tooltip>
                    </div>
                </el-form-item>
            </card-container>
            <template v-if="['4', '5'].includes(form.theme)">
                <div class="bg-f5 divider-line" />
                <card-container>
                    <div class="mb-12">定位设置</div>
                    <el-form-item label="左侧图标">
                        <el-row class="w">
                            <el-col :span="24"><el-switch v-model="form.is_location_left_icon_show" active-value="1" inactive-value="0"></el-switch></el-col>
                        </el-row>
                        <el-row v-if="form.is_location_left_icon_show == '1'" class="mt-10 w">
                            <el-col :span="24"><upload v-model="form.location_left_img" v-model:icon-value="form.location_left_icon" is-icon :limit="1" size="50"></upload></el-col>
                        </el-row>
                    </el-form-item>
                    <el-form-item label="右侧图标">
                        <el-row class="w">
                            <el-col :span="24"><el-switch v-model="form.is_location_right_icon_show" active-value="1" inactive-value="0"></el-switch></el-col>
                        </el-row>
                        <el-row v-if="form.is_location_right_icon_show == '1'" class="mt-10 w">
                            <el-col :span="24"><upload v-model="form.location_right_img" v-model:icon-value="form.location_right_icon" is-icon :limit="1" size="50"></upload></el-col>
                        </el-row>
                    </el-form-item>
                </card-container>
            </template>
            <div class="bg-f5 divider-line" />
            <template v-if="['3', '5'].includes(form.theme)">
                <model-search-content :value="form" :is-header="true"></model-search-content>
                <div class="bg-f5 divider-line" />
            </template>
            <card-container>
                <div class="mb-12">左侧图标下拉</div>
                <div class="size-12 cr-c mb-12">手机端显示在返回按钮右侧（无返回时最左）；点击触发图标展开下拉列表</div>
                <el-form-item label="触发图标">
                    <upload v-model="form.left_icon_dropdown_img" v-model:icon-value="form.left_icon_dropdown_icon" is-icon :limit="1" size="50"></upload>
                </el-form-item>
                <div class="mb-12 mt-8">下拉列表</div>
                <div class="size-12 cr-c mb-20">图片建议宽高80*80；可设置图标、名称、链接；拖拽左侧圆点调整顺序</div>
                <div class="nav-list">
                    <drag :data="form.left_icon_setting || []" type="card" :space-col="20" @remove="left_icon_setting_remove" @on-sort="left_icon_setting_sort">
                        <template #default="{ row }">
                            <div class="flex-1 flex-col gap-10">
                                <div class="flex-row align-c jc-c w h is-newline gap-20">
                                    <div class="bottom-upload flex-shrink">
                                        <upload v-model="row.img" v-model:icon-value="row.icon" is-icon :limit="1" size="64"></upload>
                                    </div>
                                    <div class="flex-col flex-1 jc-c gap-20">
                                        <el-form-item label="名称" class="mb-0 form-label-nowrap" label-width="50">
                                            <el-input v-model="row.name" placeholder="请输入名称" maxlength="8" show-word-limit clearable></el-input>
                                        </el-form-item>
                                        <el-form-item label="链接" class="w mb-0 form-label-nowrap" label-width="50">
                                            <url-value v-model="row.link"></url-value>
                                        </el-form-item>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </drag>
                    <el-button class="mtb-20 w" @click="left_icon_add">+添加</el-button>
                </div>
            </card-container>
            <div class="bg-f5 divider-line" />
            <card-container>
                <div class="mb-12">右侧图标设置</div>
                <div class="size-12 cr-c mb-20">图片建议宽高80*80；鼠标拖拽左侧圆点可调整导航顺序</div>
                <div class="nav-list">
                    <drag :data="form.icon_setting" :space-col="20" @remove="icon_setting_remove" @on-sort="icon_setting_sort">
                        <template #default="{ row }">
                            <upload v-model="row.img" v-model:icon-value="row.icon" is-icon type="img" :limit="1" :styles="2" :size="30"></upload>
                            <url-value v-model="row.link"></url-value>
                        </template>
                    </drag>
                    <el-button class="mtb-20 w" @click="add">+添加</el-button>
                </div>
            </card-container>
            <div v-if="show_bottom_nav_switch" class="bg-f5 divider-line" />
            <card-container v-if="show_bottom_nav_switch">
                <el-form-item label="底部导航">
                    <el-switch v-model="form.bottom_navigation_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
            </card-container>
            <div v-if="show_buy_nav_switch" class="bg-f5 divider-line" />
            <card-container v-if="show_buy_nav_switch">
                <el-form-item label="购买导航">
                    <el-switch v-model="form.buy_nav_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { get_math } from '@/utils';
import { useRoute } from 'vue-router';
import { commonStore } from '@/store';
const common_store = commonStore();
const route = useRoute();
const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});
const form = ref(props.value);
/** 个人中心关闭底栏设置；商品详情改用专用操作栏，不展示系统底部导航开关 */
const show_bottom_nav_switch = computed(() => {
    const t = route.meta?.pageType;
    return t !== 'user-center' && t !== 'goods-detail';
});
const show_buy_nav_switch = computed(() => route.meta?.pageType === 'goods-detail');

watchEffect(() => {
    form.value = props.value;
    if (form.value) {
        if (!Array.isArray(form.value.left_icon_setting)) {
            form.value.left_icon_setting = [];
        }
        if (!Array.isArray(form.value.left_icon_dropdown_img)) {
            form.value.left_icon_dropdown_img = [];
        }
        if (form.value.left_icon_dropdown_icon == null) {
            form.value.left_icon_dropdown_icon = '';
        }
        form.value.left_icon_setting.forEach((item: any) => {
            if (item.name == null) {
                item.name = '';
            }
        });
    }
    if (show_buy_nav_switch.value && form.value && (form.value.buy_nav_show == null || form.value.buy_nav_show === '')) {
        form.value.buy_nav_show = '1';
    }
});

const base_list = reactive({
    themeList: [
        { id: '1', name: '风格1', url: common_store.common.config.attachment_host + `/static/diy/images/components/page-settings/theme-1.png` },
        { id: '2', name: '风格2', url: common_store.common.config.attachment_host + `/static/diy/images/components/page-settings/theme-2.png` },
        { id: '3', name: '风格3', url: common_store.common.config.attachment_host + `/static/diy/images/components/page-settings/theme-3.png` },
        { id: '4', name: '风格4', url: common_store.common.config.attachment_host + `/static/diy/images/components/page-settings/theme-4.png` },
        { id: '5', name: '风格5', url: common_store.common.config.attachment_host + `/static/diy/images/components/page-settings/theme-5.png` },
    ],
    list_show_list: [
        { name: '搜索', value: 'search', type: ['3', '5'] },
        { name: '右侧图标', value: 'icon', type: ['1', '2', '3', '4', '5'] },
    ],
});
// 搜索没有换行的时候处理为原始数据
const data_alone_row_change = (val: any) => {
    if (['3'].includes(form.value.theme) && !val.includes('search')) {
        form.value.indicator_location = 'flex-start';
    }
};
const icon_setting_remove = (index: number) => {
    form.value.icon_setting.splice(index, 1);
};
const icon_setting_sort = (item: any) => {
    form.value.icon_setting = item;
};
const add = () => {
    form.value.icon_setting.push({
        id: get_math(),
        img: [],
        icon: '',
        link: {},
    });
};
const left_icon_setting_remove = (index: number) => {
    if (!Array.isArray(form.value.left_icon_setting)) {
        form.value.left_icon_setting = [];
    }
    form.value.left_icon_setting.splice(index, 1);
};
const left_icon_setting_sort = (item: any) => {
    form.value.left_icon_setting = item;
};
const left_icon_add = () => {
    if (!Array.isArray(form.value.left_icon_setting)) {
        form.value.left_icon_setting = [];
    }
    form.value.left_icon_setting.push({
        id: get_math(),
        img: [],
        icon: '',
        name: '',
        link: {},
    });
};
const emit = defineEmits(['update:change-theme']);
const themeChange = (val: string) => {
    emit('update:change-theme', val);
};
</script>
<style lang="scss" scoped>
.bottom-upload {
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
