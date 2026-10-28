<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">先选签到码。手机端点按钮会按这个码签到，奖励和说明也用这个码上的配置。</div>
                <el-form-item label="签到码">
                    <el-select v-model="form.qrcode_id" class="w" filterable clearable placeholder="请选择签到码" popper-class="signin-qrcode-select" @change="qrcode_change">
                        <el-option v-for="item in qrcode_list" :key="item.id" :label="item.label" :value="item.id">
                            <div class="signin-qrcode-option">
                                <div class="signin-qrcode-option-name">{{ item.title }}</div>
                                <div v-if="item.user_text" class="signin-qrcode-option-user">{{ item.user_text }}</div>
                            </div>
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio value="0">样式一</el-radio>
                        <el-radio value="1">样式二</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container v-if="form.theme !== '1'" class="mb-8">
                <div class="mb-12">内容设置</div>
                <el-form-item label="显示天数">
                    <slider v-model="form.day_count" :min="1" :max="7"></slider>
                </el-form-item>
                <el-form-item label="未签图标">
                    <upload v-model="form.pending_icon_img" v-model:icon-value="form.pending_icon" is-icon :limit="1" :size="40"></upload>
                </el-form-item>
                <el-form-item label="已签图标">
                    <upload v-model="form.done_icon_img" v-model:icon-value="form.done_icon" is-icon :limit="1" :size="40"></upload>
                </el-form-item>
            </card-container>
            <card-container v-else class="mb-8">
                <div class="mb-12">内容设置</div>
                <el-form-item label="左边图标">
                    <upload v-model="form.gift_icon_img" v-model:icon-value="form.gift_icon" is-icon :limit="1" :size="40"></upload>
                </el-form-item>
                <el-form-item label="奖励图标">
                    <upload v-model="form.reward_icon_img" v-model:icon-value="form.reward_icon" is-icon :limit="1" :size="40"></upload>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import api_request from '@/utils/api-request';
import { corner_radius } from '@/utils/common';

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
const qrcode_list = ref<{ id: number; name: string; title: string; user_text: string; label: string }[]>([]);

const qrcode_user_text = (item: { nickname?: string; username?: string; mobile?: string }) => {
    const parts = [item.nickname, item.username, item.mobile].map((text) => String(text || '').trim()).filter(Boolean);
    return [...new Set(parts)].join(' / ');
};

if (form.theme == null) {
    form.theme = '0';
}
if (form.qrcode_id == null || form.qrcode_id === '' || Number(form.qrcode_id) <= 0) {
    form.qrcode_id = '';
} else {
    form.qrcode_id = Number(form.qrcode_id);
}
if (form.qrcode_name == null) {
    form.qrcode_name = '';
}

const style_src = props.styles && typeof props.styles === 'object' ? (props.styles as Record<string, any>) : {};
const fill_img = (key: string) => {
    if (!Array.isArray(form[key])) {
        form[key] = Array.isArray(style_src[key]) ? style_src[key].slice() : [];
    }
};
const fill_icon = (key: string, fallback: string) => {
    if (form[key] == null) {
        form[key] = style_src[key] == null ? fallback : style_src[key];
    }
};
const day_count = Number(form.day_count);
form.day_count = Number.isFinite(day_count) && day_count >= 1 ? Math.min(7, Math.round(day_count)) : 7;
fill_img('pending_icon_img');
fill_icon('pending_icon', 'star');
fill_img('done_icon_img');
fill_icon('done_icon', 'check');
fill_img('gift_icon_img');
fill_icon('gift_icon', 'gift');
fill_img('reward_icon_img');
fill_icon('reward_icon', 'points-terse');

const load_qrcode = () => {
    api_request({
        url: 'plugins/index/pluginsname/signin/pluginscontrol/diyapi/pluginsaction/qrcodedata',
        method: 'post',
        data: {},
    })
        .then((res: any) => {
            const rows = Array.isArray(res?.data) ? res.data : [];
            const list = rows.map((item: any) => {
                const id = Number(item.id);
                const name = item.name || '签到码';
                const title = name + '（' + id + '）';
                const user_text = qrcode_user_text(item);
                return {
                    id,
                    name,
                    title,
                    user_text,
                    label: user_text ? title + ' ' + user_text : title,
                };
            });
            const current = Number(form.qrcode_id);
            if (current > 0 && !list.some((item) => item.id === current)) {
                const name = form.qrcode_name || '签到码';
                const title = name + '（' + current + '）';
                list.unshift({ id: current, name, title, user_text: '', label: title });
            }
            qrcode_list.value = list;
        })
        .catch(() => {});
};
load_qrcode();

const qrcode_change = (val: string | number | boolean | undefined) => {
    const id = Number(val);
    if (!Number.isFinite(id) || id <= 0) {
        form.qrcode_id = '';
        form.qrcode_name = '';
        return;
    }
    form.qrcode_id = id;
    const row = qrcode_list.value.find((item) => item.id === id);
    form.qrcode_name = row ? row.name : '';
};

const apply_radius = (host: Record<string, any>, key: string, n: number) => {
    const current = host[key];
    if (current && typeof current === 'object') {
        Object.assign(current, corner_radius(n));
    } else {
        host[key] = corner_radius(n);
    }
};

/** 切换风格时套用默认配色 */
const theme_change = (val: string | number | boolean | undefined) => {
    form.theme = String(val ?? '0');
    if (!(props.styles && typeof props.styles === 'object')) {
        return;
    }
    const s = props.styles as any;
    if (form.theme === '0') {
        s.content_color_list = [
            { color: 'rgba(255, 246, 248, 1)', color_percentage: undefined },
            { color: 'rgba(245, 248, 255, 1)', color_percentage: undefined },
        ];
        s.content_direction = '90deg';
        apply_radius(s, 'content_radius', 12);
        s.button_bg_color = 'rgba(255, 77, 79, 1)';
        s.button_text_color = 'rgba(255, 255, 255, 1)';
        apply_radius(s, 'button_radius', 20);
    } else {
        s.content_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
        s.content_direction = '90deg';
        apply_radius(s, 'content_radius', 12);
        s.button_bg_color = 'rgba(255, 77, 79, 1)';
        s.button_text_color = 'rgba(255, 255, 255, 1)';
        apply_radius(s, 'button_radius', 20);
        s.gift_bg_color = 'rgba(255, 236, 220, 1)';
    }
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
<style lang="scss">
.signin-qrcode-select {
    .el-select-dropdown__item {
        height: auto;
        line-height: 1.4;
        padding-top: 6px;
        padding-bottom: 6px;
    }
    .signin-qrcode-option-user {
        margin-top: 2px;
        color: #909399;
        font-size: 12px;
    }
}
</style>
