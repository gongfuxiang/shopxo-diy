<template>
    <div v-if="has_banner_content" :style="style_container">
        <div :style="style_img_container">
            <!-- 样式一：横条 · 六边形图标 + 标题 | 胶囊按钮 -->
            <div v-if="theme === '0'" class="plugins-vip-open-banner theme0 re" :style="content_bg_style">
                <div class="plugins-vip-open-content-img" :style="content_bg_img_style">
                    <div class="plugins-vip-open-inner flex-row align-c jc-sb gap-10">
                        <div class="flex-row align-c gap-10 oh flex-1">
                            <div v-if="icon_show === '1'" class="hex-icon flex-row align-c jc-c flex-shrink" :style="icon_wrap_style">
                                <plugins-vip-open-icon :img="[]" :size="icon_size" />
                            </div>
                            <div v-if="title_show === '1' || end_time_show === '1'" class="flex-col gap-2 oh flex-1">
                                <div v-if="title_show === '1'" class="text-line-1 fw-n title-chip" :class="{ 'fw-b': title_is_bold }" :style="title_style">{{ mock.title }}</div>
                                <div v-if="end_time_show === '1'" class="text-line-1">
                                    <plugins-vip-open-expire :end-time="mock.end_time" :text-style="end_time_style" />
                                </div>
                            </div>
                        </div>
                        <div v-if="button_show === '1'" class="btn-pill flex-shrink nowrap" :style="button_style">{{ mock.button_text }}</div>
                    </div>
                </div>
            </div>

            <!-- 样式二：暗金 · 大圆标 + 标题剩余时间 | 文字箭头 -->
            <div v-else-if="theme === '1'" class="plugins-vip-open-banner theme1 re" :style="content_bg_style">
                <div class="plugins-vip-open-content-img" :style="content_bg_img_style">
                    <div class="theme1-glow" aria-hidden="true"></div>
                    <div class="plugins-vip-open-inner flex-row align-c jc-sb gap-12">
                        <div class="flex-row align-c gap-12 oh flex-1">
                            <div v-if="icon_show === '1'" class="round-badge flex-row align-c jc-c flex-shrink" :style="icon_wrap_style">
                                <plugins-vip-open-icon :img="[]" :size="icon_size" />
                            </div>
                            <div v-if="title_show === '1' || end_time_show === '1'" class="flex-col gap-4 oh flex-1">
                                <div v-if="title_show === '1'" class="text-line-1 fw-n title-chip" :class="{ 'fw-b': title_is_bold }" :style="title_style">{{ mock.title }}</div>
                                <div v-if="end_time_show === '1'" class="text-line-1">
                                    <plugins-vip-open-expire :end-time="mock.end_time" :text-style="end_time_style" />
                                </div>
                            </div>
                        </div>
                        <div v-if="button_show === '1'" class="btn-text flex-row align-c gap-2 flex-shrink nowrap" :style="button_style">
                            <span>{{ mock.button_text }}</span>
                            <icon name="arrow-right" size="12" :color="button_text_color"></icon>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 样式六：居中卡 · 顶标 + 标题剩余时间 + 底部通栏按钮 -->
            <div v-else-if="theme === '5'" class="plugins-vip-open-banner theme2 re" :style="content_bg_style">
                <div class="plugins-vip-open-content-img" :style="content_bg_img_style">
                    <div class="theme2-ring" aria-hidden="true"></div>
                    <div class="theme2-body flex-col align-c gap-8">
                        <div v-if="icon_show === '1'" class="diamond-icon flex-row align-c jc-c" :style="icon_wrap_style">
                            <plugins-vip-open-icon :img="[]" :size="icon_size" />
                        </div>
                        <div v-if="title_show === '1'" class="tc fw-n title-chip" :class="{ 'fw-b': title_is_bold }" :style="title_style">{{ mock.title }}</div>
                        <div v-if="end_time_show === '1'" class="text-line-1 tc">
                            <plugins-vip-open-expire :end-time="mock.end_time" :text-style="end_time_style" />
                        </div>
                        <div v-if="button_show === '1'" class="btn-bar w tc mt-4" :style="button_style">{{ mock.button_text }}</div>
                    </div>
                </div>
            </div>

            <!-- 样式四：升级进度 · 角标+规则 / 剩余时间 / 进度+按钮 -->
            <div v-else-if="theme === '3'" class="plugins-vip-open-banner theme3 re" :style="content_bg_style">
                <div class="plugins-vip-open-content-img" :style="content_bg_img_style">
                    <div class="flex-col gap-8">
                        <div v-if="icon_show === '1' || title_show === '1' || rules_show === '1'" class="flex-row align-c jc-sb gap-8">
                            <div class="flex-row align-c gap-6 oh flex-1">
                                <div v-if="icon_show === '1'" class="level-icon-badge flex-row align-c jc-c flex-shrink" :style="icon_wrap_style">
                                    <plugins-vip-open-icon :img="[]" :size="icon_size" />
                                </div>
                                <div v-if="title_show === '1'" class="text-line-1 fw-n title-chip" :class="{ 'fw-b': title_is_bold }" :style="title_style">{{ mock.title }}</div>
                            </div>
                            <div v-if="rules_show === '1'" class="rules-link flex-row align-c gap-2 flex-shrink nowrap" :style="rules_box_style">
                                <span :style="rules_style">{{ rules_text }}</span>
                                <image-empty v-if="rules_arrow_img.length" v-model="rules_arrow_img[0]" class="rules-arrow-img" :style="rules_arrow_img_style"></image-empty>
                                <icon v-else-if="rules_arrow_icon" :name="rules_arrow_icon" :size="String(rules_arrow_size)" :color="rules_arrow_color"></icon>
                            </div>
                        </div>
                        <div v-if="end_time_show === '1'" class="text-line-1">
                            <plugins-vip-open-expire :end-time="mock.end_time" :text-style="end_time_style" />
                        </div>
                        <div v-if="progress_show === '1' || button_show === '1'" class="theme3-action flex-row align-c">
                            <div v-if="progress_show === '1'" class="theme3-progress flex-1 flex-col gap-6 oh">
                                <div v-if="mock.progress_tip" class="text-line-1" :style="tip_style">{{ mock.progress_tip }}</div>
                                <div class="progress-line flex-row align-c">
                                    <div class="progress-track" :style="progress_track_style">
                                        <div class="progress-fill" :style="progress_fill_style"></div>
                                    </div>
                                    <div class="progress-percent flex-shrink" :style="percent_style">{{ progress_percent_text }}</div>
                                </div>
                            </div>
                            <div v-if="button_show === '1'" class="theme3-btn btn-pill flex-row align-c gap-2 flex-shrink nowrap" :style="button_style">
                                <span>{{ mock.button_text }}</span>
                                <icon name="arrow-right" size="11" :color="button_text_color"></icon>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 样式五：解锁进度 · 图标+标题 | 按钮 / 进度+规则 -->
            <div v-else-if="theme === '4'" class="plugins-vip-open-banner theme4 re" :style="content_bg_style">
                <div class="plugins-vip-open-content-img" :style="content_bg_img_style">
                    <div class="flex-col gap-10">
                        <div v-if="icon_show === '1' || title_show === '1' || end_time_show === '1' || button_show === '1'" class="flex-row align-c jc-sb gap-10">
                            <div class="flex-row align-c gap-8 oh flex-1">
                                <div v-if="icon_show === '1'" class="shield-icon flex-row align-c jc-c flex-shrink" :style="icon_wrap_style">
                                    <plugins-vip-open-icon :img="[]" :size="icon_size" />
                                </div>
                                <div v-if="title_show === '1' || end_time_show === '1'" class="flex-col gap-2 oh flex-1">
                                    <div v-if="title_show === '1'" class="text-line-1 fw-n title-chip" :class="{ 'fw-b': title_is_bold }" :style="title_style">{{ mock.title }}</div>
                                    <div v-if="end_time_show === '1'" class="text-line-1 size-11">
                                        <plugins-vip-open-expire :end-time="mock.end_time" :text-style="end_time_style" />
                                    </div>
                                </div>
                            </div>
                            <div v-if="button_show === '1'" class="btn-pill flex-row align-c gap-2 flex-shrink nowrap" :style="button_style">
                                <span>{{ mock.button_text }}</span>
                                <icon name="arrow-right" size="11" :color="button_text_color"></icon>
                            </div>
                        </div>
                        <div v-if="progress_show === '1'" class="flex-col gap-6">
                            <div class="progress-line flex-row align-c">
                                <div class="progress-track" :style="progress_track_style">
                                    <div class="progress-fill" :style="progress_fill_style"></div>
                                </div>
                                <div class="progress-percent flex-shrink" :style="percent_style">{{ progress_percent_text }}</div>
                            </div>
                            <div class="flex-row align-c jc-sb gap-8">
                                <div v-if="mock.progress_tip" class="text-line-1 flex-1" :style="tip_style">{{ mock.progress_tip }}</div>
                                <div v-if="rules_show === '1'" class="rules-link flex-row align-c gap-2 flex-shrink nowrap" :style="rules_box_style">
                                    <span :style="rules_style">{{ rules_text }}</span>
                                    <image-empty v-if="rules_arrow_img.length" v-model="rules_arrow_img[0]" class="rules-arrow-img" :style="rules_arrow_img_style"></image-empty>
                                    <icon v-else-if="rules_arrow_icon" :name="rules_arrow_icon" :size="String(rules_arrow_size)" :color="rules_arrow_color"></icon>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 样式三：弧底卡 · 等级图标+标题剩余时间 | 金色胶囊 -->
            <div v-else-if="theme === '2'" class="plugins-vip-open-banner theme5 re" :style="content_bg_style">
                <div class="plugins-vip-open-content-img" :style="content_bg_img_style">
                    <div class="plugins-vip-open-inner flex-row align-c jc-sb gap-12">
                        <div class="flex-row align-c gap-10 oh flex-1">
                            <div v-if="icon_show === '1'" class="hex-icon flex-row align-c jc-c flex-shrink" :style="icon_wrap_style">
                                <plugins-vip-open-icon :img="[]" :size="icon_size" />
                            </div>
                            <div v-if="title_show === '1' || end_time_show === '1'" class="flex-col gap-4 oh flex-1">
                                <div v-if="title_show === '1'" class="text-line-1 fw-n title-chip" :class="{ 'fw-b': title_is_bold }" :style="title_style">{{ mock.title }}</div>
                                <div v-if="end_time_show === '1'" class="text-line-1">
                                    <plugins-vip-open-expire :end-time="mock.end_time" :text-style="end_time_style" />
                                </div>
                            </div>
                        </div>
                        <div v-if="button_show === '1'" class="btn-pill flex-row align-c gap-2 flex-shrink nowrap" :style="button_style">
                            <span>{{ mock.button_text }}</span>
                            <icon name="arrow-right" size="11" :color="button_text_color"></icon>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer, border_computer } from '@/utils';
import { fill_corner_radius } from '@/utils/common';
import { plugins_vip_open_theme_background } from '@/config/const/plugins-vip-open';
import PluginsVipOpenIcon from './components/plugins-vip-open-icon.vue';
import PluginsVipOpenExpire from './components/plugins-vip-open-expire.vue';

/** DIY 预览演示数据（正式环境由后台下发） */
const MOCK_BY_THEME: Record<string, { title: string; desc: string; button_text: string; level_tag: string; progress_tip: string; progress_percent: number; rules_text: string; end_time: string }> = {
    '0': {
        title: '会员等级名称',
        desc: '尊享专属权益',
        button_text: '连续开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '1': {
        title: '会员等级名称',
        desc: '尊享专属权益',
        button_text: '连续开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '2': {
        title: '会员等级名称',
        desc: '尊享专属权益',
        button_text: '连续开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '3': {
        title: '会员等级名称',
        desc: '购物或邀请好友可以提升等级',
        button_text: '连续开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '4': {
        title: '会员等级名称',
        desc: '青铜会员购物享95折优惠',
        button_text: '连续开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '5': {
        title: '会员等级名称',
        desc: '青铜会员购物享95折优惠',
        button_text: '连续开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
};

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const theme = ref('0');
const title_show = ref('1');
const icon_show = ref('1');
const button_show = ref('1');
const progress_show = ref('1');
const rules_show = ref('1');
const level_tag_show = ref('1');
const end_time_show = ref('1');
const mock = ref(MOCK_BY_THEME['0']);
/** 样式二原先和样式三一样是近黑渐变，只替换这一组默认色 */
const is_old_theme1_background = (style: Record<string, any>) => {
    const list = style?.content_color_list;
    if (!Array.isArray(list) || list.length !== 3) {
        return false;
    }
    const colors = list.map((item) => String(item?.color || '').replace(/\s+/g, ''));
    return colors.join('|') === 'rgba(31,31,31,1)|rgba(44,36,24,1)|rgba(26,26,26,1)';
};
/** 全部显示项关闭时不渲染内容区，避免留下空底占位 */
const has_banner_content = computed(() => {
    const t = theme.value;
    if (title_show.value === '1') {
        return true;
    }
    if (button_show.value === '1') {
        return true;
    }
    if (end_time_show.value === '1') {
        return true;
    }
    if (icon_show.value === '1' && ['0', '1', '2', '3', '4', '5'].includes(t)) {
        return true;
    }
    if (progress_show.value === '1' && ['3', '4'].includes(t)) {
        return true;
    }
    if (rules_show.value === '1' && t === '3') {
        return true;
    }
    return false;
});
const style_container = ref('');
const style_img_container = ref('');
const title_style = ref('');
const title_is_bold = ref(false);
const end_time_style = ref('');
const percent_style = ref('');
const progress_percent_text = computed(() => {
    const n = Number(mock.value.progress_percent);
    const value = Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 0;
    return `${value}%`;
});
const button_style = ref('');
const tip_style = ref('');
const rules_style = ref('');
const rules_box_style = ref('');
const rules_text = ref('规则');
const rules_arrow_icon = ref('arrow-right');
const rules_arrow_img = ref<uploadList[]>([]);
const rules_arrow_img_style = ref('');
const rules_arrow_color = ref('rgba(255,255,255,0.9)');
const rules_arrow_size = ref(10);
const progress_track_style = ref('');
const progress_fill_style = ref('');
const content_bg_style = ref('');
const content_bg_img_style = ref('');
const icon_wrap_style = ref('');
const icon_size = ref(32);
const button_text_color = ref('#e8d3b0');

watch(
    props.value,
    (newVal) => {
        const content = newVal?.content;
        const new_style = newVal?.style;
        if (content) {
            theme.value = content.theme ?? '0';
            if (content.title_show !== '1') {
                content.title_show = '1';
            }
            if (content.end_time_show !== '1') {
                content.end_time_show = '1';
            }
            title_show.value = '1';
            icon_show.value = content.icon_show ?? '1';
            button_show.value = content.button_show ?? '1';
            progress_show.value = content.progress_show ?? '1';
            rules_show.value = content.rules_show ?? '1';
            if (content.rules_text == null) {
                content.rules_text = '规则';
            }
            rules_text.value = content.rules_text;
            if (!Array.isArray(content.rules_arrow_img)) {
                content.rules_arrow_img = [];
            }
            if (content.rules_arrow_icon == null) {
                content.rules_arrow_icon = content.rules_arrow_show === '0' ? '' : 'arrow-right';
            }
            rules_arrow_icon.value = content.rules_arrow_icon;
            rules_arrow_img.value = content.rules_arrow_img;
            level_tag_show.value = content.level_tag_show ?? '1';
            end_time_show.value = '1';
            mock.value = MOCK_BY_THEME[theme.value] || MOCK_BY_THEME['0'];
        }
        if (new_style) {
            if (theme.value === '1' && is_old_theme1_background(new_style)) {
                new_style.content_color_list = [
                    { color: 'rgba(74, 46, 18, 1)', color_percentage: undefined },
                    { color: 'rgba(156, 108, 48, 1)', color_percentage: undefined },
                    { color: 'rgba(52, 32, 14, 1)', color_percentage: undefined },
                ];
                new_style.content_direction = '90deg';
            }
            style_container.value = common_styles_computer(new_style.common_style);
            style_img_container.value = common_img_computer(new_style.common_style);
            if (new_style.content_bg_img_ready !== '1') {
                const img = new_style.content_background_img;
                const empty = !Array.isArray(img) || img.length === 0;
                if (theme.value === '0' && empty) {
                    new_style.content_background_img = plugins_vip_open_theme_background('0');
                    new_style.content_background_img_style = '4';
                }
                new_style.content_bg_img_ready = '1';
            }
            fill_corner_radius(new_style, 'banner_radius', 10);
            content_bg_style.value =
                gradient_computer({
                    color_list: new_style.content_color_list || [],
                    direction: new_style.content_direction || '90deg',
                }) +
                radius_computer(new_style.banner_radius) +
                'overflow:hidden;';
            content_bg_img_style.value =
                background_computer({
                    background_img: new_style.content_background_img || [],
                    background_img_style: new_style.content_background_img_style || '0',
                }) +
                padding_computer(
                    new_style.content_padding || {
                        padding: 12,
                        padding_top: 12,
                        padding_bottom: 12,
                        padding_left: 14,
                        padding_right: 14,
                    }
                );
            title_is_bold.value = String(new_style.title_bold) === '1';
            if (new_style.title_bg_color == null) {
                if (theme.value === '3' && new_style.title_color === 'rgba(80, 45, 10, 1)') {
                    new_style.title_color = 'rgba(255, 248, 232, 1)';
                }
                new_style.title_bg_color = theme.value === '3' ? 'rgba(80, 45, 10, 0.55)' : '';
            }
            if (!new_style.title_padding || typeof new_style.title_padding !== 'object') {
                new_style.title_padding = theme.value === '3'
                    ? { padding: 0, padding_top: 1, padding_right: 5, padding_bottom: 1, padding_left: 5 }
                    : { padding: 0, padding_top: 0, padding_right: 0, padding_bottom: 0, padding_left: 0 };
            }
            fill_corner_radius(new_style, 'title_radius', theme.value === '3' ? 4 : 0);
            if (theme.value === '3' && new_style.title_size_ready !== '1') {
                const title_size = Number(new_style.title_size);
                if (new_style.title_size == null || new_style.title_size === '' || title_size === 15) {
                    new_style.title_size = 12;
                }
                new_style.title_size_ready = '1';
            }
            const title_bg = new_style.title_bg_color ? `background:${new_style.title_bg_color};` : '';
            const title_size = Number(new_style.title_size) || (theme.value === '3' ? 12 : 15);
            title_style.value = `color:${new_style.title_color || '#333'};font-size:${title_size}px;line-height:1.4;box-sizing:border-box;${title_bg}${padding_computer(new_style.title_padding)}${radius_computer(new_style.title_radius)}`;
            end_time_style.value = `color:${new_style.end_time_color || new_style.desc_color || 'rgba(120,100,70,1)'};font-size:${new_style.end_time_size || 11}px;`;
            if (new_style.progress_percent_color == null || new_style.progress_percent_color === '') {
                new_style.progress_percent_color = new_style.tip_color || 'rgba(120, 70, 30, 0.9)';
            }
            if (new_style.progress_percent_size == null || new_style.progress_percent_size === '') {
                new_style.progress_percent_size = 11;
            }
            percent_style.value = `color:${new_style.progress_percent_color};font-size:${new_style.progress_percent_size}px;`;
            if (new_style.tip_size == null || new_style.tip_size === '') {
                new_style.tip_size = 11;
            }
            tip_style.value = `color:${new_style.tip_color || 'rgba(255,255,255,0.85)'};font-size:${new_style.tip_size}px;`;
            if (new_style.rules_size == null || new_style.rules_size === '') {
                new_style.rules_size = 11;
            }
            if (new_style.rules_arrow_size == null || new_style.rules_arrow_size === '') {
                new_style.rules_arrow_size = 10;
            }
            if (new_style.rules_arrow_color == null) {
                new_style.rules_arrow_color = new_style.rules_color || 'rgba(255,255,255,0.9)';
            }
            rules_style.value = `color:${new_style.rules_color || 'rgba(255,255,255,0.9)'};font-size:${new_style.rules_size}px;`;
            if (new_style.rules_bg_color == null) {
                new_style.rules_bg_color = '';
            }
            if (!new_style.rules_padding || typeof new_style.rules_padding !== 'object') {
                new_style.rules_padding = { padding: 0, padding_top: 0, padding_right: 0, padding_bottom: 0, padding_left: 0 };
            }
            fill_corner_radius(new_style, 'rules_radius', 0);
            if (new_style.rules_border_is_show == null || new_style.rules_border_is_show === '') {
                new_style.rules_border_is_show = '0';
            }
            if (!new_style.rules_border_style) {
                new_style.rules_border_style = 'solid';
            }
            if (new_style.rules_border_color == null) {
                new_style.rules_border_color = new_style.rules_color || 'rgba(255,255,255,0.9)';
            }
            if (!new_style.rules_border_size || typeof new_style.rules_border_size !== 'object') {
                new_style.rules_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
            }
            const rules_bg = new_style.rules_bg_color ? `background:${new_style.rules_bg_color};` : '';
            const rules_border = border_computer({
                border_is_show: new_style.rules_border_is_show,
                border_color: new_style.rules_border_color,
                border_style: new_style.rules_border_style,
                border_size: new_style.rules_border_size,
            });
            rules_box_style.value = `box-sizing:border-box;${rules_bg}${padding_computer(new_style.rules_padding)}${radius_computer(new_style.rules_radius)}${rules_border}`;
            rules_arrow_color.value = new_style.rules_arrow_color;
            rules_arrow_size.value = Number(new_style.rules_arrow_size) || 10;
            rules_arrow_img_style.value = `width:${rules_arrow_size.value}px;height:${rules_arrow_size.value}px;`;
            button_text_color.value = new_style.button_text_color || '#e8d3b0';
            fill_corner_radius(new_style, 'button_radius', 100);
            const button_border = border_computer({
                border_is_show: new_style.button_border_is_show || '0',
                border_color: new_style.button_border_color || 'rgba(51, 51, 51, 1)',
                border_style: new_style.button_border_style || 'solid',
                border_size: new_style.button_border_size || { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 },
            });
            /** 空字符串是用户清空，保持透明；只有没设过才用默认色 */
            const button_bg = new_style.button_bg_color == null ? 'rgba(51, 51, 51, 1)' : new_style.button_bg_color || 'transparent';
            if (!new_style.button_padding || typeof new_style.button_padding !== 'object') {
                new_style.button_padding = { padding: 0, padding_top: 5, padding_right: 11, padding_bottom: 5, padding_left: 11 };
            }
            button_style.value = `background:${button_bg};color:${button_text_color.value};font-size:${new_style.button_size || 12}px;box-sizing:border-box;${padding_computer(new_style.button_padding)}${radius_computer(new_style.button_radius)}${button_border}`;
            const track = new_style.progress_bg_color || 'rgba(255,255,255,0.35)';
            const fill = new_style.progress_fill_color || 'rgba(255,140,60,1)';
            const percent = mock.value.progress_percent ?? 45;
            progress_track_style.value = `background:${track};`;
            progress_fill_style.value = `background:${fill};width:${percent}%;`;
            const size_by_theme: Record<string, number> = { '0': 32, '1': 44, '4': 24, '5': 44 };
            const size_num = Number(new_style.icon_size);
            icon_size.value = Number.isFinite(size_num) && size_num > 0 ? size_num : size_by_theme[theme.value] ?? 32;
            icon_wrap_style.value = `width:${icon_size.value}px;height:${icon_size.value}px;`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.plugins-vip-open-banner {
    position: relative;
    overflow: hidden;
}
.plugins-vip-open-content-img {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: inherit;
}
.plugins-vip-open-inner {
    position: relative;
    z-index: 1;
}
.btn-pill {
    line-height: 1.2;
}
.btn-text {
    line-height: 1.2;
}
.btn-bar {
    line-height: 1.2;
    box-sizing: border-box;
}
.progress-track {
    width: 100%;
    height: 0.4rem;
    border-radius: 999px;
    overflow: hidden;
}
.progress-fill {
    height: 100%;
    border-radius: 999px;
    transition: width 0.2s ease;
}
.rules-link {
    opacity: 0.95;
}

/* —— 样式一：横条 —— */
.theme0 {
    .hex-icon {
        width: 3.2rem;
        height: 3.2rem;
    }
}

/* —— 样式二：暗金圆标 —— */
.theme1 {
    .round-badge {
        width: 4.4rem;
        height: 4.4rem;
    }
    .theme1-glow {
        position: absolute;
        right: -20%;
        top: -40%;
        width: 60%;
        height: 140%;
        background: radial-gradient(ellipse, rgba(255, 255, 255, 0.08), transparent 70%);
        pointer-events: none;
    }
}

/* —— 样式六：居中卡 —— */
.theme2 {
    .theme2-ring {
        position: absolute;
        top: -30%;
        left: 50%;
        transform: translateX(-50%);
        width: 16rem;
        height: 16rem;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.16), transparent 65%);
        pointer-events: none;
    }
    .theme2-body {
        position: relative;
        z-index: 1;
    }
    .diamond-icon {
        width: 4.4rem;
        height: 4.4rem;
    }
}

/* —— 样式四：升级进度 —— */
.title-chip {
    width: fit-content;
    max-width: 100%;
    box-sizing: border-box;
    line-height: 1.4;
}
.progress-line {
    min-width: 0;
    .progress-track {
        flex: 1;
        width: auto;
        min-width: 0;
    }
}
.progress-percent {
    margin-left: 8px;
    line-height: 1;
    white-space: nowrap;
}
.theme3-action {
    .theme3-progress {
        min-width: 0;
    }
    .theme3-progress + .theme3-btn {
        margin-left: 16px;
    }
}
.theme3 {
    .level-badge {
        .level-v {
            width: 1.6rem;
            height: 1.6rem;
            border-radius: 50%;
            background: rgba(120, 70, 20, 0.35);
            color: #5a3a12;
            font-size: 1rem;
            font-weight: 800;
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }
        .level-tag {
            padding: 0.1rem 0.5rem;
            border-radius: 0.4rem;
            background: rgba(80, 45, 10, 0.55);
            color: #fff8e8;
            font-size: 1rem;
            font-weight: 700;
            line-height: 1.4;
        }
    }
}

/* —— 样式五：解锁进度 —— */
.theme4 {
    .shield-icon {
        width: 2.4rem;
        height: 2.4rem;
    }
    .progress-track {
        height: 0.5rem;
    }
}

/* —— 样式三：弧底卡 —— */
.theme5 {
    .hex-icon {
        width: 3.2rem;
        height: 3.2rem;
    }
}
</style>
