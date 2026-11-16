<template>
    <div class="content">
        <el-form :model="form" label-width="75" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">展示设置</div>
                <el-form-item label="布局展示">
                    <el-radio-group v-model="form.theme">
                        <el-radio v-for="item in base_list.theme_list" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.theme == '2'" label="轮播列数">
                    <el-radio-group v-model="form.carousel_col">
                        <el-radio :value="1">单列展示</el-radio>
                        <el-radio :value="2">两列展示</el-radio>
                        <el-radio :value="3">三列展示</el-radio>
                        <el-radio :value="4">四列展示</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="card-container-br">
                <div class="mb-12">微社区设置</div>
                <!-- 数据筛选组件, 根据数据源类型显示不同的筛选组件 -->
                <data-filter type="plugins_sns" :value="form" :list="form.data_list" :base-list="base_list" @add="add" @data_list_replace="data_list_replace" @data_list_remove="data_list_remove" @data_list_sort="data_list_sort"></data-filter>
            </card-container>
            <div class="divider-line"></div>
            <card-container>
                <div class="mb-12">列表设置</div>
                <el-form-item label="是否显示">
                    <el-checkbox-group v-model="form.is_show">
                        <el-checkbox v-for="item in show_list_filtered" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                    <div class="tips">图片默认一行三张铺满，视频独立一行；显示项均可单独开关</div>
                </el-form-item>
                <el-form-item v-if="form.is_show.includes('images')" label="图片每行">
                    <slider v-model="form.images_col" :min="1" :max="20"></slider>
                </el-form-item>
                <el-form-item v-if="form.is_show.includes('images')" label="图片尺寸">
                    <div class="w meta-label-block">
                        <el-radio-group v-model="form.images_size_type">
                            <el-radio value="ratio">宽度比例</el-radio>
                            <el-radio value="height">固定高度</el-radio>
                        </el-radio-group>
                        <slider v-if="form.images_size_type === 'height'" v-model="form.images_height" class="mt-10" :min="40" :max="600"></slider>
                        <slider v-else v-model="form.images_width_ratio" class="mt-10" :min="10" :max="100"></slider>
                    </div>
                </el-form-item>
                <el-form-item v-if="form.is_show.includes('video')" label="视频尺寸">
                    <div class="w meta-label-block">
                        <el-radio-group v-model="form.video_size_type">
                            <el-radio value="ratio">宽度比例</el-radio>
                            <el-radio value="height">固定高度</el-radio>
                        </el-radio-group>
                        <slider v-if="form.video_size_type === 'height'" v-model="form.video_height" class="mt-10" :min="40" :max="600"></slider>
                        <slider v-else v-model="form.video_width_ratio" class="mt-10" :min="10" :max="100"></slider>
                    </div>
                </el-form-item>
                <el-form-item v-if="form.is_show.includes('goods')" label="查看商品">
                    <div class="w meta-label-block">
                        <el-radio-group v-model="form.goods_buy_label_type" @change="(v) => on_goods_buy_label_type_change(v)">
                            <el-radio value="text">文字</el-radio>
                            <el-radio value="icon">图标</el-radio>
                        </el-radio-group>
                        <el-input v-if="form.goods_buy_label_type !== 'icon'" v-model="form.goods_buy_label_text" class="mt-10" placeholder="请输入文字，默认：查看商品" clearable maxlength="12"></el-input>
                        <upload v-else class="mt-10" v-model="form.goods_buy_label_img" v-model:icon-value="form.goods_buy_label_icon" is-icon :limit="1" size="50"></upload>
                    </div>
                </el-form-item>
                <el-form-item v-if="form.is_show.includes('like')" label="点赞数">
                    <div class="w meta-label-block">
                        <el-radio-group v-model="form.like_label_type" @change="(v) => on_label_type_change('like', v)">
                            <el-radio value="text">文字</el-radio>
                            <el-radio value="icon">图标</el-radio>
                        </el-radio-group>
                        <el-input v-if="form.like_label_type !== 'icon'" v-model="form.like_label_text" class="mt-10" placeholder="请输入文字，如：赞" clearable maxlength="8"></el-input>
                        <upload v-else class="mt-10" v-model="form.like_label_img" v-model:icon-value="form.like_label_icon" is-icon :limit="1" size="50"></upload>
                        <el-radio-group v-model="form.like_label_position" class="mt-10">
                            <el-radio value="0">数字在左</el-radio>
                            <el-radio value="1">数字在右</el-radio>
                        </el-radio-group>
                    </div>
                </el-form-item>
                <el-form-item v-if="form.is_show.includes('comment')" label="评论数">
                    <div class="w meta-label-block">
                        <el-radio-group v-model="form.comment_label_type" @change="(v) => on_label_type_change('comment', v)">
                            <el-radio value="text">文字</el-radio>
                            <el-radio value="icon">图标</el-radio>
                        </el-radio-group>
                        <el-input v-if="form.comment_label_type !== 'icon'" v-model="form.comment_label_text" class="mt-10" placeholder="请输入文字，如：评论" clearable maxlength="8"></el-input>
                        <upload v-else class="mt-10" v-model="form.comment_label_img" v-model:icon-value="form.comment_label_icon" is-icon :limit="1" size="50"></upload>
                        <el-radio-group v-model="form.comment_label_position" class="mt-10">
                            <el-radio value="0">数字在左</el-radio>
                            <el-radio value="1">数字在右</el-radio>
                        </el-radio-group>
                    </div>
                </el-form-item>
                <el-form-item v-if="form.is_show.includes('page_view')" label="浏览量">
                    <div class="w meta-label-block">
                        <el-radio-group v-model="form.page_view_label_type" @change="(v) => on_label_type_change('page_view', v)">
                            <el-radio value="text">文字</el-radio>
                            <el-radio value="icon">图标</el-radio>
                        </el-radio-group>
                        <el-input v-if="form.page_view_label_type !== 'icon'" v-model="form.page_view_label_text" class="mt-10" placeholder="请输入文字，如：浏览" clearable maxlength="8"></el-input>
                        <upload v-else class="mt-10" v-model="form.page_view_label_img" v-model:icon-value="form.page_view_label_icon" is-icon :limit="1" size="50"></upload>
                        <el-radio-group v-model="form.page_view_label_position" class="mt-10">
                            <el-radio value="0">数字在左</el-radio>
                            <el-radio value="1">数字在右</el-radio>
                        </el-radio-group>
                    </div>
                </el-form-item>
                <el-form-item v-if="form.is_show.includes('detail')" label="详情">
                    <div class="w meta-label-block">
                        <el-radio-group v-model="form.detail_label_type" @change="(v) => on_label_type_change('detail', v)">
                            <el-radio value="text">文字</el-radio>
                            <el-radio value="icon">图标</el-radio>
                        </el-radio-group>
                        <el-input v-if="form.detail_label_type !== 'icon'" v-model="form.detail_label_text" class="mt-10" placeholder="请输入文字，默认：详情" clearable maxlength="8"></el-input>
                        <upload v-else class="mt-10" v-model="form.detail_label_img" v-model:icon-value="form.detail_label_icon" is-icon :limit="1" size="50"></upload>
                    </div>
                </el-form-item>
                <el-form-item label="内容显示">
                    <el-radio-group v-model="form.title_display_method">
                        <el-radio v-for="item in base_list.display_method" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item> 
            </card-container>
        </el-form>
        <url-value-dialog v-model:dialog-visible="url_value_dialog_visible" :type="['plugins_sns']" :multiple="url_value_multiple_bool" @update:model-value="url_value_dialog_call_back"></url-value-dialog>
    </div>
</template>
<script setup lang="ts">
import { get_math } from '@/utils';
import { commonStore } from '@/store';
const common_store = commonStore();
interface form {
    theme: string;
    data_list: any[];
    content_top: any;
    is_show: string[];
    images_col: number;
    carousel_col: number;
}
/**
 * @description 博客列表（内容）
 * @param value{Object} 传过来的数据，用于数据渲染
 * @param styles{Object} 样式
 */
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
// 默认值
const state = reactive({
    form: props.value,
    data: props.styles,
});
// 如果需要解构，确保使用toRefs
const { form, data } = toRefs(state);
const base_list = reactive({
    theme_list: [
        { name: '单列展示', value: '0', width: 50, height: 50 },
        { name: '两列展示（纵向）', value: '1', width:180, height: 180 },
        { name: '左右滑动展示', value: '2', width:0, height: 0 },
    ],
    data_type_list: [
        { name: '指定动态', value: '0' },
        { name: '筛选动态', value: '1' },
    ],
    show_list: [
        { name: '用户信息', value: 'user' },
        { name: '图片', value: 'images' },
        { name: '视频', value: 'video' },
        { name: '话题', value: 'topic' },
        { name: '关联商品', value: 'goods' },
        { name: '点赞数', value: 'like' },
        { name: '评论数', value: 'comment' },
        { name: '浏览量', value: 'page_view' },
        { name: '详情', value: 'detail' },
        { name: '时间文本', value: 'time_text' },
        { name: '日期时间', value: 'time' },
    ],
    filter_list: [
        { name: '全部', value: '' },
        { name: '否', value: '0' },
        { name: '是', value: '1' },
    ],
    display_method: [
        { name: '自动', value: '0' },
        { name: '一行', value: '1' },
        { name: '两行', value: '2' },
    ],
});
// 兼容旧数据：theme=3 / style_type / cover
if (form.value.theme == '3') {
    form.value.theme = '0';
}
if (!['0', '1', '2'].includes(form.value.theme)) {
    form.value.theme = '0';
}
if (Array.isArray(form.value.is_show) && form.value.is_show.includes('cover')) {
    form.value.is_show = form.value.is_show.filter((v: string) => v !== 'cover');
    if (!form.value.is_show.includes('images')) {
        form.value.is_show.push('images');
    }
}
if (Array.isArray(form.value.is_show) && form.value.is_show.includes('ranking')) {
    form.value.is_show = form.value.is_show.filter((v: string) => v !== 'ranking');
}
{
    const col = Number(form.value.images_col);
    if (!Number.isFinite(col) || col < 1 || col > 20) {
        form.value.images_col = 3;
    } else {
        form.value.images_col = Math.floor(col);
    }
}
// 尺寸配置优先读内容，兼容旧数据写在样式里的情况；旧默认高度 200/180 统一改为 80
{
    const style = data.value || {};
    const pick_height = (cur: any, from_style: any) => {
        if (cur != null) return Number(cur) === 200 || Number(cur) === 180 ? 80 : cur;
        if (from_style == null || Number(from_style) === 200 || Number(from_style) === 180) return 80;
        return from_style;
    };
    if (!form.value.images_size_type) form.value.images_size_type = style.images_size_type || 'ratio';
    form.value.images_height = pick_height(form.value.images_height, style.images_height);
    if (form.value.images_width_ratio == null) form.value.images_width_ratio = style.images_width_ratio ?? 100;
    if (!form.value.video_size_type) form.value.video_size_type = style.video_size_type || 'ratio';
    form.value.video_height = pick_height(form.value.video_height, style.video_height);
    if (form.value.video_width_ratio == null) form.value.video_width_ratio = style.video_width_ratio ?? 50;
}
const show_list_filtered = computed(() => {
    return base_list.show_list.filter((item: any) => {
        if (item.layout && !item.layout.includes(form.value.theme || '0')) {
            return false;
        }
        return true;
    });
});
const ensure_content_meta_label = (key: string, text: string) => {
    const type_key = `${key}_label_type`;
    const text_key = `${key}_label_text`;
    const icon_key = `${key}_label_icon`;
    const img_key = `${key}_label_img`;
    const pos_key = `${key}_label_position`;
    // 兼容旧数据：样式里配置过的标签迁移到列表设置
    if (!form.value[type_key] && data.value[`ask_${key}_label_type`]) {
        form.value[type_key] = data.value[`ask_${key}_label_type`];
        form.value[text_key] = data.value[`ask_${key}_label_text`];
        form.value[icon_key] = data.value[`ask_${key}_label_icon`];
        form.value[img_key] = data.value[`ask_${key}_label_img`];
        form.value[pos_key] = data.value[`ask_${key}_label_position`];
    }
    if (!form.value[type_key]) {
        form.value[type_key] = 'text';
    }
    if (form.value[text_key] == null || form.value[text_key] === undefined || form.value[text_key] === '') {
        form.value[text_key] = text;
    }
    if (key === 'comment' && form.value[text_key] === '评') {
        form.value[text_key] = '评论';
    }
    if (form.value[icon_key] == null) {
        form.value[icon_key] = '';
    }
    if (!Array.isArray(form.value[img_key])) {
        form.value[img_key] = [];
    }
    if (!form.value[pos_key]) {
        form.value[pos_key] = '0';
    }
};
ensure_content_meta_label('like', '赞');
ensure_content_meta_label('comment', '评论');
ensure_content_meta_label('page_view', '浏览');
if (!form.value.detail_label_type) {
    form.value.detail_label_type = 'icon';
}
ensure_content_meta_label('detail', '详情');
if (!form.value.detail_label_icon) {
    form.value.detail_label_icon = 'detail';
}
if (!form.value.goods_buy_label_type) {
    form.value.goods_buy_label_type = 'text';
}
if (form.value.goods_buy_label_text == null || form.value.goods_buy_label_text === undefined || form.value.goods_buy_label_text === '') {
    form.value.goods_buy_label_text = '查看商品';
}
if (form.value.goods_buy_label_icon == null || form.value.goods_buy_label_icon === '' || form.value.goods_buy_label_icon === 'shop-o' || form.value.goods_buy_label_icon === 'shop') {
    form.value.goods_buy_label_icon = form.value.goods_buy_label_type === 'icon' ? 'admin-goods' : '';
}
if (!Array.isArray(form.value.goods_buy_label_img)) {
    form.value.goods_buy_label_img = [];
}
const default_meta_icons: Record<string, string> = {
    like: 'givealike-o',
    comment: 'message-o',
    page_view: 'eye',
    detail: 'detail',
};
if (form.value.comment_label_icon === 'comment') {
    form.value.comment_label_icon = 'message-o';
}
const on_label_type_change = (key: string, type: string | number | boolean | undefined) => {
    if (type !== 'icon') {
        return;
    }
    const img = form.value[`${key}_label_img`];
    const has_img = Array.isArray(img) && !!img[0]?.url;
    const has_icon = !!form.value[`${key}_label_icon`];
    if (!has_img && !has_icon) {
        form.value[`${key}_label_icon`] = default_meta_icons[key] || '';
    }
};
const on_goods_buy_label_type_change = (type: string | number | boolean | undefined) => {
    if (type !== 'icon') {
        if (!form.value.goods_buy_label_text) {
            form.value.goods_buy_label_text = '查看商品';
        }
        return;
    }
    const img = form.value.goods_buy_label_img;
    const has_img = Array.isArray(img) && !!img[0]?.url;
    const has_icon = !!form.value.goods_buy_label_icon;
    if (!has_img && !has_icon) {
        form.value.goods_buy_label_icon = 'admin-goods';
    }
};

// 移除
const data_list_remove = (index: number) => {
    form.value.data_list.splice(index, 1);
};
const url_value_multiple_bool = ref(true);
const data_list_replace_index = ref(0);
// 开启关闭链接
const url_value_dialog_visible = ref(false);
// 替换
const data_list_replace = (index: number) => {
    data_list_replace_index.value = index;
    url_value_multiple_bool.value = false;
    url_value_dialog_visible.value = true;
};
// 拖动排序
const data_list_sort = (item: any) => {
    form.value.data_list = item;
};
//  新增
const add = () => {
    url_value_multiple_bool.value = true;
    url_value_dialog_visible.value = true;
};
const url_value_dialog_call_back = (item: any[]) => {
    if (url_value_multiple_bool.value) {
        item.forEach((child: any) => {
            form.value.data_list.push({
                id: get_math(),
                new_title: '',
                new_cover: [],
                data: child,
            });
        });
    } else {
        form.value.data_list[data_list_replace_index.value] = {
            id: get_math(),
            new_title: '',
            new_cover: form.value.data_list[data_list_replace_index.value]?.new_cover || [],
            data: item[0],
        };
    }
};
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.img {
    width: 4rem;
    height: 4rem;
}
.number-show {
    :deep(.el-input__wrapper .el-input__inner) {
        text-align: left;
    }
}
.tips {
    color: #bbb;
    font-size: 11px;
    line-height: 1.5;
    margin-top: 6px;
}
.meta-label-block {
    :deep(.el-radio-group) {
        display: flex;
        flex-wrap: wrap;
    }
}
</style>
