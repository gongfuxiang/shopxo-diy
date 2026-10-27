<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">门店头部</div>
                <div class="tips mb-12">头部与内容区默认可不设背景；点重置可清空</div>
                <el-form-item label="头部背景">
                    <background-common
                        v-model:color_list="form.header_color_list"
                        v-model:direction="form.header_direction"
                        v-model:img_style="form.header_background_img_style"
                        v-model:img="form.header_background_img"
                        @mult_color_picker_event="header_bg_event"
                    />
                </el-form-item>
                <el-form-item label="头部圆角">
                    <radius :value="form.header_radius"></radius>
                </el-form-item>
                <el-form-item label="头部内边距">
                    <padding :value="form.header_padding"></padding>
                </el-form-item>
                <el-form-item v-if="field_on('title')" label="标题">
                    <color-text-size-group
                        v-model:color="form.title_color"
                        v-model:typeface="form.title_weight"
                        v-model:size="form.title_size"
                        default-color="rgba(51, 51, 51, 1)"
                    ></color-text-size-group>
                </el-form-item>
                <template v-if="title_bar_show === '1'">
                    <el-form-item v-if="title_bar_type === 'line'" label="装饰竖条">
                        <el-form-item label="上色" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.title_bar_color" default-color="rgba(255, 105, 120, 1)"></color-picker>
                        </el-form-item>
                        <el-form-item label="下色" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.title_bar_color_end" default-color="rgba(255, 176, 192, 1)"></color-picker>
                        </el-form-item>
                    </el-form-item>
                    <template v-else>
                        <el-form-item label="装饰大小">
                            <slider v-model="form.title_bar_size" :min="10" :max="100"></slider>
                        </el-form-item>
                        <el-form-item v-if="has_title_bar_icon" label="图标颜色">
                            <color-picker v-model="form.title_bar_icon_color" default-color="rgba(255, 105, 120, 1)"></color-picker>
                        </el-form-item>
                    </template>
                </template>
                <el-form-item v-if="right_box && field_on('more')" label="右侧名称">
                    <div class="flex-col w gap-10">
                        <el-form-item label="背景色" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.more_pill_bg" :default-color="right_bg_default"></color-picker>
                        </el-form-item>
                        <el-form-item label="文字色" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.more_color" :default-color="right_text_default"></color-picker>
                        </el-form-item>
                        <el-form-item label="大小" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.more_size" :min="10" :max="40"></slider>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                            <radius :value="form.more_radius"></radius>
                        </el-form-item>
                        <el-form-item label="内边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <padding :value="form.more_padding"></padding>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item v-else-if="field_on('more')" label="右侧名称">
                    <color-text-size-group
                        v-model:color="form.more_color"
                        v-model:size="form.more_size"
                        default-color="rgba(153, 153, 153, 1)"
                        slider-name="大小"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="右侧箭头">
                    <color-text-size-group
                        v-model:color="form.arrow_color"
                        v-model:size="form.arrow_size"
                        :default-color="header_theme === '2' ? 'rgba(255, 77, 79, 1)' : 'rgba(153, 153, 153, 1)'"
                        slider-name="大小"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="下方间距">
                    <slider v-model="form.header_gap" :min="0" :max="40"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">卡片设置</div>
                <el-form-item label="卡片背景">
                    <background-common
                        v-model:color_list="form.card_color_list"
                        v-model:direction="form.card_direction"
                        v-model:img_style="form.card_background_img_style"
                        v-model:img="form.card_background_img"
                        @mult_color_picker_event="card_bg_event"
                    />
                </el-form-item>
                <el-form-item label="卡片圆角">
                    <radius :value="form.card_radius"></radius>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.card_padding"></padding>
                </el-form-item>
                <el-form-item label="卡片间距">
                    <slider v-model="form.card_gap" :min="0" :max="40"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">门店设置</div>
                <el-form-item label="Logo大小">
                    <slider v-model="form.logo_size" :min="24" :max="80"></slider>
                </el-form-item>
                <el-form-item label="Logo圆角">
                    <slider v-model="form.logo_radius" :min="0" :max="40"></slider>
                </el-form-item>
                <el-form-item label="门店名称">
                    <color-text-size-group
                        v-model:color="form.name_color"
                        v-model:typeface="form.name_typeface"
                        v-model:size="form.name_size"
                        default-color="rgba(51, 51, 51, 1)"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="营业状态">
                    <color-picker v-model="form.state_color" default-color="rgba(82, 196, 26, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="营业时间">
                    <color-picker v-model="form.hours_color" default-color="rgba(153, 153, 153, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="信息字号">
                    <slider v-model="form.info_size" :min="10" :max="20"></slider>
                </el-form-item>
                <el-form-item label="地址">
                    <color-picker v-model="form.address_color" default-color="rgba(153, 153, 153, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="图标">
                    <color-picker v-model="form.icon_color" default-color="rgba(192, 196, 204, 1)"></color-picker>
                </el-form-item>
                <el-form-item label="操作图标">
                    <color-picker v-model="form.action_color" default-color="rgba(232, 93, 76, 1)"></color-picker>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { fill_corner_radius, old_padding, old_radius } from '@/utils/common';
import { isEmpty } from 'lodash';
import { normalize_goods_realstore_content, realstore_right_box_defaults } from '@/config/const/plugins-goods-detail-realstore';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    content: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);
if (props.content && typeof props.content === 'object') {
    normalize_goods_realstore_content(props.content as Record<string, any>);
}
const header_theme = computed(() => {
    const t = String(props.content?.header_theme ?? '');
    return ['0', '1', '2'].includes(t) ? t : '0';
});
const right_box = computed(() => header_theme.value === '0' || header_theme.value === '2');
const right_bg_default = computed(() => (header_theme.value === '2' ? 'rgba(255, 240, 240, 1)' : ''));
const right_text_default = computed(() => (header_theme.value === '2' ? 'rgba(255, 77, 79, 1)' : 'rgba(153, 153, 153, 1)'));
const title_bar_show = computed(() => (String(props.content?.title_bar_show ?? '1') === '0' ? '0' : '1'));
const title_bar_type = computed(() => (props.content?.title_bar_type === 'img-icon' ? 'img-icon' : 'line'));
const has_title_bar_icon = computed(() => !isEmpty(props.content?.title_bar_icon));
const field_show_list = computed(() => (Array.isArray(props.content?.field_show) ? props.content.field_show.map(String) : []));
const field_on = (key: string) => field_show_list.value.includes(key);

if (!Array.isArray(form.header_color_list)) {
    form.header_color_list = [{ color: '', color_percentage: undefined }];
}
if (form.header_direction == null) {
    form.header_direction = '90deg';
}
if (!Array.isArray(form.header_background_img)) {
    form.header_background_img = [];
}
if (form.header_background_img_style == null) {
    form.header_background_img_style = '2';
}
if (!form.header_radius || typeof form.header_radius !== 'object') {
    form.header_radius = { ...old_radius };
}
if (!form.header_padding || typeof form.header_padding !== 'object') {
    form.header_padding = { ...old_padding };
}
if (form.header_gap == null) {
    form.header_gap = 10;
}
if (form.title_weight == null) {
    form.title_weight = 'bold';
}
if (form.title_bar_color_end == null) {
    form.title_bar_color_end = form.title_bar_color || 'rgba(255, 176, 192, 1)';
}
if (form.title_bar_size == null) {
    form.title_bar_size = 14;
}
if (form.title_bar_icon_color == null) {
    form.title_bar_icon_color = 'rgba(255, 105, 120, 1)';
}
if (form.arrow_color == null) {
    form.arrow_color = 'rgba(153, 153, 153, 1)';
}
if (form.arrow_size == null) {
    form.arrow_size = 12;
}
if (form.more_pill_bg == null) {
    form.more_pill_bg = '';
}
if (!form.more_radius || typeof form.more_radius !== 'object') {
    Object.assign(form, realstore_right_box_defaults(false));
} else if (!form.more_padding || typeof form.more_padding !== 'object') {
    form.more_padding = { ...old_padding };
}

if (form.title_color == null) {
    form.title_color = 'rgba(51, 51, 51, 1)';
}
if (form.title_size == null) {
    form.title_size = 15;
}
if (form.title_bar_color == null) {
    form.title_bar_color = 'rgba(255, 77, 79, 1)';
}
if (form.more_color == null) {
    form.more_color = 'rgba(153, 153, 153, 1)';
}
if (form.more_size == null) {
    form.more_size = 12;
}
if (!Array.isArray(form.card_color_list)) {
    form.card_color_list = [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }];
}
if (form.card_direction == null) {
    form.card_direction = '90deg';
}
if (!Array.isArray(form.card_background_img)) {
    form.card_background_img = [];
}
if (form.card_background_img_style == null) {
    form.card_background_img_style = '2';
}
fill_corner_radius(form, 'card_radius', 10);
if (!form.card_padding || typeof form.card_padding !== 'object') {
    form.card_padding = {
        ...old_padding,
        padding: 12,
        padding_top: 12,
        padding_bottom: 12,
        padding_left: 12,
        padding_right: 12,
    };
}
if (form.card_gap == null) {
    form.card_gap = 10;
}
if (form.logo_size == null) {
    form.logo_size = 40;
}
if (form.logo_radius == null) {
    form.logo_radius = 20;
}
if (form.name_color == null) {
    form.name_color = 'rgba(51, 51, 51, 1)';
}
if (form.name_typeface == null) {
    form.name_typeface = 'bold';
}
if (form.name_size == null) {
    form.name_size = 14;
}
if (form.state_color == null) {
    form.state_color = 'rgba(82, 196, 26, 1)';
}
if (form.hours_color == null) {
    form.hours_color = 'rgba(153, 153, 153, 1)';
}
if (form.info_size == null) {
    form.info_size = 12;
}
if (form.address_color == null) {
    form.address_color = 'rgba(153, 153, 153, 1)';
}
if (form.icon_color == null) {
    form.icon_color = 'rgba(192, 196, 204, 1)';
}
if (form.action_color == null) {
    form.action_color = 'rgba(232, 93, 76, 1)';
}

const card_bg_event = (arry: color_list[], type: number) => {
    form.card_color_list = arry;
    form.card_direction = type.toString();
};
const header_bg_event = (arry: color_list[], type: number) => {
    form.header_color_list = arry;
    form.header_direction = type.toString();
};
const common_styles_update = (val: Object) => {
    form.common_style = val;
};
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
}
.tips {
    color: #bbb;
    font-size: 11px;
    line-height: 1.5;
}
:deep(.form-item-child-label > .el-form-item__label) {
    width: calc(3em + 12px) !important;
    white-space: nowrap;
}
</style>
