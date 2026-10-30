<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">预计节省金额、操作文案由后台下发。图标可设置文字，或换成图片/图标</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio value="0">样式一</el-radio>
                        <el-radio value="1">样式二</el-radio>
                        <el-radio value="2">样式三</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <el-form-item label="展示内容">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in paid_member_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <template v-if="show_badge">
                    <el-form-item label="图标">
                        <el-radio-group v-model="form.badge_type" @change="badge_type_change">
                            <el-radio value="text">文字</el-radio>
                            <el-radio value="icon">图片/图标</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item v-if="form.badge_type !== 'icon'" label="文字">
                        <el-input v-model="form.badge_text" maxlength="8" placeholder="SVIP" clearable></el-input>
                    </el-form-item>
                    <el-form-item v-else label="图片/图标">
                        <upload v-model="form.badge_img" v-model:icon-value="form.badge_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                </template>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { corner_radius } from '@/utils/common';
import { paid_member_action_pad, paid_member_action_radius, paid_member_badge_icon, paid_member_fields, paid_member_field_show, paid_member_theme0_border, normalize_paid_member_content, reset_paid_member_action_border } from '@/config/const/plugins-goods-detail-vip-tips';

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

normalize_paid_member_content(form);
if (!Array.isArray(form.field_show)) {
    form.field_show = [...paid_member_field_show];
}

const show_badge = computed(() => Array.isArray(form.field_show) && form.field_show.includes('badge'));

const style_obj = () => (props.styles && typeof props.styles === 'object' ? (props.styles as Record<string, any>) : null);

/** 文字角标：跟当前风格的默认尖角、背景色、文字色。图标：普通、清空背景，颜色跟文案 */
const apply_badge_look = (type: string) => {
    const s = style_obj();
    if (!s) {
        return;
    }
    if (type === 'icon') {
        s.badge_shape = 'plain';
        s.badge_bg = '';
        s.badge_color = s.text_color || 'rgba(51, 51, 51, 1)';
        return;
    }
    const theme = String(form.theme ?? '0');
    if (theme === '1') {
        s.badge_bg = 'rgba(232, 211, 176, 1)';
        s.badge_color = 'rgba(43, 43, 43, 1)';
    } else {
        s.badge_bg = 'rgba(43, 43, 43, 1)';
        s.badge_color = 'rgba(232, 211, 176, 1)';
    }
    s.badge_shape = 'badge';
};

const badge_type_change = (val: string | number | boolean | undefined) => {
    const next = String(val) === 'icon' ? 'icon' : 'text';
    form.badge_type = next;
    apply_badge_look(next);
    if (next !== 'icon') {
        return;
    }
    const has_img = Array.isArray(form.badge_img) && form.badge_img.length > 0;
    if (!has_img && !form.badge_icon) {
        form.badge_icon = paid_member_badge_icon;
    }
};

const theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.theme = ['0', '1', '2'].includes(next) ? next : '0';
    if (!(props.styles && typeof props.styles === 'object')) {
        return;
    }
    const s = props.styles as any;
    s.action_unified = '1';
    if (form.theme === '0') {
        s.content_color_list = [{ color: 'rgba(255, 243, 214, 1)', color_percentage: undefined }];
        s.text_color = 'rgba(51, 51, 51, 1)';
        s.amount_color = 'rgba(255, 90, 70, 1)';
        s.action_color = 'rgba(196, 122, 58, 1)';
        s.action_size = 12;
        s.action_bg = '';
        s.action_radius = paid_member_action_radius(0);
        s.action_padding = paid_member_action_pad('0');
        s.content_radius = corner_radius(10);
        s.card_border = paid_member_theme0_border;
    } else if (form.theme === '1') {
        s.content_color_list = [
            { color: 'rgba(55, 45, 35, 1)', color_percentage: undefined },
            { color: 'rgba(35, 30, 26, 1)', color_percentage: undefined },
        ];
        s.content_direction = '90deg';
        s.text_color = 'rgba(232, 211, 176, 1)';
        s.amount_color = 'rgba(255, 200, 120, 1)';
        s.action_color = 'rgba(43, 43, 43, 1)';
        s.action_size = 12;
        s.action_bg = 'rgba(232, 211, 176, 1)';
        s.action_radius = paid_member_action_radius(14);
        s.action_padding = paid_member_action_pad('1');
        s.content_radius = corner_radius(12);
        s.card_border = '';
    } else {
        s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
        s.text_color = 'rgba(51, 51, 51, 1)';
        s.amount_color = 'rgba(255, 90, 70, 1)';
        s.action_color = 'rgba(255, 255, 255, 1)';
        s.action_size = 12;
        s.action_bg = 'rgba(196, 122, 58, 1)';
        s.action_radius = paid_member_action_radius(14);
        s.action_padding = paid_member_action_pad('2');
        s.accent_bar_color = 'rgba(196, 122, 58, 1)';
        s.content_radius = corner_radius(10);
        s.card_border = 'rgba(0, 0, 0, 0.06)';
    }
    reset_paid_member_action_border(s, s.action_color);
    apply_badge_look(String(form.badge_type) === 'icon' ? 'icon' : 'text');
};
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
</style>
