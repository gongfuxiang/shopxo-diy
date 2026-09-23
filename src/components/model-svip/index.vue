<template>
    <div v-if="has_banner_content" :style="style_container">
        <div :style="style_img_container">
            <!-- 样式一：横条 · 六边形图标 + 标题 | 胶囊按钮 -->
            <div v-if="theme === '0'" class="svip-banner theme0 re" :style="content_bg_style">
                <div class="svip-content-img" :style="content_bg_img_style">
                    <div class="svip-deco" aria-hidden="true"></div>
                    <div class="svip-inner flex-row align-c jc-sb gap-10">
                        <div class="flex-row align-c gap-10 oh flex-1">
                            <div v-if="icon_show === '1'" class="hex-icon flex-row align-c jc-c flex-shrink" :style="icon_wrap_style">
                                <svip-icon :img="[]" name="admin-store-vip" :color="icon_color_css" size="18" />
                            </div>
                            <div v-if="title_show === '1' || end_time_show === '1'" class="flex-col gap-2 oh flex-1">
                                <div v-if="title_show === '1'" class="fw-b text-line-1" :style="title_style">{{ mock.title }}</div>
                                <div v-if="end_time_show === '1'" class="text-line-1" :style="end_time_style">{{ mock.end_time }}</div>
                            </div>
                        </div>
                        <div v-if="button_show === '1'" class="btn-pill flex-shrink nowrap" :style="button_style">{{ mock.button_text }}</div>
                    </div>
                </div>
            </div>

            <!-- 样式二：暗金 · 大圆标 + 标题副文案 | 文字箭头 -->
            <div v-else-if="theme === '1'" class="svip-banner theme1 re" :style="content_bg_style">
                <div class="svip-content-img" :style="content_bg_img_style">
                    <div class="theme1-glow" aria-hidden="true"></div>
                    <div class="svip-inner flex-row align-c jc-sb gap-12">
                        <div class="flex-row align-c gap-12 oh flex-1">
                            <div v-if="icon_show === '1'" class="round-badge flex-row align-c jc-c flex-shrink" :style="icon_wrap_style">
                                <svip-icon :img="[]" name="admin-store-vip" :color="icon_color_css" size="22" />
                            </div>
                            <div v-if="title_show === '1' || show_sub_line" class="flex-col gap-4 oh">
                                <div v-if="title_show === '1'" class="fw-b text-line-1" :style="title_style">{{ mock.title }}</div>
                                <div v-if="show_sub_line" class="flex-row align-c gap-10 text-line-1">
                                    <span v-if="desc_show === '1'" :style="desc_style">{{ mock.desc }}</span>
                                    <span v-if="end_time_show === '1'" :style="end_time_style">{{ mock.end_time }}</span>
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

            <!-- 样式三：居中卡 · 顶标 + 标题副文案 + 底部通栏按钮 -->
            <div v-else-if="theme === '2'" class="svip-banner theme2 re" :style="content_bg_style">
                <div class="svip-content-img" :style="content_bg_img_style">
                    <div class="theme2-ring" aria-hidden="true"></div>
                    <div class="theme2-body flex-col align-c gap-8">
                        <div v-if="icon_show === '1'" class="diamond-icon flex-row align-c jc-c" :style="icon_wrap_style">
                            <svip-icon :img="[]" name="admin-store-vip" :color="icon_color_css" size="20" />
                        </div>
                        <div v-if="title_show === '1'" class="fw-b tc" :style="title_style">{{ mock.title }}</div>
                        <div v-if="show_sub_line" class="flex-row align-c jc-c gap-10 tc">
                            <span v-if="desc_show === '1'" :style="desc_style">{{ mock.desc }}</span>
                            <span v-if="end_time_show === '1'" :style="end_time_style">{{ mock.end_time }}</span>
                        </div>
                        <div v-if="button_show === '1'" class="btn-bar w tc mt-4" :style="button_style">{{ mock.button_text }}</div>
                    </div>
                </div>
            </div>

            <!-- 样式四：升级进度 · 角标+规则 / 副文案 / 进度+按钮 -->
            <div v-else-if="theme === '3'" class="svip-banner theme3 re" :style="content_bg_style">
                <div class="svip-content-img" :style="content_bg_img_style">
                    <div class="flex-col gap-8">
                        <div v-if="level_tag_show === '1' || title_show === '1' || rules_show === '1'" class="flex-row align-c jc-sb gap-8">
                            <div class="flex-row align-c gap-6 oh flex-1">
                                <div v-if="level_tag_show === '1'" class="level-badge flex-row align-c gap-4 flex-shrink">
                                    <span class="level-v">V</span>
                                    <span class="level-tag">{{ mock.level_tag }}</span>
                                </div>
                                <div v-if="title_show === '1'" class="fw-b text-line-1" :style="title_style">{{ mock.title }}</div>
                            </div>
                            <div v-if="rules_show === '1'" class="rules-link flex-row align-c gap-2 flex-shrink nowrap" :style="rules_style">
                                <icon name="help" size="12" :color="rules_color"></icon>
                                <span>{{ mock.rules_text }}</span>
                                <icon name="arrow-right" size="10" :color="rules_color"></icon>
                            </div>
                        </div>
                        <div v-if="show_sub_line" class="flex-row align-c gap-10 text-line-1">
                            <span v-if="desc_show === '1'" :style="desc_style">{{ mock.desc }}</span>
                            <span v-if="end_time_show === '1'" :style="end_time_style">{{ mock.end_time }}</span>
                        </div>
                        <div v-if="progress_show === '1' || button_show === '1'" class="flex-row align-c gap-10">
                            <div v-if="progress_show === '1'" class="flex-1 flex-col gap-6 oh">
                                <div class="text-line-1 size-11" :style="tip_style">{{ mock.progress_tip }}</div>
                                <div class="progress-track" :style="progress_track_style">
                                    <div class="progress-fill" :style="progress_fill_style"></div>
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

            <!-- 样式五：解锁进度 · 图标+标题 | 按钮 / 进度+规则 -->
            <div v-else-if="theme === '4'" class="svip-banner theme4 re" :style="content_bg_style">
                <div class="svip-content-img" :style="content_bg_img_style">
                    <div class="flex-col gap-10">
                        <div v-if="icon_show === '1' || title_show === '1' || end_time_show === '1' || button_show === '1'" class="flex-row align-c jc-sb gap-10">
                            <div class="flex-row align-c gap-8 oh flex-1">
                                <div v-if="icon_show === '1'" class="shield-icon flex-row align-c jc-c flex-shrink" :style="icon_wrap_style">
                                    <svip-icon :img="[]" name="admin-store-vip" :color="icon_color_css" size="16" />
                                </div>
                                <div v-if="title_show === '1' || end_time_show === '1'" class="flex-col gap-2 oh flex-1">
                                    <div v-if="title_show === '1'" class="fw-b text-line-1" :style="title_style">{{ mock.title }}</div>
                                    <div v-if="end_time_show === '1'" class="text-line-1 size-11">
                                        <span :style="end_time_style">{{ mock.end_time }}</span>
                                    </div>
                                </div>
                            </div>
                            <div v-if="button_show === '1'" class="btn-pill flex-row align-c gap-2 flex-shrink nowrap" :style="button_style">
                                <span>{{ mock.button_text }}</span>
                                <icon name="arrow-right" size="11" :color="button_text_color"></icon>
                            </div>
                        </div>
                        <div v-if="progress_show === '1'" class="flex-col gap-6">
                            <div class="progress-track" :style="progress_track_style">
                                <div class="progress-fill" :style="progress_fill_style"></div>
                            </div>
                            <div class="flex-row align-c jc-sb gap-8">
                                <div class="text-line-1 size-11 flex-1" :style="tip_style">{{ mock.progress_tip }}</div>
                                <div v-if="rules_show === '1'" class="rules-link flex-row align-c gap-2 flex-shrink nowrap" :style="rules_style">
                                    <icon name="help" size="12" :color="rules_color"></icon>
                                    <span>{{ mock.rules_text }}</span>
                                    <icon name="arrow-right" size="10" :color="rules_color"></icon>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 样式六：弧底卡 · VIP标+标题副文案 | 金色胶囊 -->
            <div v-else class="svip-banner theme5 re" :style="content_bg_style">
                <div class="svip-content-img" :style="content_bg_img_style">
                    <div class="svip-inner flex-row align-c jc-sb gap-12">
                        <div class="flex-row align-c gap-10 oh flex-1">
                            <div class="vip-logo flex-shrink" aria-hidden="true">
                                <span class="vip-logo-text">VIP</span>
                            </div>
                            <div v-if="title_show === '1' || show_sub_line" class="flex-col gap-4 oh">
                                <div v-if="title_show === '1'" class="fw-b text-line-1" :style="title_style">{{ mock.title }}</div>
                                <div v-if="show_sub_line" class="flex-row align-c gap-10 text-line-1">
                                    <span v-if="desc_show === '1'" :style="desc_style">{{ mock.desc }}</span>
                                    <span v-if="end_time_show === '1'" :style="end_time_style">{{ mock.end_time }}</span>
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
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer } from '@/utils';
import SvipIcon from './components/svip-icon.vue';

/** DIY 预览演示数据（正式环境由后台下发） */
const MOCK_BY_THEME: Record<string, { title: string; desc: string; button_text: string; level_tag: string; progress_tip: string; progress_percent: number; rules_text: string; end_time: string }> = {
    '0': {
        title: '超级会员',
        desc: '尊享专属权益',
        button_text: '立即开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '1': {
        title: '超级会员',
        desc: '尊享专属权益',
        button_text: '立即开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '2': {
        title: '超级会员',
        desc: '尊享专属权益',
        button_text: '立即开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '3': {
        title: '青铜会员',
        desc: '购物或邀请好友可以提升等级',
        button_text: '立即开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '4': {
        title: '青铜会员',
        desc: '青铜会员购物享95折优惠',
        button_text: '立即开通',
        level_tag: 'VIP.1',
        progress_tip: '还差190元即可升级',
        progress_percent: 45,
        rules_text: '规则',
        end_time: '2026-12-31',
    },
    '5': {
        title: '青铜会员',
        desc: '青铜会员购物享95折优惠',
        button_text: '立即开通',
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
const desc_show = ref('1');
const button_show = ref('1');
const progress_show = ref('1');
const rules_show = ref('1');
const level_tag_show = ref('1');
const end_time_show = ref('1');
const mock = ref(MOCK_BY_THEME['0']);
/** 副文案与结束时间同一行展示 */
const show_sub_line = computed(() => {
    const has_desc = ['1', '2', '3', '5'].includes(theme.value) && desc_show.value === '1';
    const has_time = end_time_show.value === '1' && ['1', '2', '3', '4', '5'].includes(theme.value);
    return has_desc || has_time;
});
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
    if (desc_show.value === '1' && ['1', '2', '3', '5'].includes(t)) {
        return true;
    }
    if (icon_show.value === '1' && ['0', '1', '2', '4'].includes(t)) {
        return true;
    }
    if (level_tag_show.value === '1' && t === '3') {
        return true;
    }
    if (progress_show.value === '1' && ['3', '4'].includes(t)) {
        return true;
    }
    if (rules_show.value === '1' && t === '3') {
        return true;
    }
    /** 样式六：VIP 标随内容一起，无其它项时不单独占位 */
    return false;
});
const style_container = ref('');
const style_img_container = ref('');
const title_style = ref('');
const desc_style = ref('');
const end_time_style = ref('');
const button_style = ref('');
const tip_style = ref('');
const rules_style = ref('');
const rules_color = ref('rgba(255,255,255,0.9)');
const progress_track_style = ref('');
const progress_fill_style = ref('');
const content_bg_style = ref('');
const content_bg_img_style = ref('');
const icon_wrap_style = ref('');
const icon_color_css = ref('#333');
const button_text_color = ref('#e8d3b0');

watch(
    props.value,
    (newVal) => {
        const content = newVal?.content;
        const new_style = newVal?.style;
        if (content) {
            theme.value = content.theme ?? '0';
            title_show.value = content.title_show ?? '1';
            icon_show.value = content.icon_show ?? '1';
            desc_show.value = content.desc_show ?? '1';
            button_show.value = content.button_show ?? '1';
            progress_show.value = content.progress_show ?? '1';
            rules_show.value = content.rules_show ?? '1';
            level_tag_show.value = content.level_tag_show ?? '1';
            end_time_show.value = content.end_time_show ?? '1';
            mock.value = MOCK_BY_THEME[theme.value] || MOCK_BY_THEME['0'];
        }
        if (new_style) {
            style_container.value = common_styles_computer(new_style.common_style);
            style_img_container.value = common_img_computer(new_style.common_style);
            const radius = new_style.banner_radius ?? 10;
            /** 样式六底部弧度由 CSS 控制，避免被统一圆角盖掉 */
            const radius_css = theme.value === '5' ? 'overflow:hidden;' : `border-radius:${radius}px;overflow:hidden;`;
            content_bg_style.value =
                gradient_computer({
                    color_list: new_style.content_color_list || [],
                    direction: new_style.content_direction || '90deg',
                }) + radius_css;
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
            title_style.value = `color:${new_style.title_color || '#333'};font-size:${new_style.title_size || 15}px;font-weight:bold;`;
            desc_style.value = `color:${new_style.desc_color || 'rgba(120,100,70,1)'};font-size:${new_style.desc_size || 11}px;`;
            end_time_style.value = `color:${new_style.end_time_color || new_style.desc_color || 'rgba(120,100,70,1)'};font-size:${new_style.end_time_size || 11}px;`;
            tip_style.value = `color:${new_style.tip_color || 'rgba(255,255,255,0.85)'};`;
            rules_color.value = new_style.rules_color || 'rgba(255,255,255,0.9)';
            rules_style.value = `color:${rules_color.value};font-size:11px;`;
            button_text_color.value = new_style.button_text_color || '#e8d3b0';
            button_style.value = `background:${new_style.button_bg_color || '#333'};color:${button_text_color.value};font-size:${new_style.button_size || 12}px;`;
            const track = new_style.progress_bg_color || 'rgba(255,255,255,0.35)';
            const fill = new_style.progress_fill_color || 'rgba(255,140,60,1)';
            const percent = mock.value.progress_percent ?? 45;
            progress_track_style.value = `background:${track};`;
            progress_fill_style.value = `background:${fill};width:${percent}%;`;
            const ic = new_style.icon_color || 'rgba(51, 51, 51, 1)';
            icon_color_css.value = ic.indexOf('#') !== -1 || ic.indexOf('rgba') !== -1 ? ic : `#${ic}`;
            const icon_bg = new_style.icon_bg_color ?? 'rgba(255, 250, 235, 0.7)';
            const icon_radius = new_style.icon_radius ?? 8;
            icon_wrap_style.value = `background:${icon_bg};border-radius:${icon_radius}px;`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.svip-banner {
    position: relative;
    overflow: hidden;
}
.svip-content-img {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: inherit;
}
.svip-inner {
    position: relative;
    z-index: 1;
}
.svip-deco {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
}
.btn-pill {
    padding: 0.5rem 1.1rem;
    border-radius: 999px;
    line-height: 1.2;
}
.btn-text {
    padding: 0.4rem 0;
    background: transparent !important;
    line-height: 1.2;
}
.btn-bar {
    padding: 0.8rem 1.2rem;
    border-radius: 999px;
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
    .svip-deco {
        background:
            linear-gradient(115deg, transparent 0%, transparent 38%, rgba(255, 255, 255, 0.28) 38%, rgba(255, 255, 255, 0.28) 52%, transparent 52%),
            linear-gradient(245deg, transparent 0%, transparent 36%, rgba(255, 255, 255, 0.22) 36%, rgba(255, 255, 255, 0.22) 50%, transparent 50%);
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

/* —— 样式三：居中卡 —— */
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

/* —— 样式六：弧底卡（底部中间下凸弧度） —— */
.theme5 {
    /* 上圆角 + 下椭圆弧 */
    border-radius: 1.2rem 1.2rem 50% 50% / 1.2rem 1.2rem 2.2rem 2.2rem;
    .vip-logo {
        line-height: 1;
    }
    .vip-logo-text {
        font-size: 2rem;
        font-weight: 800;
        letter-spacing: -0.04em;
        background: linear-gradient(180deg, #f6e2b3 0%, #d4a84b 55%, #b8892e 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        font-style: italic;
    }
}
</style>
