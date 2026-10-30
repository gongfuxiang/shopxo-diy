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
                <el-form-item v-if="support_icon" label="等级图标">
                    <el-switch v-model="form.icon_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item label="操作按钮">
                    <el-switch v-model="form.button_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="support_progress" label="进度区域">
                    <el-switch v-model="form.progress_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="support_rules" label="规则入口">
                    <el-switch v-model="form.rules_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <template v-if="support_rules && form.rules_show === '1'">
                    <el-form-item label="规则名称">
                        <el-input v-model="form.rules_text" placeholder="规则" clearable></el-input>
                    </el-form-item>
                    <el-form-item label="箭头">
                        <upload v-model="form.rules_arrow_img" v-model:icon-value="form.rules_arrow_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                </template>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { corner_radius, fill_corner_radius } from '@/utils/common';
import { plugins_vip_open_theme_background } from '@/config/const/plugins-vip-open';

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
if (!Array.isArray(form.rules_arrow_img)) {
    form.rules_arrow_img = [];
}
if (form.rules_arrow_icon == null) {
    form.rules_arrow_icon = form.rules_arrow_show === '0' ? '' : 'arrow-right';
}

const theme_list = [
    { name: '样式一', value: '0' },
    { name: '样式二', value: '1' },
    { name: '样式三', value: '2' },
    { name: '样式四', value: '3' },
    { name: '样式五', value: '4' },
    { name: '样式六', value: '5' },
];

const theme = computed(() => String(form.theme ?? '0'));
/** 0横条 1暗金 2弧底卡 3升级进度 4解锁进度 5居中卡 */
const support_icon = computed(() => ['0', '1', '2', '3', '4', '5'].includes(theme.value));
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
            icon_size: 32,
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
            button_bg_color: '',
            button_text_color: 'rgba(232, 211, 176, 1)',
            icon_color: 'rgba(232, 211, 176, 1)',
            icon_bg_color: 'rgba(232, 211, 176, 0.15)',
            icon_radius: 50,
            icon_size: 44,
            tip_color: 'rgba(255, 255, 255, 0.85)',
            rules_color: 'rgba(255, 255, 255, 0.9)',
            progress_bg_color: 'rgba(255, 255, 255, 0.35)',
            progress_fill_color: 'rgba(255, 140, 60, 1)',
            content_color_list: [
                { color: 'rgba(74, 46, 18, 1)', color_percentage: undefined },
                { color: 'rgba(156, 108, 48, 1)', color_percentage: undefined },
                { color: 'rgba(52, 32, 14, 1)', color_percentage: undefined },
            ],
            content_direction: '90deg',
        },
        '2': {
            title_color: 'rgba(232, 211, 176, 1)',
            desc_color: 'rgba(232, 211, 176, 0.75)',
            end_time_color: 'rgba(232, 211, 176, 0.75)',
            button_bg_color: 'rgba(232, 211, 176, 1)',
            button_text_color: 'rgba(40, 32, 20, 1)',
            icon_color: 'rgba(232, 211, 176, 1)',
            icon_bg_color: 'transparent',
            icon_radius: 0,
            icon_size: 32,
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
        '3': {
            title_color: 'rgba(255, 248, 232, 1)',
            desc_color: 'rgba(120, 70, 30, 0.85)',
            end_time_color: 'rgba(120, 70, 30, 0.85)',
            button_bg_color: 'rgba(255, 255, 255, 1)',
            button_text_color: 'rgba(180, 90, 20, 1)',
            icon_color: 'rgba(90, 50, 15, 1)',
            icon_bg_color: 'transparent',
            icon_radius: 0,
            icon_size: 32,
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
            icon_size: 24,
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
            title_color: 'rgba(255, 255, 255, 1)',
            desc_color: 'rgba(255, 255, 255, 0.8)',
            end_time_color: 'rgba(255, 255, 255, 0.8)',
            button_bg_color: 'rgba(255, 255, 255, 1)',
            button_text_color: 'rgba(88, 72, 196, 1)',
            icon_color: 'rgba(255, 255, 255, 1)',
            icon_bg_color: 'rgba(255, 255, 255, 0.18)',
            icon_radius: 10,
            icon_size: 44,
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
    };
    const preset = style_presets[t] || style_presets['0'];
    Object.assign(s, preset, {
        title_size: t === '3' ? 12 : 15,
        title_size_ready: '1',
        desc_size: 11,
        end_time_size: 11,
        progress_percent_color: preset.tip_color,
        progress_percent_size: 11,
        tip_size: 11,
        button_size: 12,
        rules_size: 11,
        rules_arrow_size: 10,
        rules_arrow_color: preset.rules_color,
        rules_bg_color: '',
        rules_border_is_show: '0',
        rules_border_style: 'solid',
        rules_border_color: preset.rules_color,
        button_border_is_show: '0',
        button_border_style: 'solid',
        button_border_color: preset.button_text_color,
    });
    const radius_by_theme: Record<string, number> = { '0': 10, '1': 14, '2': 12, '3': 12, '4': 12, '5': 16 };
    const radius_size = radius_by_theme[t] ?? 10;
    fill_corner_radius(s, 'banner_radius', radius_size);
    if (s.banner_radius && typeof s.banner_radius === 'object') {
        Object.assign(s.banner_radius, corner_radius(radius_size));
    }
    fill_corner_radius(s, 'button_radius', 100);
    if (s.button_radius && typeof s.button_radius === 'object') {
        Object.assign(s.button_radius, corner_radius(100));
    }
    const border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
    if (s.button_border_size && typeof s.button_border_size === 'object') {
        Object.assign(s.button_border_size, border_size);
    } else {
        s.button_border_size = border_size;
    }
    const content_pad = { padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 14, padding_right: 14 };
    if (s.content_padding && typeof s.content_padding === 'object') {
        Object.assign(s.content_padding, content_pad);
    } else {
        s.content_padding = content_pad;
    }
    s.content_background_img = plugins_vip_open_theme_background(t);
    s.content_background_img_style = t === '0' ? '4' : '0';
    s.content_bg_img_ready = '1';
    const button_pad_by_theme: Record<string, [number, number, number, number]> = {
        '0': [5, 11, 5, 11],
        '1': [4, 0, 4, 0],
        '2': [5, 11, 5, 11],
        '3': [5, 11, 5, 11],
        '4': [5, 11, 5, 11],
        '5': [8, 12, 8, 12],
    };
    const [pad_top, pad_right, pad_bottom, pad_left] = button_pad_by_theme[t] || button_pad_by_theme['0'];
    const button_padding = {
        padding: pad_top === pad_right && pad_right === pad_bottom && pad_bottom === pad_left ? pad_top : 0,
        padding_top: pad_top,
        padding_right: pad_right,
        padding_bottom: pad_bottom,
        padding_left: pad_left,
    };
    if (s.button_padding && typeof s.button_padding === 'object') {
        Object.assign(s.button_padding, button_padding);
    } else {
        s.button_padding = button_padding;
    }
    const rules_padding = { padding: 0, padding_top: 0, padding_right: 0, padding_bottom: 0, padding_left: 0 };
    if (s.rules_padding && typeof s.rules_padding === 'object') {
        Object.assign(s.rules_padding, rules_padding);
    } else {
        s.rules_padding = rules_padding;
    }
    fill_corner_radius(s, 'rules_radius', 0);
    if (s.rules_radius && typeof s.rules_radius === 'object') {
        Object.assign(s.rules_radius, corner_radius(0));
    }
    const title_pad = t === '3'
        ? { padding: 0, padding_top: 1, padding_right: 5, padding_bottom: 1, padding_left: 5 }
        : { padding: 0, padding_top: 0, padding_right: 0, padding_bottom: 0, padding_left: 0 };
    s.title_bg_color = t === '3' ? 'rgba(80, 45, 10, 0.55)' : '';
    if (s.title_padding && typeof s.title_padding === 'object') {
        Object.assign(s.title_padding, title_pad);
    } else {
        s.title_padding = title_pad;
    }
    const title_radius = t === '3' ? 4 : 0;
    fill_corner_radius(s, 'title_radius', title_radius);
    if (s.title_radius && typeof s.title_radius === 'object') {
        Object.assign(s.title_radius, corner_radius(title_radius));
    }
    if (s.rules_border_size && typeof s.rules_border_size === 'object') {
        Object.assign(s.rules_border_size, border_size);
    } else {
        s.rules_border_size = { ...border_size };
    }
};

onMounted(() => {
    if (form.theme === undefined || !['0', '1', '2', '3', '4', '5'].includes(String(form.theme))) {
        form.theme = '0';
    }
    form.title_show = '1';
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
    if (form.rules_text == null) {
        form.rules_text = '规则';
    }
    if (!Array.isArray(form.rules_arrow_img)) {
        form.rules_arrow_img = [];
    }
    if (form.rules_arrow_icon == null) {
        form.rules_arrow_icon = form.rules_arrow_show === '0' ? '' : 'arrow-right';
    }
    if (form.level_tag_show === undefined) {
        form.level_tag_show = '1';
    }
    form.end_time_show = '1';
});
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
</style>
