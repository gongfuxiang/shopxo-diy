<template>
    <div class="styles">
        <el-form :model="form" label-width="70">
            <card-container>
                <div class="mb-12">内容区域</div>
                <el-form-item label="内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">头像设置</div>
                <el-form-item label="头像大小">
                    <el-radio-group v-model="form.user_avatar_size">
                        <el-radio value="70">大</el-radio>
                        <el-radio value="60">中</el-radio>
                        <el-radio value="50">小</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>

            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">人物名称</div>
                <el-form-item label="色值">
                    <color-picker v-model="form.user_name_color"></color-picker>
                </el-form-item>
                <el-form-item label="名称样式">
                    <el-radio-group v-model="form.user_name_weight">
                        <el-radio v-for="item in font_weight" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="字号">
                    <slider v-model="form.user_name_size"></slider>
                </el-form-item>
            </card-container>
            <template v-if="show_id_setting">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">ID设置</div>
                    <el-form-item v-if="show_id_bg" label="底部背景">
                        <div class="flex-col gap-10 w">
                            <div class="size-12">背景色</div>
                            <mult-color-picker :value="form.number_code_color_list" :type="form.number_code_direction" @update:value="mult_color_picker_event"></mult-color-picker>
                        </div>
                    </el-form-item>
                    <el-form-item label="id颜色">
                        <color-picker v-model="form.number_code_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="名称样式">
                        <el-radio-group v-model="form.number_code_weight">
                            <el-radio v-for="item in font_weight" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.number_code_size"></slider>
                    </el-form-item>
                </card-container>
            </template>
            <template v-if="show_icon_setting">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">图标设置</div>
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
                </card-container>
            </template>
            <template v-if="show_stats_setting">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">统计设置</div>
                    <el-form-item label="文字颜色">
                        <color-picker v-model="form.stats_name_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="文字样式">
                        <el-radio-group v-model="form.stats_name_weight">
                            <el-radio v-for="item in font_weight" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.stats_name_size"></slider>
                    </el-form-item>
                    <el-form-item label="数字颜色">
                        <color-picker v-model="form.stats_number_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="数字样式">
                        <el-radio-group v-model="form.stats_number_weight">
                            <el-radio v-for="item in font_weight" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="字号">
                        <slider v-model="form.stats_number_size"></slider>
                    </el-form-item>
                </card-container>
            </template>
            <template v-if="show_entrance_setting">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">入口卡片</div>
                    <el-form-item label="标题颜色">
                        <color-picker v-model="form.entrance_title_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="标题字号">
                        <slider v-model="form.entrance_title_size" :min="10" :max="20"></slider>
                    </el-form-item>
                    <el-form-item label="副文案色">
                        <color-picker v-model="form.entrance_desc_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="副文字号">
                        <slider v-model="form.entrance_desc_size" :min="10" :max="16"></slider>
                    </el-form-item>
                    <el-form-item label="卡片圆角">
                        <slider v-model="form.entrance_radius" :min="0" :max="24"></slider>
                    </el-form-item>
                    <el-form-item label="卡片背景">
                        <mult-color-picker :value="form.entrance_color_list" :type="form.entrance_direction" @update:value="entrance_bg_event"></mult-color-picker>
                    </el-form-item>
                    <el-form-item label="竖线颜色">
                        <color-picker v-model="form.entrance_divider_v_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="竖线宽度">
                        <slider v-model="form.entrance_divider_v_width" :min="0" :max="20"></slider>
                    </el-form-item>
                    <el-form-item label="竖线边距">
                        <margin :value="form.entrance_divider_v_margin"></margin>
                    </el-form-item>
                    <el-form-item label="横线颜色">
                        <color-picker v-model="form.entrance_divider_h_color"></color-picker>
                    </el-form-item>
                    <el-form-item label="横线高度">
                        <slider v-model="form.entrance_divider_h_height" :min="0" :max="20"></slider>
                    </el-form-item>
                    <el-form-item label="横线边距">
                        <margin :value="form.entrance_divider_h_margin"></margin>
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
/** ID：样式五/六固定展示；其余跟随勾选 */
const show_id_setting = computed(() => ['4', '5'].includes(theme.value) || config_list.value.includes('number_code'));
/** 仅样式一使用 ID 渐变底 */
const show_id_bg = computed(() => theme.value === '0');
// 多颜色选择器事件
const mult_color_picker_event = (arry: string[], type: number) => {
    form.value.number_code_color_list = arry;
    form.value.number_code_direction = type.toString();
};
const entrance_bg_event = (arry: color_list[], type: number) => {
    form.value.entrance_color_list = arry;
    form.value.entrance_direction = type.toString();
};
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
    if (form.value.entrance_radius === undefined) {
        form.value.entrance_radius = 12;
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
</style>
