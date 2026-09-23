<template>
    <div class="styles">
        <el-form :model="form" label-width="70">
            <card-container v-if="has_content_area">
                <div class="mb-12">内容区域</div>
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
                    <slider v-model="form.banner_radius" :min="0" :max="24"></slider>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding v-model:value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div v-if="has_content_area && has_any_style_block" class="divider-line"></div>

            <template v-if="show_title_style">
                <card-container>
                    <div class="mb-12">标题设置</div>
                    <el-form-item label="色值">
                        <color-picker v-model="form.title_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.title_size" :min="12" :max="20"></slider>
                    </el-form-item>
                </card-container>
                <div v-if="show_desc_style || show_end_time_style || show_icon_style || show_button_style || show_progress_style || show_rules_style" class="divider-line"></div>
            </template>

            <template v-if="show_desc_style">
                <card-container>
                    <div class="mb-12">副文案</div>
                    <el-form-item label="色值">
                        <color-picker v-model="form.desc_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.desc_size" :min="10" :max="16"></slider>
                    </el-form-item>
                </card-container>
                <div v-if="show_end_time_style || show_icon_style || show_button_style || show_progress_style || show_rules_style" class="divider-line"></div>
            </template>

            <template v-if="show_end_time_style">
                <card-container>
                    <div class="mb-12">结束时间</div>
                    <el-form-item label="色值">
                        <color-picker v-model="form.end_time_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.end_time_size" :min="10" :max="16"></slider>
                    </el-form-item>
                </card-container>
                <div v-if="show_icon_style || show_button_style || show_progress_style || show_rules_style" class="divider-line"></div>
            </template>

            <template v-if="show_icon_style">
                <card-container>
                    <div class="mb-12">图标设置</div>
                    <el-form-item label="图标">
                        <color-picker v-model="form.icon_color"></color-picker>
                    </el-form-item>
                    <el-form-item v-if="show_icon_bg_style" label="背景">
                        <color-picker v-model="form.icon_bg_color"></color-picker>
                    </el-form-item>
                    <el-form-item v-if="show_icon_bg_style" label="背景圆角">
                        <slider v-model="form.icon_radius" :min="0" :max="50"></slider>
                    </el-form-item>
                </card-container>
                <div v-if="show_button_style || show_progress_style || show_rules_style" class="divider-line"></div>
            </template>

            <template v-if="show_button_style">
                <card-container>
                    <div class="mb-12">按钮设置</div>
                    <el-form-item label="背景">
                        <color-picker v-model="form.button_bg_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="文字">
                        <color-picker v-model="form.button_text_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.button_size" :min="10" :max="16"></slider>
                    </el-form-item>
                </card-container>
                <div v-if="show_progress_style || show_rules_style" class="divider-line"></div>
            </template>

            <template v-if="show_progress_style">
                <card-container>
                    <div class="mb-12">进度条设置</div>
                    <el-form-item label="文案">
                        <color-picker v-model="form.tip_color"></color-picker>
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
                    <div class="mb-12">规则入口</div>
                    <el-form-item label="文字">
                        <color-picker v-model="form.rules_color"></color-picker>
                    </el-form-item>
                </card-container>
            </template>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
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
const title_show = computed(() => is_on(props.content?.title_show));
const icon_show = computed(() => is_on(props.content?.icon_show));
const desc_show = computed(() => is_on(props.content?.desc_show));
const button_show = computed(() => is_on(props.content?.button_show));
const progress_show = computed(() => is_on(props.content?.progress_show));
const rules_show = computed(() => is_on(props.content?.rules_show));
const level_tag_show = computed(() => is_on(props.content?.level_tag_show));
const end_time_show = computed(() => is_on(props.content?.end_time_show));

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

/** 与预览一致：开关关或当前风格不支持 → 不显示样式配置 */
const show_title_style = computed(() => title_show.value);
const show_icon_style = computed(() => icon_show.value && ['0', '1', '2', '4'].includes(theme.value));
const show_icon_bg_style = computed(() => show_icon_style.value);
const show_desc_style = computed(() => desc_show.value && ['1', '2', '3', '5'].includes(theme.value));
const show_end_time_style = computed(() => end_time_show.value);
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
        show_desc_style.value ||
        show_end_time_style.value ||
        show_icon_style.value ||
        show_button_style.value ||
        show_progress_style.value ||
        show_rules_style.value
);

/** 内容区：有任意可见项时才显示背景/圆角/内边距 */
const has_content_area = computed(() => {
    if (has_any_style_block.value || show_level_tag.value) {
        return true;
    }
    /** 样式六：仅 VIP 标随标题/按钮等一起，无独立开关 */
    return false;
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
        form.value.title_size = 15;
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
    if (form.value.button_bg_color === undefined) {
        form.value.button_bg_color = 'rgba(51, 51, 51, 1)';
    }
    if (form.value.button_text_color === undefined) {
        form.value.button_text_color = 'rgba(232, 211, 176, 1)';
    }
    if (form.value.button_size === undefined) {
        form.value.button_size = 12;
    }
    if (form.value.banner_radius === undefined) {
        form.value.banner_radius = 10;
    }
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
    if (form.value.tip_color === undefined) {
        form.value.tip_color = 'rgba(255, 255, 255, 0.85)';
    }
    if (form.value.rules_color === undefined) {
        form.value.rules_color = 'rgba(255, 255, 255, 0.9)';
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
</style>
