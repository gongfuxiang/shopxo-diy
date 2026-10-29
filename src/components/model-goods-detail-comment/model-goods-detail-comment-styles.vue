<template>
    <div class="styles">
        <el-form :model="form" label-width="80">
            <card-container>
                <div class="mb-12">评价头部</div>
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
                <el-form-item v-if="field_on('count')" label="数量">
                    <color-text-size-group
                        v-model:color="form.count_color"
                        v-model:size="form.count_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="rate_box && field_on('rate')" label="右侧名称">
                    <div class="flex-col w gap-10">
                        <el-form-item label="背景色" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.rate_pill_bg" :default-color="rate_bg_default"></color-picker>
                        </el-form-item>
                        <el-form-item label="文字色" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.rate_color" :default-color="rate_text_default"></color-picker>
                        </el-form-item>
                        <el-form-item label="大小" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.rate_size" :min="10" :max="40"></slider>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                            <radius :value="form.rate_radius"></radius>
                        </el-form-item>
                        <el-form-item label="内边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <padding :value="form.rate_padding"></padding>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item v-else-if="field_on('rate')" label="右侧名称">
                    <color-text-size-group
                        v-model:color="form.rate_color"
                        v-model:size="form.rate_size"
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
                <div class="mb-12">评价内容</div>
                <div class="tips mb-12">内容区背景与条目可独立配置</div>
                <el-form-item label="内容背景">
                    <background-common
                        v-model:color_list="form.content_color_list"
                        v-model:direction="form.content_direction"
                        v-model:img_style="form.content_background_img_style"
                        v-model:img="form.content_background_img"
                        @mult_color_picker_event="content_bg_event"
                    />
                </el-form-item>
                <el-form-item label="内容外边距">
                    <margin :value="form.content_margin"></margin>
                </el-form-item>
                <el-form-item label="内容圆角">
                    <radius :value="form.content_radius"></radius>
                </el-form-item>
                <el-form-item label="内容内边距">
                    <padding :value="form.content_padding"></padding>
                </el-form-item>
                <template v-if="list_theme === '2' && score_panel_on">
                    <el-form-item label="评分区背景">
                        <color-picker v-model="form.score_panel_bg" default-color="rgba(255, 245, 245, 1)"></color-picker>
                    </el-form-item>
                    <el-form-item label="评分数字">
                        <color-text-size-group
                            v-model:color="form.score_num_color"
                            v-model:size="form.score_num_size"
                            default-color="rgba(255, 77, 79, 1)"
                            :type-list="['color', 'size']"
                        ></color-text-size-group>
                    </el-form-item>
                </template>
                <el-form-item :label="line_block ? '整块背景' : '条目背景'">
                    <color-picker v-model="form.item_bg" default-color="rgba(255, 255, 255, 1)"></color-picker>
                </el-form-item>
                <el-form-item v-if="line_block" label="分割线">
                    <color-picker v-model="form.divider_color" default-color="rgba(247, 247, 247, 1)"></color-picker>
                </el-form-item>
                <el-form-item :label="line_block ? '整块圆角' : '条目圆角'">
                    <radius :value="form.item_radius"></radius>
                </el-form-item>
                <el-form-item v-if="list_theme === '5'" label="卡片宽度">
                    <slider v-model="form.slide_width" :min="180" :max="300"></slider>
                </el-form-item>
                <el-form-item label="条目内边距">
                    <padding :value="form.item_padding"></padding>
                </el-form-item>
                <el-form-item v-if="!line_block" label="条目间距">
                    <slider v-model="form.item_gap" :min="0" :max="100"></slider>
                </el-form-item>
                <el-form-item label="头像大小">
                    <slider v-model="form.avatar_size" :min="20" :max="56"></slider>
                </el-form-item>
                <el-form-item label="昵称">
                    <color-text-size-group
                        v-model:color="form.nickname_color"
                        v-model:size="form.nickname_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item label="评分星">
                    <div class="flex-col gap-10 w">
                        <div class="flex-row gap-20 align-c">
                            <span class="size-12 cr-9">选中</span>
                            <color-picker v-model="form.star_active_color"></color-picker>
                        </div>
                        <div class="flex-row gap-20 align-c">
                            <span class="size-12 cr-9">未选</span>
                            <color-picker v-model="form.star_inactive_color"></color-picker>
                        </div>
                        <el-form-item label="大小" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.star_size" :min="8" :max="20"></slider>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item label="评价内容">
                    <color-text-size-group
                        v-model:color="form.content_text_color"
                        v-model:size="form.content_text_size"
                        default-color="rgba(51, 51, 51, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="list_theme === '4'" label="评价时间">
                    <color-text-size-group
                        v-model:color="form.time_color"
                        v-model:size="form.time_size"
                        default-color="rgba(153, 153, 153, 1)"
                        :type-list="['color', 'size']"
                    ></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="review_on" label="底部评价">
                    <div class="flex-col w gap-10">
                        <el-form-item label="颜色" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.action_color" default-color="rgba(153, 153, 153, 1)"></color-picker>
                        </el-form-item>
                        <el-form-item label="字号" :label-width="36" class="mb-0 w form-item-child-label">
                            <slider v-model="form.action_size" :min="10" :max="40"></slider>
                        </el-form-item>
                        <el-form-item label="背景" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-picker v-model="form.review_bg" default-color=""></color-picker>
                        </el-form-item>
                        <el-form-item label="内边距" :label-width="36" class="mb-0 w form-item-child-label">
                            <padding :value="form.review_padding"></padding>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="36" class="mb-0 w form-item-child-label">
                            <radius :value="form.review_radius"></radius>
                        </el-form-item>
                        <el-form-item label="宽度" :label-width="36" class="mb-0 w form-item-child-label">
                            <el-radio-group v-model="form.review_width">
                                <el-radio value="full">整行</el-radio>
                                <el-radio value="auto">自动</el-radio>
                            </el-radio-group>
                        </el-form-item>
                        <el-form-item label="箭头" :label-width="36" class="mb-0 w form-item-child-label">
                            <color-text-size-group
                                v-model:color="form.review_arrow_color"
                                v-model:size="form.review_arrow_size"
                                default-color="rgba(153, 153, 153, 1)"
                                slider-name="大小"
                                :type-list="['color', 'size']"
                            ></color-text-size-group>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item label="图片大小">
                    <slider v-model="form.img_size" :min="40" :max="96"></slider>
                </el-form-item>
                <el-form-item label="图片圆角">
                    <slider v-model="form.img_radius" :min="0" :max="16"></slider>
                </el-form-item>
                <el-form-item label="图片间距">
                    <slider v-model="form.img_gap" :min="2" :max="16"></slider>
                </el-form-item>
                <el-form-item label="更多遮罩">
                    <color-picker v-model="form.more_mask_color" default-color="rgba(0, 0, 0, 0.45)"></color-picker>
                </el-form-item>
                <el-form-item label="更多文字">
                    <color-picker v-model="form.more_text_color" default-color="rgba(255, 255, 255, 1)"></color-picker>
                </el-form-item>
            </card-container>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_styles_update" />
    </div>
</template>
<script setup lang="ts">
import { isEmpty } from 'lodash';
import { old_margin, old_padding, old_radius } from '@/utils/common';
import { normalize_goods_comment_themes, comment_rate_box_defaults, comment_corner_radius } from '@/config/const/goods-detail-comment';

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
    normalize_goods_comment_themes(props.content as Record<string, any>);
}
const header_theme = computed(() => String(props.content?.header_theme ?? '0'));
const rate_box = computed(() => header_theme.value === '0' || header_theme.value === '2');
const rate_text_default = computed(() => (header_theme.value === '2' ? 'rgba(255, 77, 79, 1)' : 'rgba(153, 153, 153, 1)'));
const rate_bg_default = computed(() => (header_theme.value === '2' ? 'rgba(255, 240, 240, 1)' : ''));
const list_theme = computed(() => String(props.content?.list_theme ?? props.content?.theme ?? '0'));
const line_block = computed(() => list_theme.value === '1' || list_theme.value === '4');
const title_bar_show = computed(() => (String(props.content?.title_bar_show ?? '1') === '0' ? '0' : '1'));
const title_bar_type = computed(() => (props.content?.title_bar_type === 'img-icon' ? 'img-icon' : 'line'));
const has_title_bar_icon = computed(() => !isEmpty(props.content?.title_bar_icon));
const score_panel_on = computed(() => String(props.content?.score_panel_show ?? '1') !== '0');
const review_on = computed(() => String(props.content?.review_show ?? '1') !== '0');
const field_show_list = computed(() =>
    Array.isArray(props.content?.field_show) ? props.content.field_show.map(String) : []
);
const field_on = (key: string) => field_show_list.value.includes(key);

if (!Array.isArray(form.content_color_list)) {
    form.content_color_list = [{ color: '', color_percentage: undefined }];
}
if (form.content_direction == null) {
    form.content_direction = '90deg';
}
if (!Array.isArray(form.content_background_img)) {
    form.content_background_img = [];
}
if (form.content_background_img_style == null) {
    form.content_background_img_style = '2';
}
if (form.content_radius == null || typeof form.content_radius !== 'object') {
    const n = Number(form.content_radius);
    form.content_radius = comment_corner_radius(Number.isFinite(n) ? n : 0);
}
if (!form.content_margin || typeof form.content_margin !== 'object') {
    form.content_margin = { ...old_margin };
}
if (!form.content_padding || typeof form.content_padding !== 'object') {
    form.content_padding = {
        ...old_padding,
        padding: 0,
        padding_top: 0,
        padding_bottom: 14,
        padding_left: 0,
        padding_right: 0,
    };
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
if (!Array.isArray(form.header_color_list)) {
    form.header_color_list = form.header_bg
        ? [{ color: form.header_bg, color_percentage: undefined }]
        : [{ color: '', color_percentage: undefined }];
}
if (form.header_bg == null) {
    form.header_bg = '';
}
if (!form.header_radius || typeof form.header_radius !== 'object') {
    form.header_radius = { ...old_radius };
}
if (!form.header_padding || typeof form.header_padding !== 'object') {
    form.header_padding = {
        ...old_padding,
        padding: 0,
        padding_top: 0,
        padding_bottom: 0,
        padding_left: 0,
        padding_right: 0,
    };
}
if (form.title_spacing_unify_ready !== true) {
    if (form.header_padding && typeof form.header_padding === 'object') {
        const hb = Number(form.header_padding.padding_bottom);
        if (hb === 12 || hb === 4) {
            form.header_padding.padding_bottom = 0;
        }
    }
    if (form.content_padding && typeof form.content_padding === 'object') {
        const ct = Number(form.content_padding.padding_top);
        if (ct === 10 || ct === 4) {
            form.content_padding.padding_top = 0;
        }
    }
    if (!Number.isFinite(Number(form.header_gap)) || Number(form.header_gap) === 0) {
        form.header_gap = 8;
    }
    form.title_spacing_unify_ready = true;
}
if (form.title_color == null) {
    form.title_color = 'rgba(51, 51, 51, 1)';
}
if (form.title_size == null) {
    form.title_size = 15;
}
if (form.title_weight == null) {
    form.title_weight = 'bold';
}
if (form.title_bar_color == null) {
    form.title_bar_color = 'rgba(255, 105, 120, 1)';
}
if (form.title_bar_color_end == null) {
    form.title_bar_color_end = 'rgba(255, 176, 192, 1)';
}
if (form.title_bar_size == null) {
    form.title_bar_size = 14;
}
if (form.title_bar_icon_color == null) {
    form.title_bar_icon_color = 'rgba(255, 105, 120, 1)';
}
if (form.count_color == null) {
    form.count_color = 'rgba(153, 153, 153, 1)';
}
if (form.count_size == null) {
    form.count_size = 12;
}
if (form.rate_color == null || (String(props.content?.header_theme ?? '0') === '0' && form.rate_gray_ready !== true && form.rate_color === 'rgba(255, 77, 79, 1)')) {
    form.rate_color = String(props.content?.header_theme ?? '0') === '2' ? 'rgba(255, 77, 79, 1)' : 'rgba(153, 153, 153, 1)';
}
if (String(props.content?.header_theme ?? '0') === '0' && form.rate_gray_ready !== true) {
    if (form.arrow_color == null || form.arrow_color === 'rgba(255, 77, 79, 1)') {
        form.arrow_color = 'rgba(153, 153, 153, 1)';
    }
    form.rate_gray_ready = true;
}
if (form.rate_size == null) {
    form.rate_size = 12;
}
const rate_pink = 'rgba(255, 240, 240, 1)';
const header_now = String(props.content?.header_theme ?? '0');
if ((header_now === '0' || header_now === '2') && form.rate_box_ready !== true) {
    const box = comment_rate_box_defaults(header_now === '2');
    if (!form.rate_radius || typeof form.rate_radius !== 'object') {
        form.rate_radius = box.rate_radius;
    }
    if (!form.rate_padding || typeof form.rate_padding !== 'object') {
        form.rate_padding = box.rate_padding;
    }
    if (header_now === '0' && (form.rate_pill_bg == null || form.rate_pill_bg === rate_pink)) {
        form.rate_pill_bg = '';
    }
    if (header_now === '2' && !form.rate_pill_bg) {
        form.rate_pill_bg = rate_pink;
    }
    form.rate_box_ready = true;
}
if (!form.rate_radius || typeof form.rate_radius !== 'object') {
    form.rate_radius = comment_rate_box_defaults(false).rate_radius;
}
if (!form.rate_padding || typeof form.rate_padding !== 'object') {
    form.rate_padding = comment_rate_box_defaults(false).rate_padding;
}
if (form.rate_pill_bg == null) {
    form.rate_pill_bg = header_now === '2' ? rate_pink : '';
}
if (form.arrow_color == null) {
    form.arrow_color = String(props.content?.header_theme ?? '0') === '2' ? 'rgba(255, 77, 79, 1)' : 'rgba(153, 153, 153, 1)';
}
if (form.arrow_size == null) {
    form.arrow_size = 12;
}
if (!form.common_style || typeof form.common_style !== 'object') {
    form.common_style = {};
}
if (!Array.isArray(form.common_style.color_list)) {
    form.common_style.color_list = [{ color: 'rgba(250, 250, 250, 1)', color_percentage: undefined }];
}
// length===0 表示用户清空，不再回填外层背景
if (form.common_style.direction == null) {
    form.common_style.direction = '90deg';
}
if (!Array.isArray(form.common_style.background_img)) {
    form.common_style.background_img = [];
}
if (form.common_style.background_img_style == null) {
    form.common_style.background_img_style = '0';
}
if (form.header_gap == null) {
    form.header_gap = 8;
}
if (form.item_bg == null) {
    form.item_bg = 'rgba(255, 255, 255, 1)';
}
if (form.item_radius == null || typeof form.item_radius !== 'object') {
    const n = Number(form.item_radius);
    form.item_radius = comment_corner_radius(Number.isFinite(n) ? n : 10);
}
if (form.item_gap == null) {
    form.item_gap = 10;
}
/** 兼容旧版数字内边距 */
if (typeof form.item_padding === 'number') {
    const n = form.item_padding;
    form.item_padding = {
        ...old_padding,
        padding: n,
        padding_top: n,
        padding_bottom: n,
        padding_left: n,
        padding_right: n,
    };
} else if (!form.item_padding || typeof form.item_padding !== 'object') {
    form.item_padding = {
        ...old_padding,
        padding: 12,
        padding_top: 12,
        padding_bottom: 12,
        padding_left: 12,
        padding_right: 12,
    };
}
if (form.slide_width == null) {
    form.slide_width = 260;
}
if (form.divider_color == null || form.divider_color === 'rgba(240, 240, 240, 1)' || form.divider_color === 'rgba(238, 238, 238, 1)') {
    form.divider_color = 'rgba(247, 247, 247, 1)';
}
if (form.score_panel_bg == null) {
    form.score_panel_bg = 'rgba(255, 245, 245, 1)';
}
if (form.score_num_color == null) {
    form.score_num_color = 'rgba(255, 77, 79, 1)';
}
if (form.score_num_size == null) {
    form.score_num_size = 28;
}
if (form.time_color == null) {
    form.time_color = 'rgba(153, 153, 153, 1)';
}
if (form.time_size == null) {
    form.time_size = 11;
}
if (form.action_color == null) {
    form.action_color = 'rgba(153, 153, 153, 1)';
}
if (form.action_size == null) {
    form.action_size = 13;
}
if (form.review_arrow_color == null) {
    form.review_arrow_color = 'rgba(153, 153, 153, 1)';
}
if (form.review_arrow_size == null) {
    form.review_arrow_size = 12;
}
if (form.review_bg == null) {
    form.review_bg = '';
}
if (form.review_width !== 'auto' && form.review_width !== 'full') {
    form.review_width = 'full';
}
if (!form.review_padding || typeof form.review_padding !== 'object') {
    form.review_padding = { ...old_padding };
}
if (!form.review_radius || typeof form.review_radius !== 'object') {
    form.review_radius = comment_corner_radius(0);
}
if (form.nickname_color == null) {
    form.nickname_color = 'rgba(51, 51, 51, 1)';
}
if (form.nickname_size == null) {
    form.nickname_size = 13;
}
if (form.content_text_color == null) {
    form.content_text_color = 'rgba(51, 51, 51, 1)';
}
if (form.content_text_size == null) {
    form.content_text_size = 13;
}
if (form.star_active_color == null) {
    form.star_active_color = 'rgba(255, 77, 79, 1)';
}
if (form.star_inactive_color == null) {
    form.star_inactive_color = 'rgba(220, 220, 220, 1)';
}
if (form.star_size == null) {
    form.star_size = 12;
}
if (form.avatar_size == null) {
    form.avatar_size = 32;
}
if (form.img_size == null) {
    form.img_size = 64;
}
if (form.img_radius == null) {
    form.img_radius = 6;
}
if (form.img_gap == null) {
    form.img_gap = 6;
}
if (form.more_mask_color == null) {
    form.more_mask_color = 'rgba(0, 0, 0, 0.45)';
}
if (form.more_text_color == null) {
    form.more_text_color = 'rgba(255, 255, 255, 1)';
}

const header_bg_event = (arry: color_list[], type: number) => {
    form.header_color_list = arry;
    form.header_direction = type.toString();
};
const content_bg_event = (arry: color_list[], type: number) => {
    form.content_color_list = arry;
    form.content_direction = type.toString();
};
const common_styles_update = (val: Object) => {
    form.common_style = val;
};
</script>
<style lang="scss" scoped>
.styles {
    width: 100%;
    :deep(.form-item-child-label > .el-form-item__label) {
        width: calc(3em + 12px) !important;
        white-space: nowrap;
    }
}
.tips {
    color: #bbb;
    font-size: 11px;
    line-height: 1.5;
}
</style>
