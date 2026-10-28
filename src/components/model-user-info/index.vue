<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <!-- 样式一：原布局 -->
            <div v-if="theme === '0'" class="re user-info-theme0" :style="content_padding_style">
                <div class="flex-row jc-sb align-c mb-20">
                    <div class="flex-1 flex-row align-c gap-12">
                        <img class="round" :src="avatar_image" :width="base_data.user_avatar_size" :height="base_data.user_avatar_size" />
                        <div class="flex-col gap-8">
                            <div class="fw-b" :style="user_name_style">这里是昵称</div>
                            <div v-if="id_bool" class="id-chip" :style="number_code_style">{{ member_code_text }}</div>
                        </div>
                    </div>
                    <div class="flex-row align-c" :class="'gap-' + base_data.img_space">
                        <div v-for="(item, index) in icon_setting" :key="index" :style="{ width: base_data.img_size + 'px', height: base_data.img_size + 'px' }">
                            <image-empty v-if="item.img.length > 0" v-model="item.img[0]" :error-img-style="'width: ' + Number(base_data.img_size) / 2 + 'px;height:' + Number(base_data.img_size) / 2 + 'px;'"></image-empty>
                            <icon v-else :name="item.icon || 'setup'" :size="base_data.img_size + ''" :color="icon_color"></icon>
                        </div>
                    </div>
                </div>
                <div class="flex-row jc-sa align-c stats-box" :style="stats_box_style">
                    <template v-for="(item, index) in stats_list" :key="index">
                        <div v-if="config.includes(item.id)" class="tc">
                            <div class="mb-6" :style="stats_number_style">{{ item.value }}</div>
                            <div :style="stats_name_style">{{ item.name }}</div>
                        </div>
                    </template>
                </div>
            </div>

            <!-- 样式二：左头像 + 右图标 + 统计 + 双入口 -->
            <div v-else-if="theme === '1'" class="user-info-theme1 re" :style="content_padding_style">
                <div class="flex-row jc-sb align-c mb-18">
                    <div class="flex-1 flex-row align-c gap-12 oh">
                        <img class="round flex-shrink" :src="avatar_image" :width="base_data.user_avatar_size" :height="base_data.user_avatar_size" />
                        <div class="flex-col gap-6 oh">
                            <div class="fw-b text-line-1" :style="user_name_style">这里是昵称</div>
                            <div v-if="id_bool" class="id-chip text-line-1" :style="number_code_style">{{ member_code_text }}</div>
                        </div>
                    </div>
                    <div class="flex-row align-c flex-shrink" :class="'gap-' + base_data.img_space">
                        <div v-for="(item, index) in icon_setting" :key="index" :style="{ width: base_data.img_size + 'px', height: base_data.img_size + 'px' }">
                            <image-empty v-if="item.img.length > 0" v-model="item.img[0]" :error-img-style="'width: ' + Number(base_data.img_size) / 2 + 'px;height:' + Number(base_data.img_size) / 2 + 'px;'"></image-empty>
                            <icon v-else :name="item.icon || 'setup'" :size="base_data.img_size + ''" :color="icon_color"></icon>
                        </div>
                    </div>
                </div>
                <div v-if="show_stats" class="flex-row jc-sa align-c mb-16 stats-box" :style="stats_box_style">
                    <template v-for="(item, index) in stats_list" :key="index">
                        <div v-if="config.includes(item.id)" class="tc">
                            <div class="mb-4" :style="stats_number_style">{{ item.value }}</div>
                            <div :style="stats_name_style">{{ item.name }}</div>
                        </div>
                    </template>
                </div>
                <entrance-dual
                    :list="entrance_list"
                    :columns="entrance_columns"
                    :icon-position="entrance_icon_position"
                    :padding="entrance_padding"
                    :bg-style="entrance_bg_style"
                    :divider-v-color="base_data.entrance_divider_v_color"
                    :divider-v-width="base_data.entrance_divider_v_width"
                    :divider-v-margin="base_data.entrance_divider_v_margin"
                    :divider-h-color="base_data.entrance_divider_h_color"
                    :divider-h-height="base_data.entrance_divider_h_height"
                    :divider-h-margin="base_data.entrance_divider_h_margin"
                    :title-style="entrance_title_style"
                    :desc-style="entrance_desc_style"
                />
            </div>

            <!-- 样式三：左昵称 + 右头像 + 统计 + 双入口 -->
            <div v-else-if="theme === '2'" class="user-info-theme2 re" :style="content_padding_style">
                <div class="flex-row jc-sb align-c mb-18">
                    <div class="flex-1 flex-col gap-6 oh">
                        <div class="fw-b text-line-1" :style="user_name_style">这里是昵称</div>
                        <div v-if="id_bool" class="id-chip text-line-1" :style="number_code_style">{{ member_code_text }}</div>
                    </div>
                    <img class="round flex-shrink" :src="avatar_image" :width="base_data.user_avatar_size" :height="base_data.user_avatar_size" />
                </div>
                <div v-if="show_stats" class="flex-row jc-sa align-c mb-16 stats-box" :style="stats_box_style">
                    <template v-for="(item, index) in stats_list" :key="index">
                        <div v-if="config.includes(item.id)" class="tc">
                            <div class="mb-4" :style="stats_number_style">{{ item.value }}</div>
                            <div :style="stats_name_style">{{ item.name }}</div>
                        </div>
                    </template>
                </div>
                <entrance-dual
                    :list="entrance_list"
                    :columns="entrance_columns"
                    :icon-position="entrance_icon_position"
                    :padding="entrance_padding"
                    :bg-style="entrance_bg_style"
                    :divider-v-color="base_data.entrance_divider_v_color"
                    :divider-v-width="base_data.entrance_divider_v_width"
                    :divider-v-margin="base_data.entrance_divider_v_margin"
                    :divider-h-color="base_data.entrance_divider_h_color"
                    :divider-h-height="base_data.entrance_divider_h_height"
                    :divider-h-margin="base_data.entrance_divider_h_margin"
                    :title-style="entrance_title_style"
                    :desc-style="entrance_desc_style"
                />
            </div>

            <!-- 样式四：居中头像 + 统计 + 双入口 -->
            <div v-else-if="theme === '3'" class="user-info-theme3 re" :style="content_padding_style">
                <div class="flex-row jc-e mb-8" :class="'gap-' + base_data.img_space">
                    <div v-for="(item, index) in icon_setting" :key="index" :style="{ width: base_data.img_size + 'px', height: base_data.img_size + 'px' }">
                        <image-empty v-if="item.img.length > 0" v-model="item.img[0]" :error-img-style="'width: ' + Number(base_data.img_size) / 2 + 'px;height:' + Number(base_data.img_size) / 2 + 'px;'"></image-empty>
                        <icon v-else :name="item.icon || 'setup'" :size="base_data.img_size + ''" :color="icon_color"></icon>
                    </div>
                </div>
                <div class="flex-col align-c gap-8 mb-16 profile-box" :style="profile_box_style">
                    <img class="round" :src="avatar_image" :width="base_data.user_avatar_size" :height="base_data.user_avatar_size" />
                    <div class="fw-b" :style="user_name_style">这里是昵称</div>
                    <div v-if="id_bool" class="id-chip" :style="number_code_style">{{ member_code_text }}</div>
                </div>
                <div v-if="show_stats" class="flex-row jc-sa align-c mb-16 stats-box" :style="stats_box_style">
                    <template v-for="(item, index) in stats_list" :key="index">
                        <div v-if="config.includes(item.id)" class="tc">
                            <div class="mb-4" :style="stats_number_style">{{ item.value }}</div>
                            <div :style="stats_name_style">{{ item.name }}</div>
                        </div>
                    </template>
                </div>
                <entrance-dual
                    :list="entrance_list"
                    :columns="entrance_columns"
                    :icon-position="entrance_icon_position"
                    :padding="entrance_padding"
                    :bg-style="entrance_bg_style"
                    :divider-v-color="base_data.entrance_divider_v_color"
                    :divider-v-width="base_data.entrance_divider_v_width"
                    :divider-v-margin="base_data.entrance_divider_v_margin"
                    :divider-h-color="base_data.entrance_divider_h_color"
                    :divider-h-height="base_data.entrance_divider_h_height"
                    :divider-h-margin="base_data.entrance_divider_h_margin"
                    :title-style="entrance_title_style"
                    :desc-style="entrance_desc_style"
                />
            </div>

            <!-- 样式五：双顶卡（用户 | 右侧卡片可选）+ 底入口；无右侧时可配顶部图标 -->
            <div v-else-if="theme === '4'" class="user-info-theme4 re" :style="content_padding_style">
                <div class="flex-row gap-10 mb-12">
                    <div class="flex-1 flex-row align-c gap-10 top-card profile-box" :style="profile_box_style">
                        <img class="round flex-shrink" :src="avatar_image" :width="Math.min(Number(base_data.user_avatar_size), 48)" :height="Math.min(Number(base_data.user_avatar_size), 48)" />
                        <div class="flex-col gap-4 oh flex-1">
                            <div class="fw-b text-line-1" :style="dark_name_style">这里是昵称</div>
                            <div v-if="id_bool" class="id-chip text-line-1" :style="number_code_style">{{ member_code_text }}</div>
                        </div>
                        <div v-if="!side_card" class="flex-row align-c flex-shrink" :class="'gap-' + base_data.img_space">
                            <div v-for="(item, index) in icon_setting" :key="index" :style="{ width: base_data.img_size + 'px', height: base_data.img_size + 'px' }">
                                <image-empty v-if="item.img.length > 0" v-model="item.img[0]" :error-img-style="'width: ' + Number(base_data.img_size) / 2 + 'px;height:' + Number(base_data.img_size) / 2 + 'px;'"></image-empty>
                                <icon v-else :name="item.icon || 'setup'" :size="base_data.img_size + ''" :color="icon_color"></icon>
                            </div>
                        </div>
                    </div>
                    <div v-if="side_card" class="flex-1 flex-col jc-sb top-card" :style="side_box_style">
                        <div>
                            <div class="fw-b mb-4" :style="side_title_style">{{ side_card.title || '积分商城' }}</div>
                            <div :style="side_desc_style">{{ side_card.desc || '积分可换好物' }} ></div>
                        </div>
                        <div class="flex-row jc-e mt-6">
                            <image-empty v-if="side_card.img?.length > 0" v-model="side_card.img[0]" class="side-img" error-img-style="width:36px;height:36px;"></image-empty>
                            <div v-else class="side-fallback flex-row align-c jc-c">
                                <icon :name="side_card.icon || 'shop'" size="28" color="EA7E3F"></icon>
                            </div>
                        </div>
                    </div>
                </div>
                <entrance-dual
                    :list="entrance_list"
                    :columns="entrance_columns"
                    :icon-position="entrance_icon_position"
                    :padding="entrance_padding"
                    :bg-style="entrance_bg_style"
                    :divider-v-color="base_data.entrance_divider_v_color"
                    :divider-v-width="base_data.entrance_divider_v_width"
                    :divider-v-margin="base_data.entrance_divider_v_margin"
                    :divider-h-color="base_data.entrance_divider_h_color"
                    :divider-h-height="base_data.entrance_divider_h_height"
                    :divider-h-margin="base_data.entrance_divider_h_margin"
                    :title-style="entrance_title_style"
                    :desc-style="entrance_desc_style"
                />
            </div>

            <!-- 样式六：白卡叠头像 + 底双入口（顶部留白避免 overflow:hidden 裁切） -->
            <div v-else-if="theme === '5'" class="user-info-theme5 re" :style="theme5_wrap_style">
                <div class="profile-card re mb-12 profile-box" :style="profile_box_style">
                    <img
                        class="round avatar-float"
                        :src="avatar_image"
                        :width="base_data.user_avatar_size"
                        :height="base_data.user_avatar_size"
                        :style="theme5_avatar_style"
                    />
                    <div class="flex-row jc-sb align-c plr-14 profile-body" :style="theme5_body_style">
                        <div class="flex-1 flex-col gap-4 oh">
                            <div class="fw-b text-line-1" :style="dark_name_style">这里是昵称</div>
                            <div v-if="id_bool" class="id-chip text-line-1" :style="number_code_style">{{ member_code_text }}</div>
                        </div>
                        <div class="flex-row align-c flex-shrink" :class="'gap-' + base_data.img_space">
                            <div v-for="(item, index) in icon_setting" :key="index" :style="{ width: base_data.img_size + 'px', height: base_data.img_size + 'px' }">
                                <image-empty v-if="item.img.length > 0" v-model="item.img[0]" :error-img-style="'width: ' + Number(base_data.img_size) / 2 + 'px;height:' + Number(base_data.img_size) / 2 + 'px;'"></image-empty>
                                <icon v-else :name="item.icon || 'setup'" :size="base_data.img_size + ''" :color="icon_color"></icon>
                            </div>
                        </div>
                    </div>
                </div>
                <entrance-dual
                    :list="entrance_list"
                    :columns="entrance_columns"
                    :icon-position="entrance_icon_position"
                    :padding="entrance_padding"
                    :bg-style="entrance_bg_style"
                    :divider-v-color="base_data.entrance_divider_v_color"
                    :divider-v-width="base_data.entrance_divider_v_width"
                    :divider-v-margin="base_data.entrance_divider_v_margin"
                    :divider-h-color="base_data.entrance_divider_h_color"
                    :divider-h-height="base_data.entrance_divider_h_height"
                    :divider-h-margin="base_data.entrance_divider_h_margin"
                    :title-style="entrance_title_style"
                    :desc-style="entrance_desc_style"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { common_styles_computer, gradient_computer, common_img_computer, padding_computer, radius_computer, background_computer } from '@/utils';
import { commonStore } from '@/store';
import { isEmpty } from 'lodash';
import EntranceDual from './components/entrance-dual.vue';
import { ensure_user_info_blocks, ensure_user_info_content_box, ensure_user_info_entrance_links, ensure_user_info_id_box, place_theme_bg_on_content, unify_user_info_id_chip, user_info_block_default } from '@/config/const/user-info';

const common_store = commonStore();

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const theme = ref('0');
const style_container = ref('');
const style_img_container = ref('');
const id_bool = ref(true);
const stats_list = reactive([
    { id: 'order_count', name: '订单总数', value: '100' },
    { id: 'goods_favor_count', name: '商品收藏', value: '10' },
    { id: 'goods_browse_count', name: '我的足迹', value: '1000' },
    { id: 'integral_number', name: '积分', value: '3000' },
]);
const stats_sample: Record<string, string> = {
    wallet_number: '200',
    coupon_count: '2888',
};

interface icon_params {
    id: string;
    img: uploadList[];
    icon: string;
    link: pageLinkList;
}

const avatar_image = ref(common_store.common.config.attachment_host + `/static/diy/images/components/model-user-info/avatar.png`);

const config = ref<string[]>(['order_count', 'goods_favor_count', 'goods_browse_count', 'integral_number']);
const icon_setting = ref<icon_params[]>([]);
const entrance_list = ref<any[]>([]);
const entrance_layout = ref('2');
const entrance_icon_position = ref('right');
const side_card = ref<any>(null);
const entrance_columns = computed(() => (entrance_layout.value === '1' ? 1 : 2));

const base_data = reactive({
    user_avatar_size: '60',
    user_name_color: 'rgba(0, 0, 0, 1)',
    user_name_weight: 'bold',
    user_name_size: 16,
    number_code_color_list: [
        { color: 'rgba(255, 196, 84, 1)', color_percentage: undefined },
        { color: 'rgba(255, 228, 160, 1)', color_percentage: undefined },
    ],
    number_code_color: 'rgba(120, 72, 16, 1)',
    number_code_direction: '90deg',
    number_code_weight: 'bold',
    number_code_size: 12,
    img_size: '23',
    img_space: '25',
    stats_name_color: 'rgba(0, 0, 0, 1)',
    stats_name_weight: '400',
    stats_name_size: 12,
    stats_number_color: 'rgba(0, 0, 0, 1)',
    stats_number_weight: 'bold',
    stats_number_size: 16,
    entrance_title_color: 'rgba(51, 51, 51, 1)',
    entrance_title_size: 14,
    entrance_desc_color: 'rgba(234, 126, 63, 1)',
    entrance_desc_size: 11,
    entrance_radius: 12,
    entrance_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }] as color_list[],
    entrance_direction: '180deg',
    entrance_divider_v_color: 'rgba(240, 240, 240, 1)',
    entrance_divider_v_width: 1,
    entrance_divider_v_margin: { margin: 0, margin_top: 24, margin_bottom: 24, margin_left: 12, margin_right: 12 },
    entrance_divider_h_color: 'rgba(240, 240, 240, 1)',
    entrance_divider_h_height: 1,
    entrance_divider_h_margin: { margin: 0, margin_top: 12, margin_bottom: 12, margin_left: 0, margin_right: 0 },
});

const user_name_style = ref('');
const number_code_style = ref('');
const member_code_text = ref('ID 14512349876');
const stats_name_style = ref('');
const stats_number_style = ref('');
const entrance_title_style = ref('');
const entrance_desc_style = ref('');
const entrance_bg_style = ref('background:#fff;');
const entrance_padding = ref({ padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 12, padding_right: 12 });
const stats_box_style = ref('');
const profile_box_style = ref('');
const side_box_style = ref('');
const side_title_style = ref('');
const side_desc_style = ref('');
const dark_name_style = ref('');
const icon_color = ref('f');
const theme5_wrap_style = ref('');
const theme5_avatar_style = ref('');
const theme5_body_style = ref('');
const content_padding_style = ref('');

const show_stats = computed(() => stats_list.some((item) => config.value.includes(item.id)));

const default_content_padding = {
    padding: 16,
    padding_top: 16,
    padding_bottom: 16,
    padding_left: 16,
    padding_right: 16,
};
const zero_radius = { radius: 0, radius_top_left: 0, radius_top_right: 0, radius_bottom_right: 0, radius_bottom_left: 0 };
const content_box_style = (style: any, pad: Record<string, number>) => {
    const list = Array.isArray(style?.content_color_list) ? style.content_color_list : [{ color: '' }];
    const radius = style?.content_radius && typeof style.content_radius === 'object' ? style.content_radius : zero_radius;
    const img = Array.isArray(style?.content_background_img) ? style.content_background_img : [];
    return (
        gradient_computer({ color_list: list, direction: style?.content_direction || '180deg' }) +
        background_computer({ background_img: img, background_img_style: style?.content_background_img_style || '2' }) +
        padding_computer(pad) +
        radius_computer(radius)
    );
};

watch(
    props.value,
    (newVal) => {
        const content = newVal?.content;
        const new_style = newVal?.style;
        const theme_key = String(content?.theme ?? '0');
        ensure_user_info_entrance_links(content);
        if (new_style) {
            ensure_user_info_content_box(new_style);
            ensure_user_info_id_box(new_style, theme_key);
            unify_user_info_id_chip(new_style);
            ensure_user_info_blocks(new_style, theme_key);
            place_theme_bg_on_content(new_style, theme_key);
        }
        const plugin_stats = (Array.isArray(common_store.common.user_info_stats) ? common_store.common.user_info_stats : [])
            .filter((item: any) => item && item.value)
            .map((item: any) => ({ id: item.value, name: item.name || item.value, value: stats_sample[item.value] || '0' }));
        stats_list.splice(0, stats_list.length, ...[
            { id: 'order_count', name: '订单总数', value: '100' },
            { id: 'goods_favor_count', name: '商品收藏', value: '10' },
            { id: 'goods_browse_count', name: '我的足迹', value: '1000' },
            { id: 'integral_number', name: '积分', value: '3000' },
            ...plugin_stats,
        ]);
        if (content) {
            theme.value = content.theme ?? '0';
            config.value = content.config || [];
            icon_setting.value = Array.isArray(content.icon_setting) ? content.icon_setting : [];
            // 样式五/六无展示开关，ID 固定展示；其余跟随 config
            id_bool.value = ['4', '5'].includes(theme.value) || config.value.includes('number_code');
            entrance_list.value = Array.isArray(content.entrance_list) ? content.entrance_list : [];
            entrance_layout.value = content.entrance_layout ?? '2';
            entrance_icon_position.value = content.entrance_icon_position ?? 'right';
            // 兼容旧 side_card；side_list 为空表示已删除
            if (Array.isArray(content.side_list)) {
                side_card.value = content.side_list.length > 0 ? content.side_list[0] : null;
            } else if (!isEmpty(content.side_card)) {
                side_card.value = content.side_card;
            } else {
                side_card.value = null;
            }
        }
        if (new_style) {
            Object.assign(base_data, {
                user_avatar_size: new_style.user_avatar_size ?? base_data.user_avatar_size,
                user_name_color: new_style.user_name_color == null ? '' : new_style.user_name_color,
                user_name_weight: new_style.user_name_weight ?? base_data.user_name_weight,
                user_name_size: new_style.user_name_size ?? base_data.user_name_size,
                number_code_color_list: new_style.number_code_color_list ?? base_data.number_code_color_list,
                number_code_color: new_style.number_code_color == null ? '' : new_style.number_code_color,
                number_code_direction: new_style.number_code_direction ?? base_data.number_code_direction,
                number_code_weight: new_style.number_code_weight ?? base_data.number_code_weight,
                number_code_size: new_style.number_code_size ?? base_data.number_code_size,
                img_size: new_style.img_size ?? base_data.img_size,
                img_space: new_style.img_space ?? base_data.img_space,
                stats_name_color: new_style.stats_name_color ?? base_data.stats_name_color,
                stats_name_weight: new_style.stats_name_weight ?? base_data.stats_name_weight,
                stats_name_size: new_style.stats_name_size ?? base_data.stats_name_size,
                stats_number_color: new_style.stats_number_color ?? base_data.stats_number_color,
                stats_number_weight: new_style.stats_number_weight ?? base_data.stats_number_weight,
                stats_number_size: new_style.stats_number_size ?? base_data.stats_number_size,
                entrance_title_color: new_style.entrance_title_color ?? base_data.entrance_title_color,
                entrance_title_size: new_style.entrance_title_size ?? base_data.entrance_title_size,
                entrance_desc_color: new_style.entrance_desc_color ?? base_data.entrance_desc_color,
                entrance_desc_size: new_style.entrance_desc_size ?? base_data.entrance_desc_size,
                entrance_radius: new_style.entrance_radius ?? base_data.entrance_radius,
                entrance_color_list:
                    Array.isArray(new_style.entrance_color_list) && new_style.entrance_color_list.length > 0
                        ? new_style.entrance_color_list
                        : new_style.entrance_bg_color
                          ? [{ color: new_style.entrance_bg_color, color_percentage: undefined }]
                          : base_data.entrance_color_list,
                entrance_direction: new_style.entrance_direction ?? base_data.entrance_direction,
                entrance_divider_v_color: new_style.entrance_divider_v_color ?? new_style.entrance_divider_color ?? base_data.entrance_divider_v_color,
                entrance_divider_v_width: new_style.entrance_divider_v_width ?? new_style.entrance_divider_v_size ?? new_style.entrance_divider_size ?? base_data.entrance_divider_v_width,
                entrance_divider_v_margin:
                    new_style.entrance_divider_v_margin && typeof new_style.entrance_divider_v_margin === 'object'
                        ? new_style.entrance_divider_v_margin
                        : typeof new_style.entrance_divider_v_margin === 'number'
                          ? {
                                margin: new_style.entrance_divider_v_margin,
                                margin_top: new_style.entrance_divider_v_margin,
                                margin_bottom: new_style.entrance_divider_v_margin,
                                margin_left: new_style.entrance_divider_v_margin,
                                margin_right: new_style.entrance_divider_v_margin,
                            }
                          : base_data.entrance_divider_v_margin,
                entrance_divider_h_color: new_style.entrance_divider_h_color ?? new_style.entrance_divider_color ?? base_data.entrance_divider_h_color,
                entrance_divider_h_height: new_style.entrance_divider_h_height ?? new_style.entrance_divider_h_size ?? new_style.entrance_divider_size ?? base_data.entrance_divider_h_height,
                entrance_divider_h_margin:
                    new_style.entrance_divider_h_margin && typeof new_style.entrance_divider_h_margin === 'object'
                        ? new_style.entrance_divider_h_margin
                        : typeof new_style.entrance_divider_h_margin === 'number'
                          ? {
                                margin: new_style.entrance_divider_h_margin,
                                margin_top: new_style.entrance_divider_h_margin,
                                margin_bottom: new_style.entrance_divider_h_margin,
                                margin_left: new_style.entrance_divider_h_margin,
                                margin_right: new_style.entrance_divider_h_margin,
                            }
                          : base_data.entrance_divider_h_margin,
            });
            style_container.value = common_styles_computer(new_style.common_style);
            style_img_container.value = common_img_computer(new_style.common_style);
            const pad = new_style.content_padding || default_content_padding;
            content_padding_style.value = content_box_style(new_style, pad);

            // 样式六：头像一半叠在白卡上方，外层预留高度避免被 overflow:hidden 裁切
            const avatar_size = Number(base_data.user_avatar_size) || 60;
            const avatar_half = Math.round(avatar_size / 2);
            theme5_wrap_style.value = content_box_style(new_style, {
                ...pad,
                padding_top: (pad.padding_top || 0) + avatar_half,
            });
            theme5_avatar_style.value = `width:${avatar_size}px;height:${avatar_size}px;top:-${avatar_half}px;left:${pad.padding_left || 14}px;`;
            theme5_body_style.value = `padding-left:${avatar_size + 26}px;padding-top:16px;padding-bottom:16px;min-height:${avatar_half + 16}px;`;
        } else {
            content_padding_style.value = padding_computer(default_content_padding);
        }

        const name_color = String(base_data.user_name_color || '');
        const is_light_text = name_color.includes('255, 255, 255') || name_color.toLowerCase() === '#fff' || name_color.toLowerCase() === '#ffffff';
        icon_color.value = is_light_text ? 'f' : '6';

        user_name_style.value = `color:${base_data.user_name_color};font-size:${base_data.user_name_size}px;font-weight:${base_data.user_name_weight};`;
        dark_name_style.value = `color:${base_data.user_name_color};font-size:${base_data.user_name_size}px;font-weight:${base_data.user_name_weight};`;

        const new_gradient_obj = {
            color_list: base_data.number_code_color_list,
            direction: base_data.number_code_direction,
        };
        const id_pad = new_style?.number_code_padding && typeof new_style.number_code_padding === 'object' ? new_style.number_code_padding : { padding: 4, padding_top: 4, padding_bottom: 4, padding_left: 8, padding_right: 8 };
        const id_radius = new_style?.number_code_radius && typeof new_style.number_code_radius === 'object' ? new_style.number_code_radius : { radius: 4, radius_top_left: 4, radius_top_right: 4, radius_bottom_right: 4, radius_bottom_left: 4 };
        if (content && content.number_code_prefix == null) {
            content.number_code_prefix = 'ID';
        }
        const code_prefix = content?.number_code_prefix == null ? 'ID' : String(content.number_code_prefix);
        member_code_text.value = code_prefix === '' ? '14512349876' : code_prefix + ' 14512349876';
        const id_color = base_data.number_code_color === '' ? 'inherit' : base_data.number_code_color;
        number_code_style.value =
            gradient_computer(new_gradient_obj) +
            `color:${id_color};font-size:${base_data.number_code_size}px;font-weight:${base_data.number_code_weight};box-sizing:border-box;` +
            padding_computer(id_pad) +
            radius_computer(id_radius);

        stats_name_style.value = `color:${base_data.stats_name_color};font-size:${base_data.stats_name_size}px;font-weight:${base_data.stats_name_weight};`;
        stats_number_style.value = `color:${base_data.stats_number_color};font-size:${base_data.stats_number_size}px;font-weight:${base_data.stats_number_weight};`;
        entrance_title_style.value = `color:${base_data.entrance_title_color};font-size:${base_data.entrance_title_size}px;font-weight:bold;`;
        entrance_desc_style.value = `color:${base_data.entrance_desc_color};font-size:${base_data.entrance_desc_size}px;`;
        if (new_style) {
            const paint_block = (prefix: 'stats' | 'entrance' | 'profile' | 'side', with_padding: boolean) => {
                const defaults = user_info_block_default(theme_key, prefix);
                const list = Array.isArray(new_style[`${prefix}_color_list`]) ? new_style[`${prefix}_color_list`] : defaults.color_list;
                const img = Array.isArray(new_style[`${prefix}_background_img`]) ? new_style[`${prefix}_background_img`] : [];
                const pad = new_style[`${prefix}_padding`] && typeof new_style[`${prefix}_padding`] === 'object' ? new_style[`${prefix}_padding`] : defaults.padding;
                const radius = new_style[`${prefix}_radius`] && typeof new_style[`${prefix}_radius`] === 'object' ? new_style[`${prefix}_radius`] : defaults.radius;
                return (
                    gradient_computer({ color_list: list, direction: new_style[`${prefix}_direction`] || defaults.direction }) +
                    background_computer({ background_img: img, background_img_style: new_style[`${prefix}_background_img_style`] || '2' }) +
                    (with_padding ? padding_computer(pad) : '') +
                    radius_computer(radius) +
                    'box-sizing:border-box;'
                );
            };
            stats_box_style.value = paint_block('stats', true);
            profile_box_style.value = paint_block('profile', true);
            side_box_style.value = paint_block('side', true);
            entrance_bg_style.value = paint_block('entrance', false);
            entrance_padding.value = new_style.entrance_padding && typeof new_style.entrance_padding === 'object' ? new_style.entrance_padding : user_info_block_default(theme_key, 'entrance').padding;
            const side_title_color = new_style.side_title_color == null ? base_data.entrance_title_color : new_style.side_title_color;
            const side_desc_color = new_style.side_desc_color == null ? base_data.entrance_desc_color : new_style.side_desc_color;
            side_title_style.value = `color:${side_title_color === '' ? 'inherit' : side_title_color};font-size:${new_style.side_title_size ?? base_data.entrance_title_size}px;font-weight:bold;`;
            side_desc_style.value = `color:${side_desc_color === '' ? 'inherit' : side_desc_color};font-size:${new_style.side_desc_size ?? base_data.entrance_desc_size}px;`;
        }
    },
    { immediate: true, deep: true }
);
</script>

<style lang="scss" scoped>
.id-chip {
    width: fit-content;
    max-width: 100%;
}
.stats-box,
.profile-box,
.top-card {
    box-sizing: border-box;
}
.top-card {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    min-height: 7.2rem;
}
.side-img,
.side-fallback {
    width: 3.6rem;
    height: 3.6rem;
    object-fit: contain;
}
.side-fallback {
    border-radius: 8px;
    background: linear-gradient(145deg, #fff3eb, #ffe4d4);
}
.profile-card {
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
}
.avatar-float {
    position: absolute;
    z-index: 2;
    border: 2px solid #fff;
    background: #fff;
    box-sizing: content-box;
}
.bg-f {
    background: #fff;
}
</style>
