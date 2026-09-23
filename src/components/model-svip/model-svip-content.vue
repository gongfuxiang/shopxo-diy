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
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">显示设置</div>
                <div class="cr-gray size-12 mb-12">会员文案、进度等由后台下发，此处仅控制是否展示</div>
                <el-form-item label="会员标题">
                    <el-switch v-model="form.title_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="support_icon" label="会员图标">
                    <el-switch v-model="form.icon_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="support_level_tag" label="等级角标">
                    <el-switch v-model="form.level_tag_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="support_desc" label="副文案">
                    <el-switch v-model="form.desc_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item label="按钮">
                    <el-switch v-model="form.button_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="support_progress" label="进度区域">
                    <el-switch v-model="form.progress_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="support_rules" label="规则入口">
                    <el-switch v-model="form.rules_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item label="结束时间">
                    <el-switch v-model="form.end_time_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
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

const theme_list = [
    { name: '样式一', value: '0' },
    { name: '样式二', value: '1' },
    { name: '样式三', value: '2' },
    { name: '样式四', value: '3' },
    { name: '样式五', value: '4' },
    { name: '样式六', value: '5' },
];

const theme = computed(() => String(form.theme ?? '0'));
/** 0横条 1暗金 2居中卡 3升级进度 4解锁进度 5弧底卡 */
const support_icon = computed(() => ['0', '1', '2', '4'].includes(theme.value));
const support_desc = computed(() => ['1', '2', '3', '5'].includes(theme.value));
const support_progress = computed(() => ['3', '4'].includes(theme.value));
/** 样式四规则在顶部独立；样式五规则在进度区域内，需进度开启后才显示该开关 */
const support_rules = computed(() => {
    if (theme.value === '3') {
        return true;
    }
    if (theme.value === '4') {
        return form.progress_show === '1';
    }
    return false;
});
const support_level_tag = computed(() => theme.value === '3');

/** 切换风格时打开相关显示开关，并套用峰值配色 */
const theme_change = (val: string | number | boolean | undefined) => {
    const t = String(val ?? '0');
    form.title_show = '1';
    form.icon_show = '1';
    form.desc_show = '1';
    form.button_show = '1';
    form.progress_show = '1';
    form.rules_show = '1';
    form.level_tag_show = '1';
    form.end_time_show = '1';

    if (!(props.styles && typeof props.styles === 'object')) {
        return;
    }
    const s = props.styles as any;
    const style_presets: Record<string, Record<string, any>> = {
        '0': {
            title_color: 'rgba(51, 51, 51, 1)',
            desc_color: 'rgba(120, 100, 70, 1)',
            end_time_color: 'rgba(120, 100, 70, 1)',
            button_bg_color: 'rgba(51, 51, 51, 1)',
            button_text_color: 'rgba(232, 211, 176, 1)',
            icon_color: 'rgba(51, 51, 51, 1)',
            icon_bg_color: 'rgba(255, 250, 235, 0.7)',
            icon_radius: 8,
            banner_radius: 10,
            tip_color: 'rgba(255, 255, 255, 0.85)',
            rules_color: 'rgba(255, 255, 255, 0.9)',
            progress_bg_color: 'rgba(255, 255, 255, 0.35)',
            progress_fill_color: 'rgba(255, 140, 60, 1)',
            content_color_list: [
                { color: 'rgba(232, 216, 184, 1)', color_percentage: undefined },
                { color: 'rgba(240, 228, 200, 1)', color_percentage: undefined },
                { color: 'rgba(230, 212, 176, 1)', color_percentage: undefined },
            ],
            content_direction: '90deg',
        },
        '1': {
            title_color: 'rgba(232, 211, 176, 1)',
            desc_color: 'rgba(232, 211, 176, 0.65)',
            end_time_color: 'rgba(232, 211, 176, 0.65)',
            button_bg_color: 'transparent',
            button_text_color: 'rgba(232, 211, 176, 1)',
            icon_color: 'rgba(232, 211, 176, 1)',
            icon_bg_color: 'rgba(232, 211, 176, 0.15)',
            icon_radius: 50,
            banner_radius: 14,
            tip_color: 'rgba(255, 255, 255, 0.85)',
            rules_color: 'rgba(255, 255, 255, 0.9)',
            progress_bg_color: 'rgba(255, 255, 255, 0.35)',
            progress_fill_color: 'rgba(255, 140, 60, 1)',
            content_color_list: [
                { color: 'rgba(31, 31, 31, 1)', color_percentage: undefined },
                { color: 'rgba(44, 36, 24, 1)', color_percentage: undefined },
                { color: 'rgba(26, 26, 26, 1)', color_percentage: undefined },
            ],
            content_direction: '180deg',
        },
        '2': {
            title_color: 'rgba(255, 255, 255, 1)',
            desc_color: 'rgba(255, 255, 255, 0.8)',
            end_time_color: 'rgba(255, 255, 255, 0.8)',
            button_bg_color: 'rgba(255, 255, 255, 1)',
            button_text_color: 'rgba(88, 72, 196, 1)',
            icon_color: 'rgba(255, 255, 255, 1)',
            icon_bg_color: 'rgba(255, 255, 255, 0.18)',
            icon_radius: 10,
            banner_radius: 16,
            tip_color: 'rgba(255, 255, 255, 0.85)',
            rules_color: 'rgba(255, 255, 255, 0.9)',
            progress_bg_color: 'rgba(255, 255, 255, 0.35)',
            progress_fill_color: 'rgba(255, 140, 60, 1)',
            content_color_list: [
                { color: 'rgba(106, 90, 249, 1)', color_percentage: undefined },
                { color: 'rgba(79, 70, 229, 1)', color_percentage: undefined },
                { color: 'rgba(124, 58, 237, 1)', color_percentage: undefined },
            ],
            content_direction: '180deg',
        },
        '3': {
            title_color: 'rgba(80, 45, 10, 1)',
            desc_color: 'rgba(120, 70, 30, 0.85)',
            end_time_color: 'rgba(120, 70, 30, 0.85)',
            button_bg_color: 'rgba(255, 255, 255, 1)',
            button_text_color: 'rgba(180, 90, 20, 1)',
            icon_color: 'rgba(90, 50, 15, 1)',
            icon_bg_color: 'transparent',
            icon_radius: 0,
            banner_radius: 12,
            tip_color: 'rgba(120, 70, 30, 0.9)',
            rules_color: 'rgba(120, 70, 30, 0.95)',
            progress_bg_color: 'rgba(255, 220, 180, 0.9)',
            progress_fill_color: 'rgba(255, 140, 60, 1)',
            content_color_list: [
                { color: 'rgba(255, 186, 120, 1)', color_percentage: undefined },
                { color: 'rgba(255, 168, 96, 1)', color_percentage: undefined },
            ],
            content_direction: '90deg',
        },
        '4': {
            title_color: 'rgba(255, 255, 255, 1)',
            desc_color: 'rgba(180, 200, 230, 0.85)',
            end_time_color: 'rgba(180, 200, 230, 0.95)',
            button_bg_color: 'rgba(255, 255, 255, 1)',
            button_text_color: 'rgba(40, 55, 100, 1)',
            icon_color: 'rgba(80, 110, 180, 1)',
            icon_bg_color: 'rgba(255, 255, 255, 1)',
            icon_radius: 8,
            banner_radius: 12,
            tip_color: 'rgba(180, 200, 230, 0.95)',
            rules_color: 'rgba(180, 200, 230, 0.95)',
            progress_bg_color: 'rgba(255, 255, 255, 0.25)',
            progress_fill_color: 'rgba(255, 255, 255, 0.95)',
            content_color_list: [
                { color: 'rgba(48, 72, 140, 1)', color_percentage: undefined },
                { color: 'rgba(28, 40, 90, 1)', color_percentage: undefined },
            ],
            content_direction: '45deg',
        },
        '5': {
            title_color: 'rgba(232, 211, 176, 1)',
            desc_color: 'rgba(232, 211, 176, 0.75)',
            end_time_color: 'rgba(232, 211, 176, 0.75)',
            button_bg_color: 'rgba(232, 211, 176, 1)',
            button_text_color: 'rgba(40, 32, 20, 1)',
            icon_color: 'rgba(232, 211, 176, 1)',
            icon_bg_color: 'transparent',
            icon_radius: 0,
            banner_radius: 12,
            tip_color: 'rgba(255, 255, 255, 0.85)',
            rules_color: 'rgba(255, 255, 255, 0.9)',
            progress_bg_color: 'rgba(255, 255, 255, 0.35)',
            progress_fill_color: 'rgba(255, 140, 60, 1)',
            content_color_list: [
                { color: 'rgba(36, 36, 36, 1)', color_percentage: undefined },
                { color: 'rgba(22, 22, 22, 1)', color_percentage: undefined },
            ],
            content_direction: '180deg',
        },
    };
    Object.assign(s, style_presets[t] || style_presets['0']);
};

onMounted(() => {
    if (form.theme === undefined || !['0', '1', '2', '3', '4', '5'].includes(String(form.theme))) {
        form.theme = '0';
    }
    if (form.title_show === undefined) {
        form.title_show = '1';
    }
    if (form.icon_show === undefined) {
        form.icon_show = '1';
    }
    if (form.desc_show === undefined) {
        form.desc_show = '1';
    }
    if (form.button_show === undefined) {
        form.button_show = '1';
    }
    if (form.progress_show === undefined) {
        form.progress_show = '1';
    }
    if (form.rules_show === undefined) {
        form.rules_show = '1';
    }
    if (form.level_tag_show === undefined) {
        form.level_tag_show = '1';
    }
    if (form.end_time_show === undefined) {
        form.end_time_show = '1';
    }
});
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
</style>
