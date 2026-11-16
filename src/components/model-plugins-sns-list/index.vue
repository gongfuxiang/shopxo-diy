<template>
    <div class="oh" :style="style_container">
        <div :style="style_img_container">
            <div :class="outer_class" :style="onter_style">
                <template v-if="!['2'].includes(theme)">
                    <div v-for="(item, index) in list" :key="index" class="re oh sns-feed-card" :class="layout_type" :style="layout_style">
                        <div class="oh w flex-col gap-10" :style="layout_img_style">
                            <div v-if="is_show('user')" class="sns-feed-user flex-row align-c gap-10">
                                <image-empty class="sns-feed-avatar" :style="avatar_style" :model-value="user_avatar(item)"></image-empty>
                                <div class="sns-feed-user-name" :style="trends_config('user')">{{ user_name(item) }}</div>
                            </div>
                            <div :class="get_title_line" :style="title_box_style">{{ item.content || item.title }}</div>
                            <div v-if="is_show('topic') && topic_list(item).length" class="sns-feed-topics flex-row flex-wrap" :style="topic_box_style">
                                <span v-for="(topic, ti) in topic_list(item)" :key="ti" class="sns-feed-topic" :style="trends_config('topic')">#{{ topic }}</span>
                            </div>
                            <div v-if="is_show('images') && (image_list(item).length || show_image_placeholder(item))" class="sns-feed-media" :style="images_grid_style">
                                <image-empty v-for="(img, ii) in image_preview_list(item)" :key="'img-' + ii" class="sns-feed-media-item" :style="images_item_style" :model-value="img"></image-empty>
                            </div>
                            <div v-if="is_show('video') && (item.video_url || show_video_placeholder(item))" class="sns-feed-video" :style="video_style">
                                <video v-if="item.video_url" class="sns-feed-video-el" :src="item.video_url" preload="metadata" muted playsinline></video>
                                <div v-else class="sns-feed-video-placeholder"></div>
                                <div class="sns-feed-video-mask">
                                    <div class="sns-feed-video-play">▶</div>
                                    <div class="sns-feed-video-time">{{ item.video_duration || '00:00' }}</div>
                                </div>
                            </div>
                            <div v-if="is_show('goods') && goods_info(item)" class="sns-feed-goods flex-row align-c" :style="goods_box_style">
                                <el-image v-if="goods_info(item).images" class="sns-feed-goods-cover" :style="goods_img_style" :src="goods_info(item).images" fit="cover"></el-image>
                                <div class="sns-feed-goods-title flex-1 text-line-1" :style="trends_config('goods')">{{ goods_info(item).title }}</div>
                                <div class="sns-feed-goods-buy flex-row align-c jc-c" :style="goods_buy_style">
                                    <template v-if="goods_buy_is_text">{{ goods_buy_label_text }}</template>
                                    <el-image v-else-if="goods_buy_label_img" class="sns-feed-goods-buy-icon" :style="goods_buy_icon_box" :src="goods_buy_label_img" fit="contain"></el-image>
                                    <icon v-else-if="goods_buy_label_icon" :name="goods_buy_label_icon" :size="goods_buy_icon_size" :color="goods_buy_icon_color"></icon>
                                    <template v-else>{{ goods_buy_label_text }}</template>
                                </div>
                            </div>
                            <div v-if="meta_visible" class="sns-feed-meta flex-row flex-wrap align-c gap-10" :style="meta_box_style">
                                <span v-for="m in meta_items(item)" :key="m.key" class="sns-meta-item flex-row align-c">
                                    <template v-if="meta_number_left(m.key)">
                                        <span :style="meta_number_style(m.key)">{{ m.count }}</span>
                                        <span v-if="meta_is_text(m.key)" :style="meta_label_style(m.key)">{{ meta_label_text(m.key) }}</span>
                                        <el-image v-else-if="meta_label_img(m.key)" class="sns-meta-icon" :style="meta_label_icon_box(m.key)" :src="meta_label_img(m.key)" fit="contain"></el-image>
                                        <icon v-else-if="meta_label_icon(m.key)" :name="meta_label_icon(m.key)" :size="meta_icon_size(m.key)" :color="meta_icon_color(m.key)"></icon>
                                    </template>
                                    <template v-else>
                                        <span v-if="meta_is_text(m.key)" :style="meta_label_style(m.key)">{{ meta_label_text(m.key) }}</span>
                                        <el-image v-else-if="meta_label_img(m.key)" class="sns-meta-icon" :style="meta_label_icon_box(m.key)" :src="meta_label_img(m.key)" fit="contain"></el-image>
                                        <icon v-else-if="meta_label_icon(m.key)" :name="meta_label_icon(m.key)" :size="meta_icon_size(m.key)" :color="meta_icon_color(m.key)"></icon>
                                        <span :style="meta_number_style(m.key)">{{ m.count }}</span>
                                    </template>
                                </span>
                                <span v-if="is_show('detail')" class="sns-meta-item flex-row align-c">
                                    <span v-if="meta_is_text('detail')" :style="meta_label_style('detail')">{{ meta_label_text('detail') }}</span>
                                    <el-image v-else-if="meta_label_img('detail')" class="sns-meta-icon" :style="meta_label_icon_box('detail')" :src="meta_label_img('detail')" fit="contain"></el-image>
                                    <icon v-else-if="meta_label_icon('detail')" :name="meta_label_icon('detail')" :size="meta_icon_size('detail')" :color="meta_icon_color('detail')"></icon>
                                    <icon v-else name="detail" :size="meta_icon_size('detail')" :color="meta_icon_color('detail')"></icon>
                                </span>
                                <span v-if="is_show('time_text')" class="sns-feed-time" :style="trends_config('time_text')">{{ item.add_time_text || item.add_time_date }}</span>
                                <span v-if="is_show('time')" class="sns-feed-time" :style="trends_config('time')">{{ item.add_time_date }}</span>
                            </div>
                        </div>
                    </div>
                </template>
                <template v-else>
                    <swiper :key="carouselKey" class="w flex" direction="horizontal" :loop="true" :autoplay="autoplay" :slides-per-view="form.carousel_col" :slides-per-group="slides_per_group" :allow-touch-move="false" :space-between="content_outer_spacing" :pause-on-mouse-enter="true" :modules="modules">
                        <swiper-slide v-for="(item, index) in list" :key="index">
                            <div class="sns-feed-card" :class="layout_type" :style="layout_style">
                                <div class="oh w h flex-col gap-10" :style="layout_img_style">
                                    <div v-if="is_show('user')" class="sns-feed-user flex-row align-c gap-10">
                                        <image-empty class="sns-feed-avatar" :style="avatar_style" :model-value="user_avatar(item)"></image-empty>
                                        <div class="sns-feed-user-name" :style="trends_config('user')">{{ user_name(item) }}</div>
                                    </div>
                                    <div :class="get_title_line" :style="title_box_style">{{ item.content || item.title }}</div>
                                    <div v-if="is_show('topic') && topic_list(item).length" class="sns-feed-topics flex-row flex-wrap" :style="topic_box_style">
                                        <span v-for="(topic, ti) in topic_list(item)" :key="ti" class="sns-feed-topic" :style="trends_config('topic')">#{{ topic }}</span>
                                    </div>
                                    <div v-if="is_show('images') && (image_list(item).length || show_image_placeholder(item))" class="sns-feed-media" :style="images_grid_style">
                                        <image-empty v-for="(img, ii) in image_preview_list(item)" :key="'simg-' + ii" class="sns-feed-media-item" :style="images_item_style" :model-value="img"></image-empty>
                                    </div>
                                    <div v-if="is_show('video') && (item.video_url || show_video_placeholder(item))" class="sns-feed-video" :style="video_style">
                                        <video v-if="item.video_url" class="sns-feed-video-el" :src="item.video_url" preload="metadata" muted playsinline></video>
                                        <div v-else class="sns-feed-video-placeholder"></div>
                                        <div class="sns-feed-video-mask">
                                            <div class="sns-feed-video-play">▶</div>
                                            <div class="sns-feed-video-time">{{ item.video_duration || '00:00' }}</div>
                                        </div>
                                    </div>
                                    <div v-if="is_show('goods') && goods_info(item)" class="sns-feed-goods flex-row align-c" :style="goods_box_style">
                                        <el-image v-if="goods_info(item).images" class="sns-feed-goods-cover" :style="goods_img_style" :src="goods_info(item).images" fit="cover"></el-image>
                                        <div class="sns-feed-goods-title flex-1 text-line-1" :style="trends_config('goods')">{{ goods_info(item).title }}</div>
                                        <div class="sns-feed-goods-buy flex-row align-c jc-c" :style="goods_buy_style">
                                            <template v-if="goods_buy_is_text">{{ goods_buy_label_text }}</template>
                                            <el-image v-else-if="goods_buy_label_img" class="sns-feed-goods-buy-icon" :style="goods_buy_icon_box" :src="goods_buy_label_img" fit="contain"></el-image>
                                            <icon v-else-if="goods_buy_label_icon" :name="goods_buy_label_icon" :size="goods_buy_icon_size" :color="goods_buy_icon_color"></icon>
                                            <template v-else>{{ goods_buy_label_text }}</template>
                                        </div>
                                    </div>
                                    <div v-if="meta_visible" class="sns-feed-meta flex-row flex-wrap align-c gap-10" :style="meta_box_style">
                                        <span v-for="m in meta_items(item)" :key="m.key" class="sns-meta-item flex-row align-c">
                                            <template v-if="meta_number_left(m.key)">
                                                <span :style="meta_number_style(m.key)">{{ m.count }}</span>
                                                <span v-if="meta_is_text(m.key)" :style="meta_label_style(m.key)">{{ meta_label_text(m.key) }}</span>
                                                <el-image v-else-if="meta_label_img(m.key)" class="sns-meta-icon" :style="meta_label_icon_box(m.key)" :src="meta_label_img(m.key)" fit="contain"></el-image>
                                                <icon v-else-if="meta_label_icon(m.key)" :name="meta_label_icon(m.key)" :size="meta_icon_size(m.key)" :color="meta_icon_color(m.key)"></icon>
                                            </template>
                                            <template v-else>
                                                <span v-if="meta_is_text(m.key)" :style="meta_label_style(m.key)">{{ meta_label_text(m.key) }}</span>
                                                <el-image v-else-if="meta_label_img(m.key)" class="sns-meta-icon" :style="meta_label_icon_box(m.key)" :src="meta_label_img(m.key)" fit="contain"></el-image>
                                                <icon v-else-if="meta_label_icon(m.key)" :name="meta_label_icon(m.key)" :size="meta_icon_size(m.key)" :color="meta_icon_color(m.key)"></icon>
                                                <span :style="meta_number_style(m.key)">{{ m.count }}</span>
                                            </template>
                                        </span>
                                        <span v-if="is_show('detail')" class="sns-meta-item flex-row align-c">
                                            <span v-if="meta_is_text('detail')" :style="meta_label_style('detail')">{{ meta_label_text('detail') }}</span>
                                            <el-image v-else-if="meta_label_img('detail')" class="sns-meta-icon" :style="meta_label_icon_box('detail')" :src="meta_label_img('detail')" fit="contain"></el-image>
                                            <icon v-else-if="meta_label_icon('detail')" :name="meta_label_icon('detail')" :size="meta_icon_size('detail')" :color="meta_icon_color('detail')"></icon>
                                            <icon v-else name="detail" :size="meta_icon_size('detail')" :color="meta_icon_color('detail')"></icon>
                                        </span>
                                        <span v-if="is_show('time_text')" class="sns-feed-time" :style="trends_config('time_text')">{{ item.add_time_text || item.add_time_date }}</span>
                                        <span v-if="is_show('time')" class="sns-feed-time" :style="trends_config('time')">{{ item.add_time_date }}</span>
                                    </div>
                                </div>
                            </div>
                        </swiper-slide>
                    </swiper>
                </template>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, get_math, gradient_handle, margin_computer, border_computer, box_shadow_computer, radius_computer, background_computer, padding_computer } from '@/utils';
import { old_margin, corner_radius } from "@/utils/common";
import { isEmpty, cloneDeep } from 'lodash';
import pluginsSnsAPI from '@/api/plugins-sns';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay } from 'swiper/modules';
const modules = [Autoplay];
/**
 * @description: 微社区列表（渲染）
 * @param value{Object} 样式数据
 * @param isCommonStyle{Object} 是否为通用样式
 */
const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
    isCommonStyle: {
        type: Boolean,
        default: true,
    },
});
const form = computed(() => props.value?.content || {});
const new_style = computed(() => props.value?.style || {});
const normalize_style_layout = () => {
    const content = props.value?.content;
    if (!content) {
        return;
    }
    if (content.theme == '3') {
        content.theme = '0';
    }
    if (!['0', '1', '2'].includes(content.theme)) {
        content.theme = '0';
    }
    if (Array.isArray(content.is_show) && content.is_show.includes('cover')) {
        content.is_show = content.is_show.filter((v: string) => v !== 'cover');
        if (!content.is_show.includes('images')) {
            content.is_show.push('images');
        }
    }
    {
        const col = Number(content.images_col);
        if (!Number.isFinite(col) || col < 1 || col > 20) {
            content.images_col = 3;
        } else {
            content.images_col = Math.floor(col);
        }
    }
};
normalize_style_layout();
const theme = computed(() => {
    const val = form.value.theme;
    return ['0', '1', '2'].includes(val) ? val : '0';
});
const images_col = computed(() => {
    const col = Number(form.value.images_col || 3);
    if (!Number.isFinite(col) || col < 1 || col > 20) {
        return 3;
    }
    return Math.floor(col);
});
const normalize_radius_style = (value: any, fallback: number) => {
    if (value && typeof value === 'object') {
        return value;
    }
    const n = Number(value);
    return corner_radius(Number.isFinite(n) ? n : fallback);
};
const avatar_style = computed(() => {
    const size = new_style.value.user_avatar_size ?? 36;
    return `width:${size}px;height:${size}px;${radius_computer(normalize_radius_style(new_style.value.user_avatar_radius, 100))}overflow:hidden;flex-shrink:0;`;
});
const content_top_margin = (key: string, fallback = 10) => {
    // 父级 flex 有 gap-10(10px)，上间距要能真正控到 0，需抵消这段固定间距
    const spacing = Number(new_style.value[key] ?? fallback);
    return `margin-top:${spacing - 10}px;`;
};
const title_box_style = computed(() => `${content_top_margin('title_content_spacing')}${trends_config('title')}word-break: break-all; white-space: pre-wrap;`);
const topic_box_style = computed(() => {
    const gap = new_style.value.topic_spacing ?? 8;
    return `${content_top_margin('topic_content_spacing')}gap:${gap}px;`;
});
const meta_box_style = computed(() => content_top_margin('meta_content_spacing'));
const images_grid_style = computed(() => {
    const gap = new_style.value.images_spacing ?? 6;
    return `${content_top_margin('images_content_spacing')}grid-template-columns:repeat(${images_col.value},1fr);gap:${gap}px;`;
});
const media_size_style = (prefix: 'images' | 'video') => {
    // 优先内容配置，兼容旧数据写在样式里
    const type = form.value[`${prefix}_size_type`] || new_style.value[`${prefix}_size_type`] || 'ratio';
    if (type === 'height') {
        const height = Number(form.value[`${prefix}_height`] ?? new_style.value[`${prefix}_height`] ?? 80);
        return `width:100%;height:${height}px;aspect-ratio:auto;`;
    }
    const ratio = Number(form.value[`${prefix}_width_ratio`] ?? new_style.value[`${prefix}_width_ratio`] ?? (prefix === 'images' ? 100 : 50));
    return `width:100%;height:auto;aspect-ratio:100 / ${ratio};`;
};
const images_item_style = computed(() => {
    return `${media_size_style('images')}${radius_computer(normalize_radius_style(new_style.value.images_radius, 4))}overflow:hidden;`;
});
const video_style = computed(() => {
    return `${content_top_margin('video_content_spacing')}${media_size_style('video')}${radius_computer(normalize_radius_style(new_style.value.video_radius, 6))}overflow:hidden;`;
});
const goods_img_style = computed(() => {
    const size = new_style.value.goods_img_size ?? 32;
    return `width:${size}px;height:${size}px;${radius_computer(normalize_radius_style(new_style.value.goods_img_radius, 4))}overflow:hidden;flex-shrink:0;`;
});
const goods_box_style = computed(() => {
    const bg_color = new_style.value.goods_bg_color;
    const bg = bg_color ? `background:${bg_color};` : 'background:transparent;';
    const padding = padding_computer(new_style.value.goods_padding || { padding: 8, padding_top: 8, padding_bottom: 8, padding_left: 8, padding_right: 8 });
    const radius = radius_computer(normalize_radius_style(new_style.value.goods_radius, 6));
    const border = border_computer({
        border_is_show: new_style.value.goods_border_is_show || '0',
        border_color: new_style.value.goods_border_color || '#eee',
        border_style: new_style.value.goods_border_style || 'solid',
        border_size: new_style.value.goods_border_size || { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
    });
    // 父级 flex 有 gap-10(10px)，上间距要能真正控到 0，需抵消这段固定间距
    const content_spacing = Number(new_style.value.goods_content_spacing ?? 10);
    const margin_top = `margin-top:${content_spacing - 10}px;`;
    const gap = `gap:${new_style.value.goods_inner_spacing ?? 10}px;`;
    return `${bg}${padding}${radius}${border}${margin_top}${gap}box-sizing:border-box;`;
});
const get_title_line = computed(() => {
    const line = form.value.title_display_method;
    if (line == '0') {
        return '';
    } else {
        return line == '1' ? 'text-line-1' : 'text-line-2'
    }
});
const outer_class = computed(() => {
    const flex = ['0', '2'].includes(theme.value) ? 'flex-col ' : 'container ';
    const wrap = theme.value == '2' ? '' : 'flex-wrap ';
    return flex + wrap + 'oh';
});
const onter_style = computed(() => {
    const radius = ['0', '2'].includes(theme.value) ? `gap: ${new_style.value.content_outer_spacing + 'px'};` : `column-gap: ${ new_style.value.content_outer_spacing + 'px' }`;
    return `${radius}`;
});

const style_container = computed(() => props.isCommonStyle ? common_styles_computer(new_style.value.common_style) : '');
const style_img_container = computed(() => props.isCommonStyle ? common_img_computer(new_style.value.common_style) : '');

type data_list = {
    title: string;
    content?: string;
    add_time_date: string;
    add_time_text?: string;
    access_count: number;
    like_count?: number;
    comment_count?: number;
    cover?: string;
    images?: string[];
    video_url?: string;
    video_duration?: string;
    topic_names?: string;
    topic_list?: { name?: string }[];
    user?: { avatar?: string; user_name_view?: string };
    goods?: { id?: number | string; title?: string; images?: string; url?: string } | null;
    goods_list?: any[];
}
const default_list: data_list = {
    title: '示例动态内容',
    content: '示例动态内容',
    access_count: 0,
    like_count: 0,
    comment_count: 0,
    add_time_date: '',
    add_time_text: '示例时间',
    cover: '',
    images: [],
    video_url: '',
    video_duration: '00:00',
    topic_names: '示例话题,示例话题',
    topic_list: [{ name: '示例话题' }, { name: '示例话题' }],
    user: { avatar: '', user_name_view: '示例用户' },
    goods: null,
    goods_list: [],
};
const list = ref<data_list[]>([]);
const user_avatar = (item: any) => item?.user?.avatar || '';
const user_name = (item: any) => item?.user?.user_name_view || '示例用户';
const topic_list = (item: any) => {
    if (!isEmpty(item?.topic_list) && Array.isArray(item.topic_list)) {
        return item.topic_list.map((t: any) => t?.name || '').filter((n: string) => !!n);
    }
    if (!isEmpty(item?.topic_names)) {
        return String(item.topic_names).split(',').map((n: string) => n.trim()).filter((n: string) => !!n);
    }
    return [];
};
const image_list = (item: any) => {
    if (!isEmpty(item?.new_cover) && Array.isArray(item.new_cover) && item.new_cover[0]?.url) {
        return [item.new_cover[0].url];
    }
    const imgs = item?.images;
    if (isEmpty(imgs) || !Array.isArray(imgs)) {
        return [];
    }
    return imgs.map((img: any) => {
        if (typeof img === 'string') {
            return img;
        }
        return img?.images || img?.url || '';
    }).filter((url: string) => !!url);
};
// DIY 预览无图时用空地址走 image-empty 自带空图，不写灰底占位
const image_preview_list = (item: any) => {
    const list = image_list(item);
    if (list.length) {
        return list;
    }
    return Array(images_col.value).fill('');
};
const goods_info = (item: any) => {
    if (!isEmpty(item?.goods) && item.goods.id) {
        return item.goods;
    }
    if (!isEmpty(item?.goods_list) && Array.isArray(item.goods_list) && item.goods_list[0]?.id) {
        return item.goods_list[0];
    }
    return null;
};
const show_image_placeholder = (item: any) => {
    return isEmpty(image_list(item)) && !item?.id;
};
const show_video_placeholder = (item: any) => {
    return isEmpty(item?.video_url) && !item?.id;
};
const normalize_is_show = () => {
    normalize_style_layout();
    if (!Array.isArray(form.value.is_show)) {
        form.value.is_show = ['user', 'images', 'video', 'topic', 'goods', 'like', 'comment', 'page_view', 'detail', 'time_text'];
        return;
    }
    if (form.value.is_show.includes('reply_status')) {
        form.value.is_show = form.value.is_show.filter((v: string) => v !== 'reply_status');
        ['like', 'comment', 'time_text'].forEach((key: string) => {
            if (!form.value.is_show.includes(key)) {
                form.value.is_show.push(key);
            }
        });
    }
};
const is_show = (index: string) => {
    return Array.isArray(form.value.is_show) && form.value.is_show.includes(index);
};
const meta_visible = computed(() => {
    return is_show('like') || is_show('comment') || is_show('time') || is_show('time_text') || is_show('page_view') || is_show('detail');
});
const meta_default_text: Record<string, string> = {
    like: '赞',
    comment: '评论',
    page_view: '浏览',
    detail: '详情',
};
const meta_items = (item: any) => {
    const rows: { key: string; count: number | string }[] = [];
    if (is_show('like')) {
        rows.push({ key: 'like', count: item.like_count || 0 });
    }
    if (is_show('comment')) {
        rows.push({ key: 'comment', count: item.comment_count || 0 });
    }
    if (is_show('page_view')) {
        rows.push({ key: 'page_view', count: item.access_count || 0 });
    }
    return rows;
};
const meta_content_val = (key: string, field: string) => {
    const content_key = `${key}_label_${field}`;
    if (form.value[content_key] != null && form.value[content_key] !== '') {
        return form.value[content_key];
    }
    return new_style.value[`ask_${key}_label_${field}`];
};
const meta_is_text = (key: string) => {
    return (meta_content_val(key, 'type') || 'text') !== 'icon';
};
const meta_label_text = (key: string) => {
    const text = meta_content_val(key, 'text');
    if (key === 'comment' && text === '评') {
        return '评论';
    }
    return text == null || text === '' ? (meta_default_text[key] || '') : text;
};
const meta_label_icon = (key: string) => {
    const name = meta_content_val(key, 'icon') || '';
    if (name) {
        return name;
    }
    return key === 'detail' ? 'detail' : '';
};
const meta_label_img = (key: string) => {
    const img = meta_content_val(key, 'img');
    if (!isEmpty(img) && Array.isArray(img) && img[0]?.url) {
        return img[0].url;
    }
    return '';
};
const meta_number_left = (key: string) => {
    return (meta_content_val(key, 'position') || '0') !== '1';
};
const meta_number_style = (key: string) => {
    return style_config(new_style.value[`ask_${key}_typeface`], new_style.value[`ask_${key}_size`], new_style.value[`ask_${key}_color`]);
};
const meta_label_style = (key: string) => {
    const typeface = new_style.value[`ask_${key}_label_typeface`] || new_style.value[`ask_${key}_typeface`];
    const size = new_style.value[`ask_${key}_label_size`] ?? new_style.value[`ask_${key}_size`];
    const color = new_style.value[`ask_${key}_label_color`] || new_style.value[`ask_${key}_color`];
    return style_config(typeface, size, color);
};
const meta_icon_size = (key: string) => {
    return new_style.value[`ask_${key}_label_size`] ?? new_style.value[`ask_${key}_size`] ?? 11;
};
const meta_icon_color = (key: string) => {
    return new_style.value[`ask_${key}_label_color`] || new_style.value[`ask_${key}_color`] || '#999';
};
const meta_label_icon_box = (key: string) => {
    const size = meta_icon_size(key);
    return `width:${size}px;height:${size}px;`;
};

onMounted(() => {
    normalize_is_show();
    if (!isEmpty(form.value.data_list) && form.value.data_type == '0') {
        list.value = form.value.data_list.map((item: any) => ({
            ...item.data,
            title: !isEmpty(item.new_title) ? item.new_title : item.data.title,
            new_cover: item.new_cover,
        }));
    } else if (!isEmpty(form.value.data_auto_list) && form.value.data_type == '1') {
        list.value = form.value.data_auto_list;
    } else {
        list.value = Array(2).fill(default_list);
    }
});
watch(() => form.value.is_show, () => normalize_is_show(), { deep: true });

const get_shops = () => {
    const { category_ids, number, order_by_type, order_by_rule, keywords, is_reply } = form.value;
    const params = {
        moment_keywords: keywords,
        moment_topic_ids: category_ids,
        moment_order_by_type: order_by_type,
        moment_order_by_rule: order_by_rule,
        moment_number: number,
        moment_is_images: is_reply,
    };
    pluginsSnsAPI.getAutoList(params).then((res: any) => {
        if (!isEmpty(res.data)) {
            list.value = res.data;
        } else {
            list.value = Array(2).fill(default_list);
        }
    })
};
const watch_data = computed(() => {
    const { category_ids, number, order_by_type, order_by_rule, data_type, data_list, keywords, is_reply } = form.value;
    return { category_ids, number, order_by_type, order_by_rule, data_type, data_list, keywords, is_reply };
})
watch(() => watch_data.value, (val, oldVal) => {
    if ((JSON.stringify(val) !== JSON.stringify(oldVal)) || props.isCommonStyle) {
        if (val.data_type == '0') {
            if (!isEmpty(val.data_list)) {
                list.value = cloneDeep(val.data_list).map((item: any) => ({
                    ...item.data,
                    name: !isEmpty(item.new_title) ? item.new_title : item.data.name,
                    new_cover: item.new_cover,
                }));
            } else {
                list.value = Array(2).fill(default_list);
            }
        } else {
            get_shops();
        }
    }
}, { deep: true });

const content_outer_spacing = computed(() => new_style.value.content_outer_spacing);
const content_radius = computed(() => radius_computer(new_style.value.ask_radius));
const content_padding = computed(() => padding_computer(new_style.value.ask_padding));
const ask_left_right_width_margin = computed(() => {
    const { ask_margin = old_margin } = new_style.value;
    return ask_margin.margin_left + ask_margin.margin_right;
});
const two_columns = computed(() => content_outer_spacing.value + ask_left_right_width_margin.value * 2 + 'px' );

const trends_config = (key: string, type?: string) => {
    return style_config(new_style.value[`ask_${key}_typeface`], new_style.value[`ask_${key}_size`], new_style.value[`ask_${key}_color`], type);
};
const style_config = (typeface: string, size: number, color: string | object, type?: string) => {
    let style = `font-weight:${typeface || 400}; font-size: ${size || 11}px;color: ${color || '#999'};line-height: 1.5;`;
    return style;
};
const goods_buy_is_text = computed(() => (form.value.goods_buy_label_type || 'text') !== 'icon');
const goods_buy_label_text = computed(() => form.value.goods_buy_label_text || '查看商品');
const goods_buy_label_icon = computed(() => {
    const name = form.value.goods_buy_label_icon || '';
    return (name === 'shop-o' || name === 'shop') ? 'admin-goods' : name;
});
const goods_buy_label_img = computed(() => {
    const img = form.value.goods_buy_label_img;
    if (!isEmpty(img) && Array.isArray(img) && img[0]?.url) {
        return img[0].url;
    }
    return '';
});
const goods_buy_icon_size = computed(() => new_style.value.ask_goods_buy_size ?? 11);
const goods_buy_icon_color = computed(() => new_style.value.ask_goods_buy_color || '#666');
const goods_buy_icon_box = computed(() => {
    const size = goods_buy_icon_size.value;
    return `width:${size}px;height:${size}px;`;
});
const goods_buy_style = computed(() => {
    const text = goods_buy_is_text.value ? trends_config('goods_buy') : '';
    const bg = new_style.value.ask_goods_buy_bg_color ? `background:${new_style.value.ask_goods_buy_bg_color};` : 'background:transparent;';
    const padding = padding_computer(new_style.value.ask_goods_buy_padding || { padding: 4, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 });
    const radius = radius_computer(normalize_radius_style(new_style.value.ask_goods_buy_radius, 100));
    const border = border_computer({
        border_is_show: new_style.value.ask_goods_buy_border_is_show || '0',
        border_color: new_style.value.ask_goods_buy_border_color || '#ddd',
        border_style: new_style.value.ask_goods_buy_border_style || 'solid',
        border_size: new_style.value.ask_goods_buy_border_size || { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
    });
    return `${text}${bg}${padding}${radius}${border}box-sizing:border-box;flex-shrink:0;line-height:1.6;`;
});
const layout_type = computed(() => {
    let class_type = '';
    switch (theme.value) {
        case '0':
            class_type = `oh`;
            break;
        case '1':
            class_type = `oh`;
            break;
        case '2':
            class_type = `multicolumn-columns oh`;
            break;
        default:
            break;
    }
    return class_type;
});
const layout_style = computed(() => {
    const radius = content_radius.value;
    const width = theme.value == '0' ? `width: calc(100% - ${ ask_left_right_width_margin.value }px);` : '';
    const margin = theme.value == '1' ? {
        ...new_style.value.ask_margin,
        margin_bottom: (new_style.value.ask_margin?.margin_bottom || 0) + new_style.value.content_outer_spacing,
    } : new_style.value.ask_margin;    
    const gradient = gradient_handle(new_style.value.ask_color_list, new_style.value.ask_direction) + margin_computer(margin) + border_computer(new_style.value) + box_shadow_computer(new_style.value);
    return `${radius} ${ gradient } ${ width }`;
});
const layout_img_style = computed(() => {
    const padding = content_padding.value;
    const data = {
        background_img_style: new_style.value.ask_background_img_style,
        background_img: new_style.value.ask_background_img,
    }
    return padding + background_computer(data);
});

const carouselKey = ref('0');
const autoplay = ref<boolean | object>(false);
const slides_per_group = ref(1);
watchEffect(() => {
    if (new_style.value.is_roll == '1' && list.value.length > 0) {
        autoplay.value = {
            delay: (new_style.value.interval_time || 2) * 1000,
            pauseOnMouseEnter: true,
        };
    } else {
        autoplay.value = false;
    }
    slides_per_group.value = new_style.value.rolling_fashion == 'translation' ? 1 : form.value.carousel_col;
    carouselKey.value = get_math();
});
const content_outer_height = computed(() => new_style.value.content_outer_height + 'px');
</script>
<style lang="scss" scoped>
:deep(.el-image) {
    background-color: #fff;
    .image-slot img {
        width: 5rem;
        height: 5rem;
    }
}
.two-columns {
    width: calc((100% - v-bind(two_columns)) / 2);
}
.multicolumn-columns {
    height: v-bind(content_outer_height);
}
.container {
    column-count: 2;
}
.sns-meta-item {
    gap: 2px;
}
.sns-meta-icon {
    width: 1.2em;
    height: 1.2em;
    flex-shrink: 0;
}
.sns-feed-user-name {
    color: #333;
    font-size: 1.4rem;
    line-height: 1.4;
}
.sns-feed-avatar {
    flex-shrink: 0;
    overflow: hidden;
}
.sns-feed-avatar :deep(img),
.sns-feed-avatar :deep(.el-image__inner),
.sns-feed-avatar :deep(.image-slot),
.sns-feed-avatar :deep(.image-slot img) {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.sns-feed-avatar :deep(.image-slot) {
    padding: 0;
    background-color: #f4fcff;
}
.sns-feed-avatar :deep(.image-slot img) {
    padding: 0.2rem;
    box-sizing: border-box;
    object-fit: contain;
}
.sns-feed-topic {
    color: #2f86f6;
    font-size: 1.2rem;
    line-height: 1.4;
}
.sns-feed-media {
    display: grid;
    width: 100%;
}
.sns-feed-media-item {
    width: 100%;
    overflow: hidden;
}
.sns-feed-media-item :deep(img),
.sns-feed-media-item :deep(.el-image__inner),
.sns-feed-media-item :deep(.image-slot),
.sns-feed-media-item :deep(.image-slot img) {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.sns-feed-media-item :deep(.image-slot) {
    padding: 0;
    background-color: #f4fcff;
}
.sns-feed-media-item :deep(.image-slot img) {
    padding: 0.4rem;
    box-sizing: border-box;
    object-fit: contain;
}
.sns-feed-video {
    position: relative;
    width: 100%;
    overflow: hidden;
    background: #111;
}
.sns-feed-video-el,
.sns-feed-video-placeholder {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    background: linear-gradient(135deg, #2a2a2a 0%, #111 100%);
}
.sns-feed-video-mask {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    background: rgba(0, 0, 0, 0.18);
    pointer-events: none;
}
.sns-feed-video-play {
    width: 4.2rem;
    height: 4.2rem;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.45);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
    line-height: 1;
    padding-left: 0.2rem;
}
.sns-feed-video-time {
    color: #fff;
    font-size: 1.2rem;
    line-height: 1;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
}
.sns-feed-goods {
    width: 100%;
}
.sns-feed-goods-cover {
    flex-shrink: 0;
    overflow: hidden;
}
.sns-feed-goods-title {
    min-width: 0;
    font-size: 1.2rem;
    color: #333;
    line-height: 1.4;
}
.sns-feed-goods-buy {
    flex-shrink: 0;
}
.sns-feed-goods-buy-icon {
    display: block;
    flex-shrink: 0;
}
.sns-feed-meta {
    width: 100%;
}
.sns-feed-time {
    margin-left: auto;
}
</style>
