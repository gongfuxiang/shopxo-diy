<template>
    <div class="styles">
        <el-form :model="form" label-width="70">
            <card-container>
                <div class="mb-12">内容设置</div>
                <el-form-item label="背景">
                    <background-common v-model:color_list="form.content_color_list" v-model:direction="form.content_direction" v-model:img_style="form.content_background_img_style" v-model:img="form.content_background_img" @mult_color_picker_event="content_bg_event"></background-common>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.content_radius"></radius>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">基础信息</div>
                <template v-if="show_profile_setting">
                    <el-form-item label="背景">
                        <background-common v-model:color_list="form.profile_color_list" v-model:direction="form.profile_direction" v-model:img_style="form.profile_background_img_style" v-model:img="form.profile_background_img" @mult_color_picker_event="profile_bg_event"></background-common>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.profile_padding"></padding>
                    </el-form-item>
                    <el-form-item label="圆角">
                        <radius :value="form.profile_radius"></radius>
                    </el-form-item>
                </template>
                <el-form-item label="名称">
                    <color-text-size-group
                        v-model:color="form.user_name_color"
                        v-model:typeface="form.user_name_weight"
                        v-model:size="form.user_name_size"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="show_id_setting" label="会员码">
                    <div class="flex-col w gap-10 id-style-group">
                        <el-form-item label="背景色" :label-width="36" class="mb-0 w form-item-child-label">
                            <mult-color-picker :value="form.number_code_color_list" :type="form.number_code_direction" @update:value="mult_color_picker_event"></mult-color-picker>
                        </el-form-item>
                        <el-form-item label="颜色" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.number_code_color" default-color="rgba(120, 72, 16, 1)"></color-picker>
                        </el-form-item>
                        <el-form-item label="字号" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.number_code_size" :max="100"></slider>
                        </el-form-item>
                        <el-form-item label="字重" :label-width="36" class="mb-0 w form-item-child-label">
                            <el-radio-group v-model="form.number_code_weight">
                                <el-radio v-for="item in font_weight" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                            </el-radio-group>
                        </el-form-item>
                        <el-form-item label="内边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <padding :value="form.number_code_padding"></padding>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                            <radius :value="form.number_code_radius"></radius>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item label="头像大小">
                    <el-radio-group v-model="form.user_avatar_size">
                        <el-radio value="70">大</el-radio>
                        <el-radio value="60">中</el-radio>
                        <el-radio value="50">小</el-radio>
                    </el-radio-group>
                </el-form-item>
                <template v-if="show_icon_setting">
                    <el-form-item label="图标大小">
                        <el-radio-group v-model="form.img_size">
                            <el-radio value="28">大</el-radio>
                            <el-radio value="23">中</el-radio>
                            <el-radio value="18">小</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="图标间距">
                        <el-radio-group v-model="form.img_space">
                            <el-radio value="35">大</el-radio>
                            <el-radio value="25">中</el-radio>
                            <el-radio value="15">小</el-radio>
                        </el-radio-group>
                    </el-form-item>
                </template>
            </card-container>
            <template v-if="show_stats_setting">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">统计设置</div>
                    <el-form-item label="背景">
                        <background-common v-model:color_list="form.stats_color_list" v-model:direction="form.stats_direction" v-model:img_style="form.stats_background_img_style" v-model:img="form.stats_background_img" @mult_color_picker_event="stats_bg_event"></background-common>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.stats_padding"></padding>
                    </el-form-item>
                    <el-form-item label="圆角">
                        <radius :value="form.stats_radius"></radius>
                    </el-form-item>
                    <el-form-item label="文字">
                        <color-text-size-group
                            v-model:color="form.stats_name_color"
                            v-model:typeface="form.stats_name_weight"
                            v-model:size="form.stats_name_size"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="数字">
                        <color-text-size-group
                            v-model:color="form.stats_number_color"
                            v-model:typeface="form.stats_number_weight"
                            v-model:size="form.stats_number_size"
                        ></color-text-size-group>
                    </el-form-item>
                </card-container>
            </template>
            <template v-if="show_entrance_setting">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">入口卡片设置</div>
                    <el-form-item label="背景">
                        <background-common v-model:color_list="form.entrance_color_list" v-model:direction="form.entrance_direction" v-model:img_style="form.entrance_background_img_style" v-model:img="form.entrance_background_img" @mult_color_picker_event="entrance_bg_event"></background-common>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.entrance_padding"></padding>
                    </el-form-item>
                    <el-form-item label="圆角">
                        <radius :value="form.entrance_radius"></radius>
                    </el-form-item>
                    <el-form-item label="标题">
                        <color-text-size-group
                            v-model:color="form.entrance_title_color"
                            v-model:size="form.entrance_title_size"
                            default-color="rgba(51, 51, 51, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="副文案">
                        <color-text-size-group
                            v-model:color="form.entrance_desc_color"
                            v-model:size="form.entrance_desc_size"
                            default-color="rgba(234, 126, 63, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="竖线">
                        <color-text-size-group
                            v-model:color="form.entrance_divider_v_color"
                            v-model:size="form.entrance_divider_v_width"
                            slider-name="宽度"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="边距" :label-width="36" class="mb-0 w form-item-child-label">
                                <margin :value="form.entrance_divider_v_margin"></margin>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                    <el-form-item label="横线">
                        <color-text-size-group
                            v-model:color="form.entrance_divider_h_color"
                            v-model:size="form.entrance_divider_h_height"
                            slider-name="高度"
                            :type-list="['color', 'size']"
                        >
                            <el-form-item label="边距" :label-width="36" class="mb-0 w form-item-child-label">
                                <margin :value="form.entrance_divider_h_margin"></margin>
                            </el-form-item>
                        </color-text-size-group>
                    </el-form-item>
                </card-container>
            </template>
            <template v-if="show_side_setting">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">右侧卡片</div>
                    <el-form-item label="背景">
                        <background-common v-model:color_list="form.side_color_list" v-model:direction="form.side_direction" v-model:img_style="form.side_background_img_style" v-model:img="form.side_background_img" @mult_color_picker_event="side_bg_event"></background-common>
                    </el-form-item>
                    <el-form-item label="内边距">
                        <padding :value="form.side_padding"></padding>
                    </el-form-item>
                    <el-form-item label="圆角">
                        <radius :value="form.side_radius"></radius>
                    </el-form-item>
                    <el-form-item label="标题">
                        <color-text-size-group
                            v-model:color="form.side_title_color"
                            v-model:size="form.side_title_size"
                            default-color="rgba(51, 51, 51, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="副文案">
                        <color-text-size-group
                            v-model:color="form.side_desc_color"
                            v-model:size="form.side_desc_size"
                            default-color="rgba(234, 126, 63, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                </card-container>
            </template>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { font_weight, old_margin } from '@/utils/common';
import { ensure_user_info_blocks, ensure_user_info_content_box, ensure_user_info_id_box } from '@/config/const/user-info';
import { watch } from 'vue';
/**
 * @description: 用户信息 （样式）
 * @param value{Object} 样式数据
 */
const props = defineProps({
    value: {
        type: Object,
        default: () => {},
    },
    theme: {
        type: String,
        default: '0',
    },
    config: {
        type: Array as PropType<string[] | undefined>,
        default: undefined,
    },
    /** 样式五是否有右侧卡片 */
    hasSide: {
        type: Boolean,
        default: false,
    },
});
// 默认值
let form = ref(props.value);
ensure_user_info_content_box(form.value);
ensure_user_info_id_box(form.value, props.theme);
ensure_user_info_blocks(form.value, props.theme);
const theme = computed(() => String(props.theme ?? '0'));
/** config 未下发时按默认展示项；空数组表示用户全部取消勾选 */
const default_config = ['order_count', 'goods_favor_count', 'goods_browse_count', 'integral_number', 'number_code'];
const config_list = computed(() => (Array.isArray(props.config) ? props.config : default_config) as string[]);

/** 样式三不展示；样式五有右侧卡片时不展示 */
const show_icon_setting = computed(() => {
    if (theme.value === '2') {
        return false;
    }
    if (theme.value === '4') {
        return !props.hasSide;
    }
    return true;
});
/** 有统计项且非样式五/六 */
const stats_keys = ['order_count', 'goods_favor_count', 'goods_browse_count', 'integral_number', 'wallet_number', 'coupon_count'];
const show_stats_setting = computed(() => !['4', '5'].includes(theme.value) && stats_keys.some((k) => config_list.value.includes(k)));
/** 样式一无入口卡片 */
const show_entrance_setting = computed(() => theme.value !== '0');
/** 样式四、五、六的基础信息有自己的底 */
const show_profile_setting = computed(() => ['3', '4', '5'].includes(theme.value));
/** 样式五右侧卡片 */
const show_side_setting = computed(() => theme.value === '4' && props.hasSide);
/** ID：样式五/六固定展示；其余跟随勾选 */
const show_id_setting = computed(() => ['4', '5'].includes(theme.value) || config_list.value.includes('number_code'));
const mult_color_picker_event = (arry: string[], type: number) => {
    form.value.number_code_color_list = arry;
    form.value.number_code_direction = type.toString();
};
const content_bg_event = (arry: color_list[], type: number) => {
    form.value.content_color_list = arry;
    form.value.content_direction = type.toString();
};
watch(
    () => [form.value?.number_code_color, form.value?.side_title_color, form.value?.side_desc_color],
    () => {
        if (!form.value) {
            return;
        }
        if (form.value.number_code_color === null) {
            form.value.number_code_color = '';
        }
        if (form.value.side_title_color === null) {
            form.value.side_title_color = '';
        }
        if (form.value.side_desc_color === null) {
            form.value.side_desc_color = '';
        }
    }
);
const block_bg_event = (prefix: string) => (arry: color_list[], type: number) => {
    form.value[`${prefix}_color_list`] = arry;
    form.value[`${prefix}_direction`] = type.toString();
};
const stats_bg_event = block_bg_event('stats');
const entrance_bg_event = block_bg_event('entrance');
const profile_bg_event = block_bg_event('profile');
const side_bg_event = block_bg_event('side');
// 公共样式回调
const common_styles_update = (val: Object) => {
    form.value.common_style = val;
};

/** 兼容旧数字边距 → margin 对象 */
const ensure_margin = (val: any) => {
    if (val && typeof val === 'object' && 'margin_top' in val) {
        return val;
    }
    const n = typeof val === 'number' ? val : 0;
    return { ...old_margin, margin: n, margin_top: n, margin_bottom: n, margin_left: n, margin_right: n };
};

onMounted(() => {
    if (form.value.content_padding === undefined) {
        form.value.content_padding = {
            padding: 16,
            padding_top: 16,
            padding_bottom: 16,
            padding_left: 16,
            padding_right: 16,
        };
    }
    if (form.value.entrance_title_color === undefined) {
        form.value.entrance_title_color = 'rgba(51, 51, 51, 1)';
    }
    if (form.value.entrance_title_size === undefined) {
        form.value.entrance_title_size = 14;
    }
    if (form.value.entrance_desc_color === undefined) {
        form.value.entrance_desc_color = 'rgba(234, 126, 63, 1)';
    }
    if (form.value.entrance_desc_size === undefined) {
        form.value.entrance_desc_size = 11;
    }
    if (!Array.isArray(form.value.entrance_color_list) || form.value.entrance_color_list.length === 0) {
        const old_bg = form.value.entrance_bg_color || 'rgba(255, 255, 255, 1)';
        form.value.entrance_color_list = [{ color: old_bg, color_percentage: undefined }];
    }
    if (form.value.entrance_direction === undefined || !['90deg', '180deg', '45deg', '315deg'].includes(form.value.entrance_direction)) {
        form.value.entrance_direction = '180deg';
    }
    if (form.value.entrance_divider_v_color === undefined) {
        form.value.entrance_divider_v_color = form.value.entrance_divider_color || 'rgba(240, 240, 240, 1)';
    }
    if (form.value.entrance_divider_v_width === undefined) {
        form.value.entrance_divider_v_width = form.value.entrance_divider_v_size ?? form.value.entrance_divider_size ?? 1;
    }
    if (form.value.entrance_divider_v_margin === undefined) {
        form.value.entrance_divider_v_margin = { ...old_margin, margin_top: 24, margin_bottom: 24, margin_left: 12, margin_right: 12 };
    } else {
        form.value.entrance_divider_v_margin = ensure_margin(form.value.entrance_divider_v_margin);
    }
    if (form.value.entrance_divider_h_color === undefined) {
        form.value.entrance_divider_h_color = form.value.entrance_divider_color || 'rgba(240, 240, 240, 1)';
    }
    if (form.value.entrance_divider_h_height === undefined) {
        form.value.entrance_divider_h_height = form.value.entrance_divider_h_size ?? form.value.entrance_divider_size ?? 1;
    }
    if (form.value.entrance_divider_h_margin === undefined) {
        form.value.entrance_divider_h_margin = { ...old_margin, margin_top: 12, margin_bottom: 12 };
    } else {
        form.value.entrance_divider_h_margin = ensure_margin(form.value.entrance_divider_h_margin);
    }
});
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
.id-style-group {
    :deep(.form-item-child-label > .el-form-item__label) {
        width: calc(3em + 12px) !important;
        white-space: nowrap;
    }
}
</style>
