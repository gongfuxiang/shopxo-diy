<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio v-for="item in theme_list" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <template v-if="show_display_setting || show_member_prefix">
                <div class="divider-line"></div>
                <card-container class="mb-8">
                    <div class="mb-12">展示设置</div>
                    <el-form-item v-if="show_display_setting" label="是否展示">
                        <el-checkbox-group v-model="form.config">
                            <el-checkbox v-for="(item, index) in base_info_list" :key="index" :value="item.value">{{ item.name }}</el-checkbox>
                        </el-checkbox-group>
                    </el-form-item>
                    <el-form-item v-if="show_member_prefix" label="会员码前缀" label-width="90">
                        <el-input v-model="form.number_code_prefix" placeholder="ID" clearable maxlength="10"></el-input>
                    </el-form-item>
                </card-container>
            </template>
            <template v-if="show_icon_setting">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">图标设置</div>
                    <div class="size-12 cr-c mb-20">顶部设置/消息等图标；图片建议宽高80*80；可拖拽调整顺序</div>
                    <div class="nav-list">
                        <drag :data="form.icon_setting" :space-col="20" @remove="icon_setting_remove" @on-sort="icon_setting_sort">
                            <template #default="{ row }">
                                <upload v-model="row.img" v-model:icon-value="row.icon" is-icon type="img" :limit="1" :styles="2" :size="30"></upload>
                                <url-value v-model="row.link"></url-value>
                            </template>
                        </drag>
                        <el-button class="mtb-20 w" @click="add_icon">+添加</el-button>
                    </div>
                </card-container>
            </template>
            <template v-if="form.theme !== '0'">
                <div class="divider-line"></div>
                <card-container class="card-container">
                    <div class="mb-12">入口设置</div>
                    <el-form-item label="布局">
                        <el-radio-group v-model="form.entrance_layout">
                            <el-radio value="1">一行一个</el-radio>
                            <el-radio value="2">一行两个</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="图标位置">
                        <el-radio-group v-model="form.entrance_icon_position">
                            <el-radio value="left">左</el-radio>
                            <el-radio value="right">右</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <div class="tips mt-10 mb-20 size-12">可添加多个入口，建议尺寸90*90px</div>
                    <div class="nav-list">
                        <drag :data="form.entrance_list" type="card" :space-col="27" @remove="entrance_remove" @on-sort="entrance_sort">
                            <template #default="{ row }">
                                <div class="flex-1 flex-col gap-10">
                                    <div class="flex-row align-c jc-c w h is-newline gap-20">
                                        <div class="entrance-upload flex-shrink">
                                            <upload v-model="row.img" v-model:icon-value="row.icon" is-icon :limit="1" size="72"></upload>
                                        </div>
                                        <div class="flex-col flex-1 jc-c gap-20">
                                            <el-form-item label="标题" class="mb-0" label-width="50">
                                                <el-input v-model="row.title" placeholder="请输入标题" maxlength="8" show-word-limit clearable></el-input>
                                            </el-form-item>
                                            <el-form-item label="副文案" class="mb-0" label-width="50">
                                                <el-input v-model="row.desc" placeholder="请输入副文案" maxlength="12" show-word-limit clearable></el-input>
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
                    <el-button class="mt-20 mb-20 w" @click="add_entrance">+添加</el-button>
                </card-container>
            </template>
            <template v-if="form.theme === '4'">
                <div class="divider-line"></div>
                <card-container class="card-container">
                    <div class="mb-12">右侧卡片设置</div>
                    <div class="tips mt-10 mb-20 size-12">最多添加 1 个，建议尺寸90*90px</div>
                    <div class="nav-list">
                        <drag :data="form.side_list" type="card" :space-col="27" @remove="side_remove" @on-sort="side_sort">
                            <template #default="{ row }">
                                <div class="flex-1 flex-col gap-10">
                                    <div class="flex-row align-c jc-c w h is-newline gap-20">
                                        <div class="entrance-upload flex-shrink">
                                            <upload v-model="row.img" v-model:icon-value="row.icon" is-icon :limit="1" size="72"></upload>
                                        </div>
                                        <div class="flex-col flex-1 jc-c gap-20">
                                            <el-form-item label="标题" class="mb-0" label-width="50">
                                                <el-input v-model="row.title" placeholder="请输入标题" maxlength="8" show-word-limit clearable></el-input>
                                            </el-form-item>
                                            <el-form-item label="副文案" class="mb-0" label-width="50">
                                                <el-input v-model="row.desc" placeholder="请输入副文案" maxlength="12" show-word-limit clearable></el-input>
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
                    <el-button v-if="!form.side_list?.length" class="mt-20 mb-20 w" @click="add_side">+添加</el-button>
                </card-container>
            </template>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { get_math } from '@/utils';
import { isEmpty } from 'lodash';
import { commonStore } from '@/store';
import { apply_user_info_theme_palette, ensure_user_info_entrance_links, user_info_entrance_link } from '@/config/const/user-info';

const common_store = commonStore();

const props = defineProps({
    value: {
        type: Object,
        default: () => {},
    },
    styles: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
const emit = defineEmits(['update:value']);

/** 样式三不展示图标；样式五有右侧卡片时不展示，删除右侧后可配置图标 */
const show_icon_setting = computed(() => {
    const t = String(form.theme ?? '0');
    if (t === '2') {
        return false;
    }
    if (t === '4') {
        return !Array.isArray(form.side_list) || form.side_list.length === 0;
    }
    return true;
});
/** 样式五、样式六无统计区，不展示勾选；会员码前缀仍然可以改 */
const show_display_setting = computed(() => !['4', '5'].includes(String(form.theme ?? '0')));
const show_member_prefix = computed(() => ['4', '5'].includes(String(form.theme ?? '0')) || (Array.isArray(form.config) && form.config.includes('number_code')));
const plugin_stats = computed(() => (Array.isArray(common_store.common.user_info_stats) ? common_store.common.user_info_stats : []).filter((item: any) => item && item.value));

const theme_list = [
    { name: '样式一', value: '0' },
    { name: '样式二', value: '1' },
    { name: '样式三', value: '2' },
    { name: '样式四', value: '3' },
    { name: '样式五', value: '4' },
    { name: '样式六', value: '5' },
];

const base_info_list = computed(() => [
    { name: '订单总数', value: 'order_count' },
    { name: '商品收藏', value: 'goods_favor_count' },
    { name: '我的足迹', value: 'goods_browse_count' },
    { name: '我的积分', value: 'integral_number' },
    ...plugin_stats.value.map((item: any) => ({ name: item.name, value: item.value })),
    { name: '会员码', value: 'number_code' },
]);

/** 切换风格时补齐入口默认值，并套用该风格自己的底色和文字色 */
const theme_change = (val: string | number | boolean | undefined) => {
    const theme = String(val ?? '0');
    if (theme !== '0') {
        if (!Array.isArray(form.entrance_list) || form.entrance_list.length === 0) {
            form.entrance_list = [
                { id: get_math(), title: '会员中心', desc: '查看新权益', img: [], icon: 'gift', link: user_info_entrance_link('会员中心') || {} },
                { id: get_math(), title: '积分商城', desc: '限量兑神券', img: [], icon: 'shop', link: user_info_entrance_link('积分商城') || {} },
            ];
        }
        if (theme === '4') {
            if (!Array.isArray(form.side_list) || form.side_list.length === 0) {
                form.side_list = !isEmpty(form.side_card)
                    ? [form.side_card]
                    : [{ id: 'side', title: '积分商城', desc: '积分可换好物', img: [], icon: 'shop', link: user_info_entrance_link('积分商城') || {} }];
            }
        }
        // 新样式默认展示余额/优惠券/积分/ID
        if (['1', '2', '3'].includes(theme)) {
            form.config = [...plugin_stats.value.map((item: any) => item.value), 'integral_number', 'number_code'];
        }
    }
    if (form.entrance_layout === undefined) {
        form.entrance_layout = '2';
    }
    if (form.entrance_icon_position === undefined) {
        form.entrance_icon_position = 'right';
    }
    if (props.styles && typeof props.styles === 'object') {
        apply_user_info_theme_palette(props.styles, theme);
    }
};

onMounted(() => {
    if (form.theme === undefined) {
        form.theme = '0';
    }
    if (form.entrance_layout === undefined) {
        form.entrance_layout = '2';
    }
    if (form.entrance_icon_position === undefined) {
        form.entrance_icon_position = 'right';
    }
    if (!Array.isArray(form.entrance_list)) {
        form.entrance_list = [
            { id: get_math(), title: '会员中心', desc: '查看新权益', img: [], icon: 'gift', link: user_info_entrance_link('会员中心') || {} },
            { id: get_math(), title: '积分商城', desc: '限量兑神券', img: [], icon: 'shop', link: user_info_entrance_link('积分商城') || {} },
        ];
    } else {
        form.entrance_list.forEach((item: any) => {
            if (item.icon === undefined) {
                item.icon = '';
            }
        });
    }
    // 兼容旧字段 side_card → side_list（空数组表示用户已删除，不再补默认）
    if (!Array.isArray(form.side_list)) {
        form.side_list = !isEmpty(form.side_card) ? [form.side_card] : [];
    } else {
        form.side_list.forEach((item: any) => {
            if (item.icon === undefined) {
                item.icon = '';
            }
        });
    }
    ensure_user_info_entrance_links(form);
});

const icon_setting_remove = (index: number) => {
    form.icon_setting.splice(index, 1);
};
const icon_setting_sort = (item: any) => {
    form.icon_setting = item;
};
const add_icon = () => {
    form.icon_setting.push({
        id: get_math(),
        img: [],
        icon: '',
        link: {},
    });
    emit('update:value', form);
};

const entrance_remove = (index: number) => {
    form.entrance_list.splice(index, 1);
};
const entrance_sort = (item: any) => {
    form.entrance_list = item;
};
const add_entrance = () => {
    form.entrance_list.push({
        id: get_math(),
        title: '入口标题',
        desc: '副文案',
        img: [],
        icon: '',
        link: {},
    });
    emit('update:value', form);
};

const side_remove = (index: number) => {
    form.side_list.splice(index, 1);
};
const side_sort = (item: any) => {
    form.side_list = item;
};
const add_side = () => {
    if (form.side_list?.length >= 1) {
        return;
    }
    if (!Array.isArray(form.side_list)) {
        form.side_list = [];
    }
    form.side_list.push({
        id: get_math(),
        title: '积分商城',
        desc: '积分可换好物',
        img: [],
        icon: 'shop',
        link: user_info_entrance_link('积分商城') || {},
    });
    emit('update:value', form);
};
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.tips {
    color: $cr-info-dark;
}
.entrance-upload {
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
