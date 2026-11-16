<template>
    <div class="h">
        <el-form :model="form" label-width="75">
            <card-container>
                <div class="mb-12">选项卡样式</div>
                <el-form-item label="选中装饰">
                    <el-radio-group v-if="data.tabs_theme == '0'" v-model="form.tabs_one_theme">
                        <el-radio value="0">样式一</el-radio>
                        <el-radio value="1">样式二</el-radio>
                    </el-radio-group>
                    <mult-color-picker :value="form.tabs_checked" :type="form.tabs_direction" @update:value="tabs_checked_event"></mult-color-picker>
                </el-form-item>
                <!-- 装饰图标设置 -->
                <template v-if="data.tabs_theme == '3'">
                    <el-form-item v-if="!isEmpty(data.tabs_adorn_icon)" label="装饰图标">
                        <slider v-model="form.tabs_adorn_icon_size"></slider>
                    </el-form-item>
                    <el-form-item v-else label="装饰图片">
                        <div class="flex-col gap-10 w">
                            <el-form-item label="背景" label-width="40">
                                <el-switch v-model="form.is_tabs_adorn_img_background" active-value="1" inactive-value="0" />
                            </el-form-item>
                            <el-form-item label="圆角" label-width="40">
                                <radius :value="form.tabs_adorn_img_radius"></radius>
                            </el-form-item>
                            <el-form-item label="高度" label-width="40">
                                <slider v-model="form.tabs_adorn_img_height" :max="200"></slider>
                            </el-form-item>
                        </div>
                    </el-form-item>
                </template>
                <el-form-item label="选中文字">
                    <color-text-size-group v-model:color="form.tabs_color_checked" v-model:typeface="form.tabs_weight_checked" v-model:size="form.tabs_size_checked" default-color="rgba(51,51,51,1)"></color-text-size-group>
                </el-form-item>
                <el-form-item label="未选文字">
                    <color-text-size-group v-model:color="form.tabs_color" v-model:typeface="form.tabs_weight" v-model:size="form.tabs_size" default-color="rgba(51,51,51,1)"></color-text-size-group>
                </el-form-item>
                <el-form-item label="选中图标">
                    <color-text-size-group v-model:color="form.tabs_icon_color_checked" v-model:size="form.tabs_icon_size_checked" default-color="rgba(51,51,51,1)" slider-name="大小" :type-list="['color', 'size']"  />
                </el-form-item>
                <el-form-item label="未选图标">
                    <color-text-size-group v-model:color="form.tabs_icon_color" v-model:size="form.tabs_icon_size" default-color="rgba(51,51,51,1)" slider-name="大小" :type-list="['color', 'size']" />
                </el-form-item>
                <el-form-item v-if="['4'].includes(data.tabs_theme)" label="标题上图">
                    <div class="flex-col gap-10 w">
                        <el-form-item label="圆角" label-width="40">
                            <radius :value="form.tabs_top_img_radius"></radius>
                        </el-form-item>
                        <el-form-item label="高度" label-width="40">
                            <slider v-model="form.tabs_top_img_height" :max="200"></slider>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item label="图片设置">
                    <div class="flex-col gap-10 w">
                        <template v-if="['2', '4'].includes(data.tabs_theme)">
                            <el-form-item label="背景" label-width="40">
                                <el-switch v-model="form.is_tabs_img_background" active-value="1" inactive-value="0" />
                            </el-form-item>
                        </template>
                        <el-form-item label="圆角" label-width="40">
                            <radius :value="form.tabs_img_radius"></radius>
                        </el-form-item>
                        <el-form-item label="高度" label-width="40">
                            <slider v-model="form.tabs_img_height" :max="200"></slider>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item label="上下间距">
                    <slider v-model="form.tabs_sign_spacing" :min="-50" :max="50"></slider>
                </el-form-item>
                <el-form-item label="左右间距">
                    <slider v-model="form.tabs_spacing" :max="100"></slider>
                </el-form-item>
                <el-form-item label="选项卡背景">
                    <background-common v-model:color_list="form.tabs_bg_color_list" v-model:direction="form.tabs_bg_direction" v-model:img_style="form.tabs_bg_background_img_style" v-model:img="form.tabs_bg_background_img" @mult_color_picker_event="tabs_bg_mult_color_picker_event" />
                </el-form-item>
                <el-form-item label="圆角">
                    <radius :value="form.tabs_radius"></radius>
                </el-form-item>
                <el-form-item label="外间距">
                    <margin :value="form.tabs_margin"></margin>
                </el-form-item>
                <el-form-item label="内边距">
                    <padding :value="form.tabs_padding"></padding>
                </el-form-item>
                <!-- 边框处理 -->
                <border-config v-model:show="form.tabs_content.border_is_show" v-model:color="form.tabs_content.border_color" v-model:style="form.tabs_content.border_style" v-model:size="form.tabs_content.border_size"></border-config>
                <!-- 阴影配置 -->
                <shadow-config v-model="form.tabs_content"></shadow-config>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">内容样式</div>
                <el-form-item label="内容背景">
                    <background-common v-model:color_list="form.ask_color_list" v-model:direction="form.ask_direction" v-model:img_style="form.ask_background_img_style" v-model:img="form.ask_background_img" @mult_color_picker_event="mult_color_picker_event" />
                </el-form-item>
                <el-form-item v-if="is_show('user')" label="用户名">
                    <color-text-size-group v-model:color="form.ask_user_color" v-model:typeface="form.ask_user_typeface" v-model:size="form.ask_user_size" default-color="#333333"></color-text-size-group>
                </el-form-item>
                <el-form-item v-if="is_show('user')" label="头像">
                    <div class="flex-col w gap-10 meta-style-group">
                        <el-form-item label="大小" :label-width="48" class="mb-0 w form-item-child-label">
                            <slider v-model="form.user_avatar_size" :min="20" :max="100"></slider>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="48" class="mb-0 w form-item-child-label">
                            <radius :value="form.user_avatar_radius" :max="200"></radius>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item label="内容">
                    <div class="flex-col w gap-10 meta-style-group">
                        <el-form-item label="上间距" :label-width="48" class="mb-0 w form-item-child-label">
                            <slider v-model="form.title_content_spacing" :min="0" :max="60"></slider>
                        </el-form-item>
                        <el-form-item label="文字" :label-width="48" class="mb-0 w form-item-child-label">
                            <color-text-size-group v-model:color="form.ask_title_color" v-model:typeface="form.ask_title_typeface" v-model:size="form.ask_title_size" default-color="#000000"></color-text-size-group>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item v-if="is_show('topic')" label="话题">
                    <div class="flex-col w gap-10 meta-style-group">
                        <el-form-item label="上间距" :label-width="48" class="mb-0 w form-item-child-label">
                            <slider v-model="form.topic_content_spacing" :min="0" :max="60"></slider>
                        </el-form-item>
                        <el-form-item label="间距" :label-width="48" class="mb-0 w form-item-child-label">
                            <slider v-model="form.topic_spacing" :min="0" :max="40"></slider>
                        </el-form-item>
                        <el-form-item label="文字" :label-width="48" class="mb-0 w form-item-child-label">
                            <color-text-size-group v-model:color="form.ask_topic_color" v-model:typeface="form.ask_topic_typeface" v-model:size="form.ask_topic_size" default-color="#2f86f6"></color-text-size-group>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item v-if="is_show('images')" label="图片">
                    <div class="flex-col w gap-10 meta-style-group">
                        <el-form-item label="上间距" :label-width="48" class="mb-0 w form-item-child-label">
                            <slider v-model="form.images_content_spacing" :min="0" :max="60"></slider>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="48" class="mb-0 w form-item-child-label">
                            <radius :value="form.images_radius" :max="200"></radius>
                        </el-form-item>
                        <el-form-item label="间距" :label-width="48" class="mb-0 w form-item-child-label">
                            <slider v-model="form.images_spacing" :min="0" :max="40"></slider>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item v-if="is_show('video')" label="视频">
                    <div class="flex-col w gap-10 meta-style-group">
                        <el-form-item label="上间距" :label-width="48" class="mb-0 w form-item-child-label">
                            <slider v-model="form.video_content_spacing" :min="0" :max="60"></slider>
                        </el-form-item>
                        <el-form-item label="圆角" :label-width="48" class="mb-0 w form-item-child-label">
                            <radius :value="form.video_radius" :max="200"></radius>
                        </el-form-item>
                    </div>
                </el-form-item>
                <el-form-item label="外间距">
                    <margin :value="form.ask_margin"></margin>
                </el-form-item>
                <el-form-item label="内间距">
                    <padding :value="form.ask_padding"></padding>
                </el-form-item>
                <el-form-item label="内容圆角">
                    <radius :value="form.ask_radius" :max="200"></radius>
                </el-form-item>
                <el-form-item label="列表间距">
                    <slider v-model="form.content_outer_spacing" :max="100"></slider>
                </el-form-item>
                <template v-if="theme == '2'">
                    <el-form-item label="内容高度">
                        <slider v-model="form.content_outer_height" :max="1000"></slider>
                    </el-form-item>
                </template>
                <!-- 边框处理 -->
                <border-config v-model:show="form.border_is_show" v-model:color="form.border_color" v-model:style="form.border_style" v-model:size="form.border_size"></border-config>
                <shadow-config v-model="form"></shadow-config>
            </card-container>
            <template v-if="is_show('goods')">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">商品样式</div>
                    <el-form-item label="容器背景">
                        <color-picker v-model="form.goods_bg_color" default-color="#fafafa"></color-picker>
                    </el-form-item>
                    <el-form-item label="容器内边距">
                        <padding :value="form.goods_padding"></padding>
                    </el-form-item>
                    <el-form-item label="容器圆角">
                        <radius :value="form.goods_radius" :max="200"></radius>
                    </el-form-item>
                    <border-config
                        label="容器边线"
                        :size-max="50"
                        v-model:show="form.goods_border_is_show"
                        v-model:color="form.goods_border_color"
                        v-model:style="form.goods_border_style"
                        v-model:size="form.goods_border_size"
                    ></border-config>
                    <el-form-item label="上间距">
                        <slider v-model="form.goods_content_spacing" :min="0" :max="60"></slider>
                    </el-form-item>
                    <el-form-item label="内部间距">
                        <slider v-model="form.goods_inner_spacing" :min="0" :max="40"></slider>
                    </el-form-item>
                    <el-form-item label="商品标题">
                        <color-text-size-group v-model:color="form.ask_goods_color" v-model:typeface="form.ask_goods_typeface" v-model:size="form.ask_goods_size" default-color="#333333"></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="商品图片">
                        <div class="flex-col w gap-10 meta-style-group">
                            <el-form-item label="大小" :label-width="48" class="mb-0 w form-item-child-label">
                                <slider v-model="form.goods_img_size" :min="20" :max="120"></slider>
                            </el-form-item>
                            <el-form-item label="圆角" :label-width="48" class="mb-0 w form-item-child-label">
                                <radius :value="form.goods_img_radius" :max="200"></radius>
                            </el-form-item>
                        </div>
                    </el-form-item>
                    <el-form-item :label="goods_buy_style_label">
                        <color-text-size-group v-model:color="form.ask_goods_buy_color" v-model:typeface="form.ask_goods_buy_typeface" v-model:size="form.ask_goods_buy_size" default-color="#666666" :type-list="goods_buy_style_type_list" :slider-name="goods_buy_is_image ? '大小' : '字号'"></color-text-size-group>
                    </el-form-item>
                    <el-form-item label="按钮背景">
                        <color-picker v-model="form.ask_goods_buy_bg_color" default-color="#ffffff"></color-picker>
                    </el-form-item>
                    <el-form-item label="按钮内边距">
                        <padding :value="form.ask_goods_buy_padding"></padding>
                    </el-form-item>
                    <el-form-item label="按钮圆角">
                        <radius :value="form.ask_goods_buy_radius" :max="200"></radius>
                    </el-form-item>
                    <border-config
                        label="按钮边线"
                        :size-max="50"
                        v-model:show="form.ask_goods_buy_border_is_show"
                        v-model:color="form.ask_goods_buy_border_color"
                        v-model:style="form.ask_goods_buy_border_style"
                        v-model:size="form.ask_goods_buy_border_size"
                    ></border-config>
                </card-container>
            </template>
            <template v-if="meta_style_visible">
                <div class="divider-line"></div>
                <card-container>
                    <div class="mb-12">操作栏</div>
                    <el-form-item label="上间距">
                        <slider v-model="form.meta_content_spacing" :min="0" :max="60"></slider>
                    </el-form-item>
                    <el-form-item v-if="is_show('like')" label="点赞">
                        <div class="flex-col w gap-10 meta-style-group">
                            <el-form-item :label="meta_label_style_name('like')" :label-width="48" class="mb-0 w form-item-child-label">
                                <color-text-size-group v-model:color="form.ask_like_label_color" v-model:typeface="form.ask_like_label_typeface" v-model:size="form.ask_like_label_size" default-color="#999999" :type-list="meta_label_type_list('like')" :slider-name="meta_label_is_image('like') ? '大小' : '字号'"></color-text-size-group>
                            </el-form-item>
                            <el-form-item label="数字" :label-width="48" class="mb-0 w form-item-child-label">
                                <color-text-size-group v-model:color="form.ask_like_color" v-model:typeface="form.ask_like_typeface" v-model:size="form.ask_like_size" default-color="#999999"></color-text-size-group>
                            </el-form-item>
                        </div>
                    </el-form-item>
                    <el-form-item v-if="is_show('comment')" label="评论">
                        <div class="flex-col w gap-10 meta-style-group">
                            <el-form-item :label="meta_label_style_name('comment')" :label-width="48" class="mb-0 w form-item-child-label">
                                <color-text-size-group v-model:color="form.ask_comment_label_color" v-model:typeface="form.ask_comment_label_typeface" v-model:size="form.ask_comment_label_size" default-color="#999999" :type-list="meta_label_type_list('comment')" :slider-name="meta_label_is_image('comment') ? '大小' : '字号'"></color-text-size-group>
                            </el-form-item>
                            <el-form-item label="数字" :label-width="48" class="mb-0 w form-item-child-label">
                                <color-text-size-group v-model:color="form.ask_comment_color" v-model:typeface="form.ask_comment_typeface" v-model:size="form.ask_comment_size" default-color="#999999"></color-text-size-group>
                            </el-form-item>
                        </div>
                    </el-form-item>
                    <el-form-item v-if="is_show('page_view')" label="浏览">
                        <div class="flex-col w gap-10 meta-style-group">
                            <el-form-item :label="meta_label_style_name('page_view')" :label-width="48" class="mb-0 w form-item-child-label">
                                <color-text-size-group v-model:color="form.ask_page_view_label_color" v-model:typeface="form.ask_page_view_label_typeface" v-model:size="form.ask_page_view_label_size" default-color="#999999" :type-list="meta_label_type_list('page_view')" :slider-name="meta_label_is_image('page_view') ? '大小' : '字号'"></color-text-size-group>
                            </el-form-item>
                            <el-form-item label="数字" :label-width="48" class="mb-0 w form-item-child-label">
                                <color-text-size-group v-model:color="form.ask_page_view_color" v-model:typeface="form.ask_page_view_typeface" v-model:size="form.ask_page_view_size" default-color="#999999"></color-text-size-group>
                            </el-form-item>
                        </div>
                    </el-form-item>
                    <el-form-item v-if="is_show('detail')" label="详情">
                        <div class="flex-col w gap-10 meta-style-group">
                            <el-form-item :label="meta_label_style_name('detail')" :label-width="48" class="mb-0 w form-item-child-label">
                                <color-text-size-group v-model:color="form.ask_detail_label_color" v-model:typeface="form.ask_detail_label_typeface" v-model:size="form.ask_detail_label_size" default-color="#999999" :type-list="meta_label_type_list('detail')" :slider-name="meta_label_is_image('detail') ? '大小' : '字号'"></color-text-size-group>
                            </el-form-item>
                        </div>
                    </el-form-item>
                    <el-form-item v-if="is_show('time_text')" label="时间文本">
                        <color-text-size-group v-model:color="form.ask_time_text_color" v-model:typeface="form.ask_time_text_typeface" v-model:size="form.ask_time_text_size" default-color="#999999"></color-text-size-group>
                    </el-form-item>
                    <el-form-item v-if="is_show('time')" label="日期时间">
                        <color-text-size-group v-model:color="form.ask_time_color" v-model:typeface="form.ask_time_typeface" v-model:size="form.ask_time_size" default-color="#999999"></color-text-size-group>
                    </el-form-item>
                </card-container>
            </template>
            <template v-if="theme == '2'">
                <div class="divider-line"></div>
                <card-container class="card-container">
                    <div class="mb-12">轮播设置</div>
                    <el-form-item label="自动轮播">
                        <el-switch v-model="form.is_roll" active-value="1" inactive-value="0" />
                    </el-form-item>
                    <template v-if="form.is_roll == '1'">
                        <el-form-item label="间隔时间">
                            <slider v-model="form.interval_time" :min="1" :max="100"></slider>
                        </el-form-item>
                    </template>
                    <el-form-item label="滚动方式">
                        <el-radio-group v-model="form.rolling_fashion">
                            <el-radio value="translation">平移</el-radio>
                            <el-radio value="cut-screen">切屏</el-radio>
                        </el-radio-group>
                    </el-form-item>
                </card-container>
            </template>
        </el-form>
        <div class="divider-line"></div>
        <common-styles :value="form.common_style" @update:value="common_style_update" />
    </div>
</template>
<script setup lang="ts">
import { isEmpty } from 'lodash'
import { fill_corner_radius, old_padding } from '@/utils/common';
/**
 * @description: 微社区选项卡（样式）
 */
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
const state = reactive({
    form: props.value,
    data: props.content,
});
const { form, data } = toRefs(state);
const theme = computed(() => data.value.theme);
const is_show = (key: string) => {
    return Array.isArray(data.value.is_show) && data.value.is_show.includes(key);
};
const meta_style_visible = computed(() => {
    return is_show('like') || is_show('comment') || is_show('page_view') || is_show('detail') || is_show('time_text') || is_show('time');
});
const ensure_label_style = (key: string) => {
    const color_key = `ask_${key}_label_color`;
    const typeface_key = `ask_${key}_label_typeface`;
    const size_key = `ask_${key}_label_size`;
    if (!form.value[color_key]) {
        form.value[color_key] = form.value[`ask_${key}_color`] || '#999';
    }
    if (!form.value[typeface_key]) {
        form.value[typeface_key] = form.value[`ask_${key}_typeface`] || '400';
    }
    if (form.value[size_key] == null || form.value[size_key] === undefined) {
        form.value[size_key] = form.value[`ask_${key}_size`] || 11;
    }
};
ensure_label_style('like');
ensure_label_style('comment');
ensure_label_style('page_view');
ensure_label_style('detail');
if (!form.value.ask_user_color) form.value.ask_user_color = '#333';
if (!form.value.ask_user_typeface || form.value.ask_user_typeface === 'bold') form.value.ask_user_typeface = '400';
if (form.value.ask_user_size == null) form.value.ask_user_size = 14;
if (form.value.user_avatar_size == null) form.value.user_avatar_size = 36;
fill_corner_radius(form.value, 'user_avatar_radius', 100);
if (form.value.title_content_spacing == null) form.value.title_content_spacing = 10;
if (!form.value.ask_topic_color) form.value.ask_topic_color = '#2f86f6';
if (!form.value.ask_topic_typeface) form.value.ask_topic_typeface = '400';
if (form.value.ask_topic_size == null) form.value.ask_topic_size = 12;
if (form.value.topic_content_spacing == null) form.value.topic_content_spacing = 10;
if (form.value.topic_spacing == null) form.value.topic_spacing = 8;
if (form.value.images_content_spacing == null) form.value.images_content_spacing = 10;
fill_corner_radius(form.value, 'images_radius', 4);
if (form.value.images_spacing == null) form.value.images_spacing = 6;
if (form.value.video_content_spacing == null) form.value.video_content_spacing = 10;
fill_corner_radius(form.value, 'video_radius', 6);
if (form.value.goods_bg_color == null) form.value.goods_bg_color = '#fafafa';
if (!form.value.goods_padding || typeof form.value.goods_padding !== 'object') {
    form.value.goods_padding = {
        ...old_padding,
        padding: 8,
        padding_top: 8,
        padding_bottom: 8,
        padding_left: 8,
        padding_right: 8,
    };
}
fill_corner_radius(form.value, 'goods_radius', 6);
if (form.value.goods_border_is_show == null || form.value.goods_border_is_show === '') {
    form.value.goods_border_is_show = '1';
}
if (!form.value.goods_border_color) form.value.goods_border_color = '#eeeeee';
if (!form.value.goods_border_style) form.value.goods_border_style = 'solid';
if (!form.value.goods_border_size || typeof form.value.goods_border_size !== 'object') {
    form.value.goods_border_size = {
        padding: 1,
        padding_top: 1,
        padding_right: 1,
        padding_bottom: 1,
        padding_left: 1,
    };
}
if (form.value.goods_content_spacing == null) form.value.goods_content_spacing = 10;
if (form.value.meta_content_spacing == null) form.value.meta_content_spacing = 10;
if (form.value.goods_inner_spacing == null) form.value.goods_inner_spacing = 10;
if (!form.value.ask_goods_color) form.value.ask_goods_color = '#333';
if (!form.value.ask_goods_typeface) form.value.ask_goods_typeface = '400';
if (form.value.ask_goods_size == null) form.value.ask_goods_size = 12;
if (form.value.goods_img_size == null) form.value.goods_img_size = 32;
fill_corner_radius(form.value, 'goods_img_radius', 4);
if (!form.value.ask_goods_buy_color) form.value.ask_goods_buy_color = '#666';
if (!form.value.ask_goods_buy_typeface) form.value.ask_goods_buy_typeface = '400';
if (form.value.ask_goods_buy_size == null) form.value.ask_goods_buy_size = 11;
if (!form.value.ask_goods_buy_bg_color) form.value.ask_goods_buy_bg_color = '#ffffff';
if (!form.value.ask_goods_buy_padding || typeof form.value.ask_goods_buy_padding !== 'object') {
    form.value.ask_goods_buy_padding = {
        ...old_padding,
        padding: 4,
        padding_top: 2,
        padding_bottom: 2,
        padding_left: 8,
        padding_right: 8,
    };
}
fill_corner_radius(form.value, 'ask_goods_buy_radius', 100);
if (form.value.ask_goods_buy_border_is_show == null || form.value.ask_goods_buy_border_is_show === '') {
    form.value.ask_goods_buy_border_is_show = '1';
}
if (!form.value.ask_goods_buy_border_color) form.value.ask_goods_buy_border_color = '#dddddd';
if (!form.value.ask_goods_buy_border_style) form.value.ask_goods_buy_border_style = 'solid';
if (!form.value.ask_goods_buy_border_size || typeof form.value.ask_goods_buy_border_size !== 'object') {
    form.value.ask_goods_buy_border_size = {
        padding: 1,
        padding_top: 1,
        padding_right: 1,
        padding_bottom: 1,
        padding_left: 1,
    };
}
const goods_buy_label_type = computed(() => data.value.goods_buy_label_type || 'text');
const goods_buy_is_image = computed(() => {
    if (goods_buy_label_type.value !== 'icon') {
        return false;
    }
    const img = data.value.goods_buy_label_img;
    return Array.isArray(img) && !!img[0]?.url;
});
const goods_buy_style_type_list = computed(() => {
    if (goods_buy_is_image.value) {
        return ['size'];
    }
    if (goods_buy_label_type.value === 'icon') {
        return ['color', 'size'];
    }
    return ['color', 'typeface', 'size'];
});
const goods_buy_style_label = computed(() => {
    if (goods_buy_label_type.value !== 'icon') {
        return '按钮文字';
    }
    return goods_buy_is_image.value ? '按钮图片' : '按钮图标';
});
const meta_label_is_image = (key: string) => {
    const type = data.value[`${key}_label_type`] || data.value[`ask_${key}_label_type`] || 'text';
    if (type !== 'icon') {
        return false;
    }
    const img = data.value[`${key}_label_img`] || data.value[`ask_${key}_label_img`];
    return Array.isArray(img) && !!img[0]?.url;
};
const meta_label_type_list = (key: string) => {
    if (meta_label_is_image(key)) {
        return ['size'];
    }
    const type = data.value[`${key}_label_type`] || data.value[`ask_${key}_label_type`] || 'text';
    if (type === 'icon') {
        return ['color', 'size'];
    }
    return ['color', 'typeface', 'size'];
};
const meta_label_style_name = (key: string) => {
    const type = data.value[`${key}_label_type`] || data.value[`ask_${key}_label_type`] || 'text';
    if (type !== 'icon') {
        return '文字';
    }
    return meta_label_is_image(key) ? '图片' : '图标';
};
// 选项卡背景渐变设置
const tabs_bg_mult_color_picker_event = (arry: color_list[], type: number) => {
    form.value.tabs_bg_color_list = arry;
    form.value.tabs_bg_direction = type.toString();
};
const tabs_checked_event = (arry: string[], type: number) => {
    form.value.tabs_checked = arry;
    form.value.tabs_direction = type.toString();
};
// 多商户背景渐变设置
const mult_color_picker_event = (arry: color_list[], type: number) => {
    form.value.ask_color_list = arry;
    form.value.ask_direction = type.toString();
};
const common_style_update = (value: any) => {
    form.value.common_style = value;
};
</script>
<style lang="scss" scoped>
:deep(.el-tabs.content-tabs) {
    .el-tabs__content {
        padding: 1rem 3rem;
    }
}
.meta-style-group {
    :deep(.form-item-child-label > .el-form-item__label) {
        justify-content: flex-start;
    }
}
</style>
