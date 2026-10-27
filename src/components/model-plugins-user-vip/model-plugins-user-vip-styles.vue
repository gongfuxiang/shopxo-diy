<template>
    <div class="styles">
        <el-form :model="form" label-width="70">
            <card-container v-if="has_content_area || show_title_style || show_end_time_style || show_icon_style">
                <div class="mb-12">内容设置</div>
                <template v-if="has_content_area">
                    <el-form-item label="内容背景">
                        <background-common
                            v-model:color_list="form.content_color_list"
                            v-model:direction="form.content_direction"
                            v-model:img_style="form.content_background_img_style"
                            v-model:img="form.content_background_img"
                            @mult_color_picker_event="content_bg_event"
                        />
                    </el-form-item>
                    <el-form-item label="内容圆角">
                        <radius :value="form.banner_radius"></radius>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding v-model:value="form.content_padding"></padding>
                    </el-form-item>
                </template>
                <el-form-item v-if="show_title_style" label="等级名称">
                    <color-text-size-group
                        v-model:color="form.title_color"
                        v-model:size="form.title_size"
                        :type-list="['color', 'size']"
                    >
                        <el-form-item label="加粗" :label-width="36" class="mb-0 w form-item-child-label">
                            <el-switch v-model="form.title_bold" active-value="1" inactive-value="0"></el-switch>
                        </el-form-item>
                        <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.title_bg_color"></color-picker>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                            <radius :value="form.title_radius"></radius>
                        </el-form-item>
                        <el-form-item label="内边距" class="mb-0 w form-item-child-label title-padding-label">
                            <padding :value="form.title_padding"></padding>
                        </el-form-item>
                    </color-text-size-group>
                </el-form-item>
                <el-form-item v-if="show_end_time_style" label="结束时间">
                    <color-text-size-group
                        v-model:color="form.end_time_color"
                        v-model:size="form.end_time_size"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="show_icon_style" label="等级图标">
                    <slider v-model="form.icon_size" :min="16" :max="80"></slider>
                </el-form-item>
            </card-container>
            <div v-if="(has_content_area || show_title_style || show_end_time_style || show_icon_style) && (show_button_style || show_progress_style || show_rules_style)" class="divider-line"></div>

            <template v-if="show_button_style">
                <card-container>
                    <div class="mb-12">操作按钮</div>
                    <el-form-item label="背景">
                        <color-picker v-model="form.button_bg_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="颜色">
                        <color-picker v-model="form.button_text_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.button_size" :min="10" :max="100"></slider>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.button_padding"></padding>
                    </el-form-item>
                    <el-form-item label="圆角">
                        <radius :value="form.button_radius"></radius>
                    </el-form-item>
                    <border-config
                        label="边线"
                        :size-max="50"
                        v-model:show="form.button_border_is_show"
                        v-model:color="form.button_border_color"
                        v-model:style="form.button_border_style"
                        v-model:size="form.button_border_size"
                    ></border-config>
                </card-container>
                <div v-if="show_progress_style || show_rules_style" class="divider-line"></div>
            </template>

            <template v-if="show_progress_style">
                <card-container>
                    <div class="mb-12">进度条设置</div>
                    <el-form-item label="文案">
                        <color-text-size-group
                            v-model:color="form.tip_color"
                            v-model:size="form.tip_size"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="百分比">
                        <color-text-size-group
                            v-model:color="form.progress_percent_color"
                            v-model:size="form.progress_percent_size"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="轨道">
                        <color-picker v-model="form.progress_bg_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="进度">
                        <color-picker v-model="form.progress_fill_color"></color-picker>
                    </el-form-item>
                </card-container>
                <div v-if="show_rules_style" class="divider-line"></div>
            </template>

            <template v-if="show_rules_style">
                <card-container>
                    <div class="mb-12">规则入口设置</div>
                    <el-form-item label="背景">
                        <color-picker v-model="form.rules_bg_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="文字">
                        <color-text-size-group v-model:color="form.rules_color" v-model:size="form.rules_size" :type-list="['color', 'size']"></color-text-size-group>
                    </el-form-item>
                    <el-form-item v-if="rules_arrow_on" label="箭头">
                        <color-text-size-group v-model:color="form.rules_arrow_color" v-model:size="form.rules_arrow_size" :type-list="['color', 'size']"></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.rules_padding"></padding>
                    </el-form-item>
                    <el-form-item label="圆角">
                        <radius :value="form.rules_radius"></radius>
                    </el-form-item>
                    <border-config
                        label="边线"
                        :size-max="50"
                        v-model:show="form.rules_border_is_show"
                        v-model:color="form.rules_border_color"
                        v-model:style="form.rules_border_style"
                        v-model:size="form.rules_border_size"
                    ></border-config>
                </card-container>
            </template>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius } from '@/utils/common';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    /** 内容区显示开关，样式配置按此显隐 */
    content: {
        type: Object,
        default: () => ({}),
    },
});

const form = ref(props.value);

/** 开关是否开启（兼容 '1' / 1） */
const is_on = (v: unknown) => String(v ?? '0') === '1';

const theme = computed(() => String(props.content?.theme ?? '0'));
const icon_show = computed(() => is_on(props.content?.icon_show));
const button_show = computed(() => is_on(props.content?.button_show));
const progress_show = computed(() => is_on(props.content?.progress_show));
const rules_show = computed(() => is_on(props.content?.rules_show));
const rules_arrow_on = computed(() => {
    const img = props.content?.rules_arrow_img;
    if (Array.isArray(img) && img.length > 0) {
        return true;
    }
    const icon = props.content?.rules_arrow_icon;
    return icon == null ? props.content?.rules_arrow_show !== '0' : !!icon;
});
const level_tag_show = computed(() => is_on(props.content?.level_tag_show));

/** 内容区内边距默认值，保证配置项一开始就能改 */
const ensure_content_padding = () => {
    if (!form.value.content_padding || typeof form.value.content_padding !== 'object') {
        form.value.content_padding = {
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 14,
            padding_right: 14,
        };
    }
};
ensure_content_padding();
fill_corner_radius(form.value, 'banner_radius', 10);
const ensure_button_border = () => {
    if (form.value.button_border_is_show == null || form.value.button_border_is_show === '') {
        form.value.button_border_is_show = '0';
    }
    if (!form.value.button_border_color) {
        form.value.button_border_color = 'rgba(51, 51, 51, 1)';
    }
    if (!form.value.button_border_style) {
        form.value.button_border_style = 'solid';
    }
    if (!form.value.button_border_size || typeof form.value.button_border_size !== 'object') {
        form.value.button_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
    }
    fill_corner_radius(form.value, 'button_radius', 100);
    if (!form.value.button_padding || typeof form.value.button_padding !== 'object') {
        form.value.button_padding = {
            padding: 0,
            padding_top: 5,
            padding_right: 11,
            padding_bottom: 5,
            padding_left: 11,
        };
    }
};
ensure_button_border();
const ensure_rules_box = () => {
    if (form.value.rules_bg_color == null) {
        form.value.rules_bg_color = '';
    }
    if (!form.value.rules_padding || typeof form.value.rules_padding !== 'object') {
        form.value.rules_padding = { padding: 0, padding_top: 0, padding_right: 0, padding_bottom: 0, padding_left: 0 };
    }
    fill_corner_radius(form.value, 'rules_radius', 0);
    if (form.value.rules_border_is_show == null || form.value.rules_border_is_show === '') {
        form.value.rules_border_is_show = '0';
    }
    if (!form.value.rules_border_color) {
        form.value.rules_border_color = form.value.rules_color || 'rgba(255, 255, 255, 0.9)';
    }
    if (!form.value.rules_border_style) {
        form.value.rules_border_style = 'solid';
    }
    if (!form.value.rules_border_size || typeof form.value.rules_border_size !== 'object') {
        form.value.rules_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
    }
};
ensure_rules_box();
/** 样式四默认做成原来 VIP.1 的胶囊；其它风格无背景、无圆角、无内边距 */
const ensure_title_box = () => {
    const is_pill = String(props.content?.theme ?? '0') === '3';
    if (form.value.title_bg_color == null) {
        if (is_pill && form.value.title_color === 'rgba(80, 45, 10, 1)') {
            form.value.title_color = 'rgba(255, 248, 232, 1)';
        }
        form.value.title_bg_color = is_pill ? 'rgba(80, 45, 10, 0.55)' : '';
    }
    if (!form.value.title_padding || typeof form.value.title_padding !== 'object') {
        form.value.title_padding = is_pill
            ? { padding: 0, padding_top: 1, padding_right: 5, padding_bottom: 1, padding_left: 5 }
            : { padding: 0, padding_top: 0, padding_right: 0, padding_bottom: 0, padding_left: 0 };
    }
    fill_corner_radius(form.value, 'title_radius', is_pill ? 4 : 0);
};
ensure_title_box();

/** 与预览一致：开关关或当前风格不支持 → 不显示样式配置。等级名称和结束时间始终展示 */
const show_title_style = computed(() => true);
const show_icon_style = computed(() => icon_show.value && ['0', '1', '2', '3', '4', '5'].includes(theme.value));
const show_end_time_style = computed(() => true);
const show_button_style = computed(() => button_show.value);
const show_progress_style = computed(() => progress_show.value && ['3', '4'].includes(theme.value));
const show_rules_style = computed(() => {
    if (!rules_show.value) {
        return false;
    }
    if (theme.value === '3') {
        return true;
    }
    /** 样式五：规则跟进度区域一起 */
    return theme.value === '4' && progress_show.value;
});
const show_level_tag = computed(() => level_tag_show.value && theme.value === '3');

const has_any_style_block = computed(
    () =>
        show_title_style.value ||
        show_end_time_style.value ||
        show_icon_style.value ||
        show_button_style.value ||
        show_progress_style.value ||
        show_rules_style.value
);

/** 内容区：有任意可见项时才显示背景/圆角/内边距 */
const has_content_area = computed(() => {
    return has_any_style_block.value || show_level_tag.value;
});

/** 方向必须是可选值，否则单选不会默认选中 */
const valid_directions = ['90deg', '180deg', '45deg', '315deg'];
if (!valid_directions.includes(form.value.content_direction)) {
    form.value.content_direction = '90deg';
}

const content_bg_event = (arry: color_list[], type: number) => {
    form.value.content_color_list = arry;
    form.value.content_direction = type.toString();
};

const common_styles_update = (val: Object) => {
    form.value.common_style = val;
};

onMounted(() => {
    if (form.value.title_color === undefined) {
        form.value.title_color = 'rgba(51, 51, 51, 1)';
    }
    if (form.value.title_size === undefined) {
        form.value.title_size = String(props.content?.theme ?? '0') === '3' ? 12 : 15;
    }
    if (String(props.content?.theme ?? '0') === '3' && form.value.title_size_ready !== '1') {
        const title_size = Number(form.value.title_size);
        if (form.value.title_size == null || form.value.title_size === '' || title_size === 15) {
            form.value.title_size = 12;
        }
        form.value.title_size_ready = '1';
    }
    if (form.value.title_bold !== '0' && form.value.title_bold !== '1') {
        form.value.title_bold = '0';
    }
    if (form.value.desc_color === undefined) {
        form.value.desc_color = 'rgba(120, 100, 70, 1)';
    }
    if (form.value.desc_size === undefined) {
        form.value.desc_size = 11;
    }
    if (form.value.end_time_color === undefined) {
        form.value.end_time_color = 'rgba(120, 100, 70, 1)';
    }
    if (form.value.end_time_size === undefined) {
        form.value.end_time_size = 11;
    }
    if (form.value.progress_percent_color == null || form.value.progress_percent_color === '') {
        form.value.progress_percent_color = form.value.tip_color || 'rgba(120, 70, 30, 0.9)';
    }
    if (form.value.progress_percent_size == null || form.value.progress_percent_size === '') {
        form.value.progress_percent_size = 11;
    }
    if (form.value.button_bg_color === undefined) {
        form.value.button_bg_color = 'rgba(51, 51, 51, 1)';
    }
    if (form.value.button_text_color === undefined) {
        form.value.button_text_color = 'rgba(232, 211, 176, 1)';
    }
    if (form.value.button_size === undefined) {
        form.value.button_size = 12;
    }
    fill_corner_radius(form.value, 'banner_radius', 10);
    if (form.value.content_padding === undefined) {
        ensure_content_padding();
    }
    if (form.value.icon_color === undefined) {
        form.value.icon_color = 'rgba(51, 51, 51, 1)';
    }
    if (form.value.icon_bg_color === undefined) {
        form.value.icon_bg_color = 'rgba(255, 250, 235, 0.7)';
    }
    if (form.value.icon_radius === undefined) {
        form.value.icon_radius = 8;
    }
    if (form.value.icon_size == null || form.value.icon_size === '') {
        const size_by_theme: Record<string, number> = { '0': 32, '1': 44, '4': 24, '5': 44 };
        form.value.icon_size = size_by_theme[theme.value] ?? 32;
    }
    if (form.value.tip_color === undefined) {
        form.value.tip_color = 'rgba(255, 255, 255, 0.85)';
    }
    if (form.value.tip_size == null || form.value.tip_size === '') {
        form.value.tip_size = 11;
    }
    if (form.value.rules_color === undefined) {
        form.value.rules_color = 'rgba(255, 255, 255, 0.9)';
    }
    if (form.value.rules_size == null || form.value.rules_size === '') {
        form.value.rules_size = 11;
    }
    if (form.value.rules_arrow_color == null) {
        form.value.rules_arrow_color = form.value.rules_color || 'rgba(255, 255, 255, 0.9)';
    }
    if (form.value.rules_arrow_size == null || form.value.rules_arrow_size === '') {
        form.value.rules_arrow_size = 10;
    }
    if (form.value.progress_bg_color === undefined) {
        form.value.progress_bg_color = 'rgba(255, 255, 255, 0.35)';
    }
    if (form.value.progress_fill_color === undefined) {
        form.value.progress_fill_color = 'rgba(255, 140, 60, 1)';
    }
    if (!Array.isArray(form.value.content_color_list) || form.value.content_color_list.length === 0) {
        form.value.content_color_list = [
            { color: 'rgba(232, 216, 184, 1)', color_percentage: undefined },
            { color: 'rgba(240, 228, 200, 1)', color_percentage: undefined },
            { color: 'rgba(230, 212, 176, 1)', color_percentage: undefined },
        ];
    }
    if (form.value.content_direction === undefined || !['90deg', '180deg', '45deg', '315deg'].includes(form.value.content_direction)) {
        form.value.content_direction = '90deg';
    }
    if (!Array.isArray(form.value.content_background_img)) {
        form.value.content_background_img = [];
    }
    if (form.value.content_background_img_style === undefined) {
        form.value.content_background_img_style = '0';
    }
});
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
:deep(.title-padding-label > .el-form-item__label) {
    width: calc(3em + 12px) !important;
    white-space: nowrap;
}
</style>
