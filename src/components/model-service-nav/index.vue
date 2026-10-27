<template>
    <div v-if="has_content" :style="style_container">
        <div class="re" :style="style_img_container">
            <div class="service-nav" :style="content_bg_style">
                <div class="service-nav-inner" :style="content_inner_style">
                    <div v-if="show_title_row" class="service-title fw-b mb-12" :style="title_style">
                        <template v-if="title_bar_show === '1'">
                            <image-empty
                                v-if="title_bar_img"
                                v-model="title_bar_img"
                                fit="contain"
                                class="title-bar-img flex-shrink"
                                :style="title_bar_img_style"
                                :error-img-style="title_bar_img_error_style"
                            ></image-empty>
                            <icon
                                v-else-if="title_bar_icon"
                                :name="title_bar_icon"
                                :size="String(title_bar_size)"
                                :color="title_bar_icon_color"
                                class="flex-shrink"
                            ></icon>
                        </template>
                        <span v-if="title_show === '1' && title" class="text-line-1">{{ title }}</span>
                    </div>

                    <!-- 九宫格（固定 / 分页滑动） -->
                    <div v-if="theme === '1' && service_list.length > 0" class="service-grid-wrap">
                        <template v-if="display_style === 'slide'">
                            <swiper
                                :key="carousel_key"
                                class="w flex"
                                direction="horizontal"
                                :loop="true"
                                :autoplay="autoplay"
                                :slides-per-view="slides_per_view"
                                :slides-per-group="1"
                                :allow-touch-move="false"
                                :pause-on-mouse-enter="true"
                                :modules="modules"
                                @slide-change="slide_change"
                            >
                                <swiper-slide v-for="(page, p_index) in page_list" :key="p_index">
                                    <div ref="slide_grid_ref" class="service-grid" :style="is_translation ? translation_grid_style : grid_style">
                                        <div
                                            v-for="(item, index) in page.split_list"
                                            :key="item.id || index"
                                            class="service-grid-item flex-col align-c"
                                            :style="is_translation ? translation_item_style : icon_text_gap_style"
                                        >
                                            <div class="service-icon flex-row align-c jc-c" :style="icon_box_style">
                                                <image-empty
                                                    v-if="item.img?.length > 0"
                                                    v-model="item.img[0]"
                                                    class="service-img"
                                                    :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                                                ></image-empty>
                                                <icon v-else-if="item.icon" :name="item.icon" :size="String(icon_size)" :color="icon_color"></icon>
                                            </div>
                                            <div class="text-line-1 tc w" :style="item_style">{{ item.title || '服务' }}</div>
                                        </div>
                                    </div>
                                </swiper-slide>
                            </swiper>
                        </template>
                        <div v-else class="service-grid" :style="grid_style">
                            <div v-for="(item, index) in service_list" :key="item.id || index" class="service-grid-item flex-col align-c" :style="icon_text_gap_style">
                                <div class="service-icon flex-row align-c jc-c" :style="icon_box_style">
                                    <image-empty
                                        v-if="item.img?.length > 0"
                                        v-model="item.img[0]"
                                        class="service-img"
                                        :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                                    ></image-empty>
                                    <icon v-else-if="item.icon" :name="item.icon" :size="String(icon_size)" :color="icon_color"></icon>
                                </div>
                                <div class="text-line-1 tc w" :style="item_style">{{ item.title || '服务' }}</div>
                            </div>
                        </div>
                    </div>

                    <!-- 列表（一行一个 + 分割线） -->
                    <div v-else-if="theme === '0' && service_list.length > 0" class="service-list">
                        <template v-for="(item, index) in service_list" :key="item.id || index">
                            <div class="service-list-item flex-row align-c jc-sb gap-8" :style="item_padding_style">
                                <div class="flex-row align-c oh flex-1" :style="icon_text_gap_style">
                                    <div class="service-icon flex-row align-c jc-c flex-shrink" :style="icon_box_style">
                                        <image-empty
                                            v-if="item.img?.length > 0"
                                            v-model="item.img[0]"
                                            class="service-img"
                                            :error-img-style="`width:${icon_size}px;height:${icon_size}px;`"
                                        ></image-empty>
                                        <icon v-else-if="item.icon" :name="item.icon" :size="String(icon_size)" :color="icon_color"></icon>
                                    </div>
                                    <div class="text-line-1" :style="item_style">{{ item.title || '服务' }}</div>
                                </div>
                                <div class="flex-row align-c gap-4 flex-shrink">
                                    <div v-if="item.right_text" class="text-line-1 right-text" :style="right_text_style">{{ item.right_text }}</div>
                                    <div v-if="arrow_show === '1'" class="arrow-icon flex-row align-c jc-c flex-shrink" :style="arrow_box_style">
                                        <image-empty
                                            v-if="arrow_img?.length > 0"
                                            v-model="arrow_img[0]"
                                            :error-img-style="`width:${arrow_size}px;height:${arrow_size}px;`"
                                        ></image-empty>
                                        <icon v-else-if="arrow_icon" :name="arrow_icon" :size="String(arrow_size)" :color="arrow_color"></icon>
                                    </div>
                                </div>
                            </div>
                            <div v-if="index < service_list.length - 1" class="service-divider" :style="divider_style"></div>
                        </template>
                    </div>
                </div>
            </div>
            <!-- 指示器相对整块模块定位（在内容内边距之外），与导航组一致 -->
            <div
                v-if="theme === '1' && display_style === 'slide' && indicator_show && page_list.length > 1"
                :class="['left', 'right'].includes(indicator_new_location) ? 'indicator_up_down_location' : 'indicator_about_location'"
                :style="indicator_location_style"
            >
                <template v-if="indicator_style_type == 'num'">
                    <div :style="indicator_dot_style" class="dot-item">
                        <span class="num-active">{{ actived_index + 1 }}</span><span>/{{ page_list.length }}</span>
                    </div>
                </template>
                <template v-else>
                    <div
                        v-for="(_, index) in page_list"
                        :key="index"
                        :style="indicator_dot_style"
                        :class="{ 'dot-item': true, active: actived_index == index }"
                    />
                </template>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import {
    common_styles_computer,
    common_img_computer,
    gradient_computer,
    background_computer,
    padding_computer,
    margin_computer,
    radius_computer,
    get_math,
    get_indicator_location,
} from '@/utils';
import { old_margin } from '@/utils/common';
import { normalize_service_nav_content, normalize_service_nav_style } from '@/config/const/service-nav';
import { cloneDeep, isEmpty } from 'lodash';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay } from 'swiper/modules';

const modules = [Autoplay];

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const theme = ref('0');
const title_show = ref('1');
const title = ref('我的服务');
const title_bar_show = ref('0');
const title_bar_img = ref<any>(null);
const title_bar_icon = ref('');
const title_bar_size = ref(14);
const title_bar_icon_color = ref('rgba(255, 77, 99, 1)');
const title_bar_img_style = ref('');
const title_bar_img_error_style = ref('width:60%;');
const column = ref(4);
const display_style = ref('fixed');
const row = ref(1);
const service_list = ref<any[]>([]);
const icon_size = ref(28);
const icon_color = ref('rgba(51, 51, 51, 1)');
const arrow_show = ref('1');
const arrow_img = ref<any[]>([]);
const arrow_icon = ref('arrow-right');
const arrow_color = ref('rgba(153, 153, 153, 1)');
const arrow_size = ref(12);
const arrow_box_style = ref('');
const right_text_style = ref('');
const style_container = ref('');
const style_img_container = ref('');
const content_bg_style = ref('');
const content_inner_style = ref('');
const title_style = ref('');
const item_style = ref('');
const icon_box_style = ref('');
const grid_style = ref('');
const item_padding_style = ref('');
const divider_style = ref('');

const is_roll = ref('1');
const interval_time = ref(3);
const rolling_fashion = ref('translation');
const indicator_show = ref(true);
const indicator_style_type = ref('dot');
const indicator_new_location = ref('bottom');
const indicator_dot_style = ref('');
const indicator_location_style = ref('');
const actived_color = ref('#2A94FF');
const actived_index = ref(0);
const autoplay = ref<boolean | object>(false);
const slides_per_view = ref(1);
const carousel_key = ref('0');
const slide_grid_ref = ref();
const swiper_height = ref('auto');

const show_title_row = computed(() => title_show.value === '1' || title_bar_show.value === '1');
/** 标题、装饰都关闭且无服务项时不渲染，避免空底占位 */
const has_content = computed(() => show_title_row.value || service_list.value.length > 0);

const align_justify = (align: string) => {
    if (align === 'center') return 'center';
    if (align === 'right') return 'flex-end';
    return 'flex-start';
};

/** 1 行 + 平移：每屏露出 column 个，逐个滑 */
const is_translation = computed(
    () => display_style.value === 'slide' && row.value === 1 && rolling_fashion.value === 'translation'
);
const translation_grid_style = computed(() => 'display:flex;width:100%;');
const icon_text_gap_style = ref('gap:12px;');
const translation_item_style = computed(() => `width:100%;box-sizing:border-box;${icon_text_gap_style.value}`);

const page_list = computed(() => {
    const list = cloneDeep(service_list.value || []);
    if (list.length === 0 || display_style.value !== 'slide') {
        return [{ split_list: list }];
    }
    if (is_translation.value) {
        return list.map((item: any) => ({ split_list: [item] }));
    }
    const per_page = column.value * row.value;
    const pages: { split_list: any[] }[] = [];
    const split_num = Math.ceil(list.length / per_page);
    for (let i = 0; i < split_num; i++) {
        pages.push({ split_list: list.slice(i * per_page, (i + 1) * per_page) });
    }
    return pages.length > 0 ? pages : [{ split_list: [] }];
});

const resolve_item_padding = (new_style: any) => {
    if (new_style.item_padding && typeof new_style.item_padding === 'object' && 'padding_top' in new_style.item_padding) {
        return new_style.item_padding;
    }
    return {
        padding: 0,
        padding_top: 10,
        padding_bottom: 10,
        padding_left: 0,
        padding_right: 0,
    };
};

const resolve_divider_margin = (new_style: any) => {
    const m = new_style.divider_margin;
    if (m && typeof m === 'object' && 'margin_top' in m) {
        return m;
    }
    if (typeof m === 'number') {
        return { ...old_margin, margin: m, margin_top: m, margin_bottom: m, margin_left: m, margin_right: m };
    }
    return { ...old_margin };
};

const sync_swiper = () => {
    if (display_style.value === 'slide' && is_roll.value === '1' && page_list.value.length > 1) {
        autoplay.value = {
            delay: (interval_time.value || 2) * 1000,
            pauseOnMouseEnter: true,
        };
    } else {
        autoplay.value = false;
    }
    slides_per_view.value = is_translation.value ? column.value : 1;
    carousel_key.value = get_math();
    actived_index.value = 0;
    nextTick(() => {
        const el = Array.isArray(slide_grid_ref.value) ? slide_grid_ref.value[0] : slide_grid_ref.value;
        if (el?.clientHeight) {
            swiper_height.value = `${el.clientHeight}px`;
        }
    });
};

const slide_change = (swiper: { realIndex: number }) => {
    actived_index.value = swiper.realIndex;
};

watch(
    props.value,
    (newVal) => {
        const content = newVal?.content;
        const new_style = newVal?.style;
        if (content) {
            normalize_service_nav_content(content);
            theme.value = content.theme === '1' ? '1' : '0';
            title_show.value = String(content.title_show ?? '1') === '0' ? '0' : '1';
            title.value = content.title == null ? '我的服务' : String(content.title);
            title_bar_show.value = String(content.title_bar_show) === '1' ? '1' : '0';
            title_bar_icon.value = String(content.title_bar_icon || '');
            title_bar_img.value = Array.isArray(content.title_bar_img) && content.title_bar_img.length > 0 ? content.title_bar_img[0] : null;
            column.value = Number(content.column) || 4;
            display_style.value = content.display_style ?? 'fixed';
            row.value = Number(content.row) || 1;
            arrow_show.value = String(content.arrow_show ?? '1') === '0' ? '0' : '1';
            arrow_img.value = Array.isArray(content.arrow_img) ? content.arrow_img : [];
            arrow_icon.value = content.arrow_icon || '';
            service_list.value = Array.isArray(content.service_list) ? content.service_list : [];
        }
        if (new_style) {
            normalize_service_nav_style(new_style);
            style_container.value = common_styles_computer(new_style.common_style);
            style_img_container.value = common_img_computer(new_style.common_style);
            const pad =
                new_style.content_padding && typeof new_style.content_padding === 'object'
                    ? new_style.content_padding
                    : {
                          padding: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                          padding_top: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                          padding_bottom: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                          padding_left: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                          padding_right: typeof new_style.content_padding === 'number' ? new_style.content_padding : 14,
                      };
            const color_list = new_style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const bg = has_bg
                ? gradient_computer({
                      color_list,
                      direction: new_style.content_direction || '90deg',
                  })
                : '';
            content_bg_style.value = `${bg}${radius_computer(new_style.content_radius)}overflow:hidden;`;
            const bg_img = background_computer({
                background_img: new_style.content_background_img || [],
                background_img_style: new_style.content_background_img_style || '0',
            });
            content_inner_style.value = `${bg_img}${padding_computer(pad)}`;
            const title_align = content?.title_align || new_style.title_align || 'left';
            const title_size = Number(new_style.title_size) || 15;
            title_style.value = `width:100%;display:flex;align-items:center;gap:6px;justify-content:${align_justify(title_align)};color:${new_style.title_color || '#333'};font-size:${title_size}px;`;
            const bar_size = Number(new_style.title_bar_size) || 14;
            title_bar_size.value = bar_size;
            title_bar_icon_color.value = new_style.title_bar_icon_color || 'rgba(255, 77, 99, 1)';
            title_bar_img_style.value = `height:${bar_size}px;width:auto;max-width:100%;`;
            title_bar_img_error_style.value = `width:${Math.max(8, Math.round(bar_size * 0.6))}px;`;
            item_style.value = `color:${new_style.item_color || '#333'};font-size:${new_style.item_size || 12}px;`;
            icon_size.value = new_style.icon_size ?? 28;
            const icon_text_gap = Number(new_style.icon_text_gap);
            icon_text_gap_style.value = `gap:${Number.isFinite(icon_text_gap) ? icon_text_gap : 12}px;`;
            icon_color.value = new_style.icon_color || 'rgba(51, 51, 51, 1)';
            arrow_color.value = new_style.arrow_color || 'rgba(153, 153, 153, 1)';
            arrow_size.value = new_style.arrow_size ?? 12;
            arrow_box_style.value = `width:${arrow_size.value}px;height:${arrow_size.value}px;`;
            right_text_style.value = `color:${new_style.right_text_color || 'rgba(153, 153, 153, 1)'};font-size:${new_style.right_text_size ?? 12}px;`;
            icon_box_style.value = `width:${icon_size.value}px;height:${icon_size.value}px;`;
            const item_pad = resolve_item_padding(new_style);
            item_padding_style.value = padding_computer(item_pad);
            const row_gap = ((Number(item_pad.padding_top) || 0) + (Number(item_pad.padding_bottom) || 0)) / 2;
            const col_gap = ((Number(item_pad.padding_left) || 0) + (Number(item_pad.padding_right) || 0)) / 2;
            grid_style.value = `grid-template-columns:repeat(${column.value}, 1fr);row-gap:${row_gap}px;column-gap:${col_gap}px;`;
            const divider_color = new_style.divider_color || 'rgba(240, 240, 240, 1)';
            const divider_height = new_style.divider_height ?? 1;
            if (!['dashed', 'solid', 'dotted'].includes(new_style.divider_style)) {
                new_style.divider_style = 'solid';
            }
            const dm = resolve_divider_margin(new_style);
            divider_style.value = `display:block;width:auto;box-sizing:content-box;height:0;border:0;border-top:${divider_height}px ${new_style.divider_style} ${divider_color};background:transparent;${margin_computer(dm)}`;

            is_roll.value = String(new_style.is_roll ?? '1');
            interval_time.value = Number(new_style.interval_time) || 3;
            rolling_fashion.value = new_style.rolling_fashion || 'translation';
            indicator_show.value = String(new_style.is_show ?? '1') === '1';
            indicator_style_type.value = new_style.indicator_style || 'dot';
            indicator_new_location.value = new_style.indicator_new_location || 'bottom';
            actived_color.value = new_style.actived_color || '#2A94FF';
            indicator_location_style.value = get_indicator_location(new_style);

            let ind = '';
            if (!isEmpty(new_style.indicator_radius)) {
                ind += radius_computer(new_style.indicator_radius);
            }
            const size = new_style.indicator_size ?? 5;
            if (new_style.indicator_style == 'num') {
                ind += `color:${new_style.color || '#DDDDDD'};font-size:${size}px;`;
            } else if (new_style.indicator_style == 'elliptic') {
                ind += `background:${new_style.color || '#DDDDDD'};`;
                if (['left', 'right'].includes(new_style.indicator_new_location)) {
                    ind += `width:${size}px;height:${size * 3}px;`;
                } else {
                    ind += `width:${size * 3}px;height:${size}px;`;
                }
            } else {
                ind += `background:${new_style.color || '#DDDDDD'};width:${size}px;height:${size}px;`;
            }
            indicator_dot_style.value = ind;
        }
        sync_swiper();
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.service-nav {
    width: 100%;
}
.service-grid-wrap {
    width: 100%;
}
.service-grid {
    display: grid;
    width: 100%;
}
.service-grid-item {
    min-width: 0;
    box-sizing: border-box;
}
.service-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}
.service-list-item {
    width: 100%;
    box-sizing: border-box;
}
.right-text {
    max-width: 7em;
    text-align: right;
}
.service-title {
    min-width: 0;
    max-width: 100%;
}
.title-bar-img {
    display: block;
    width: auto !important;
    max-width: 100%;
    flex-shrink: 1;
    min-width: 0;
    align-self: center;
    :deep(.el-image__inner),
    :deep(img) {
        width: auto !important;
        height: 100% !important;
        max-width: 100%;
        object-fit: contain;
    }
}
.service-divider {
    width: auto;
    box-sizing: border-box;
}
.dot-item {
    &.active {
        background: v-bind(actived_color) !important;
    }
    .num-active {
        color: v-bind(actived_color) !important;
    }
}
:deep(.swiper) {
    height: v-bind(swiper_height);
}
</style>
