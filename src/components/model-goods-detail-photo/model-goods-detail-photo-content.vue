<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">展示设置</div>
                <div class="tips mb-12">主图由商品相册下发；可控制是否显示轮播指示器</div>
                <el-form-item label="滚动方向">
                    <el-radio-group v-model="form.scroll_direction">
                        <el-radio v-for="item in scroll_directions" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="自动轮播">
                    <el-switch v-model="form.is_roll" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <el-form-item v-if="form.is_roll == '1'" label="间隔时间">
                    <slider v-model="form.interval_time" :min="1" :max="20"></slider>
                </el-form-item>
                <el-form-item label="滚动速度">
                    <slider v-model="form.scroll_duration" :min="100" :max="2000" :step="50"></slider>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">指示器</div>
                <el-form-item label="显示">
                    <el-checkbox v-model="form.indicator_show"></el-checkbox>
                </el-form-item>
                <template v-if="form.indicator_show">
                    <el-form-item label="样式">
                        <el-radio-group v-model="form.indicator_type">
                            <el-radio v-for="item in indicator_types" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <template v-if="form.indicator_type === 'media'">
                        <el-form-item label="视频">
                            <el-input v-model="form.indicator_video_text" placeholder="视频" clearable></el-input>
                        </el-form-item>
                        <el-form-item label="图集">
                            <el-input v-model="form.indicator_album_text" placeholder="图集" clearable></el-input>
                        </el-form-item>
                    </template>
                    <el-form-item v-if="form.indicator_type !== 'number' && form.indicator_type !== 'media'" label="方向">
                        <el-radio-group v-model="form.indicator_direction">
                            <el-radio v-for="item in indicator_directions" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="位置">
                        <el-radio-group v-model="form.indicator_position">
                            <el-radio v-for="item in indicator_positions" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                        </el-radio-group>
                    </el-form-item>
                </template>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">视频控件</div>
                <div class="tips mb-12">封面不配则用商品视频封面，再没有用主图；播放控件图标可替换，背景颜色等在样式里设置</div>
                <el-form-item label="视频封面">
                    <upload v-model="form.video_poster_img" :limit="1" size="50"></upload>
                </el-form-item>
                <el-form-item label="播放">
                    <upload v-model="form.video_play_img" v-model:icon-value="form.video_play_icon" is-icon :limit="1" size="50"></upload>
                </el-form-item>
                <el-form-item label="暂停">
                    <upload v-model="form.video_pause_img" v-model:icon-value="form.video_pause_icon" is-icon :limit="1" size="50"></upload>
                </el-form-item>
                <el-form-item label="有声">
                    <upload v-model="form.video_sound_img" v-model:icon-value="form.video_sound_icon" is-icon :limit="1" size="50"></upload>
                </el-form-item>
                <el-form-item label="静音">
                    <upload v-model="form.video_mute_img" v-model:icon-value="form.video_mute_icon" is-icon :limit="1" size="50"></upload>
                </el-form-item>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import {
    goods_hero_indicator_types,
    goods_hero_indicator_positions,
    goods_hero_indicator_directions,
    goods_hero_scroll_directions,
    apply_goods_indicator_type_defaults,
} from '@/config/const/goods-detail-photo';

const indicator_position_values = goods_hero_indicator_positions.map((item) => item.value);
const legacy_positions: Record<string, string> = {
    'bottom-left': 'left-bottom',
    'bottom-center': 'center-bottom',
    'bottom-right': 'right-bottom',
    'top-left': 'left-top',
    'top-center': 'center-top',
    'top-right': 'right-top',
};
function normalize_indicator_position(pos: string, align: string) {
    if ((indicator_position_values as readonly string[]).includes(pos)) return pos;
    if (legacy_positions[pos]) return legacy_positions[pos];
    if (pos === 'right' || align === 'right') return 'right-center';
    if (pos === 'top') return align === 'left' ? 'left-top' : align === 'right' ? 'right-top' : 'center-top';
    return 'center-bottom';
}
function fit_indicator_position(pos: string, direction: string, type: string) {
    if (type !== 'line') return pos;
    if (direction === 'vertical') return pos.startsWith('right') ? 'right-center' : 'left-center';
    return pos.endsWith('top') ? 'center-top' : 'center-bottom';
}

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

const form = reactive(props.value);
const style_form = reactive(props.styles);
const indicator_types = goods_hero_indicator_types;
const indicator_directions = goods_hero_indicator_directions;
const scroll_directions = goods_hero_scroll_directions;
const indicator_positions = computed(() => {
    if (form.indicator_type !== 'line') return goods_hero_indicator_positions;
    const allow = form.indicator_direction === 'vertical' ? ['left-center', 'right-center'] : ['center-top', 'center-bottom'];
    return goods_hero_indicator_positions.filter((item) => allow.includes(item.value));
});

if (form.indicator_show == null) {
    form.indicator_show = !Array.isArray(form.field_show) || form.field_show.map(String).includes('dots');
}
if (!['horizontal', 'vertical'].includes(String(form.scroll_direction))) {
    form.scroll_direction = 'horizontal';
}
if (form.is_roll != '0' && form.is_roll != '1') {
    form.is_roll = '1';
}
if (form.interval_time == null || !(Number(form.interval_time) > 0)) {
    form.interval_time = 3;
}
if (form.scroll_duration == null || !(Number(form.scroll_duration) > 0)) {
    form.scroll_duration = 400;
}
if (!['line', 'dot', 'number', 'media'].includes(String(form.indicator_type))) {
    form.indicator_type = 'dot';
}
if (!['horizontal', 'vertical'].includes(String(form.indicator_direction))) {
    form.indicator_direction = 'horizontal';
}
if (form.indicator_type === 'number' || form.indicator_type === 'media') {
    form.indicator_direction = 'horizontal';
}
if (form.indicator_video_text == null) {
    form.indicator_video_text = '视频';
}
if (form.indicator_album_text == null) {
    form.indicator_album_text = '图集';
}
if (!Array.isArray(form.video_poster_img)) {
    form.video_poster_img = [];
}
if (!form.video_play_icon) {
    form.video_play_icon = 'player';
}
if (!Array.isArray(form.video_play_img)) {
    form.video_play_img = [];
}
if (!form.video_pause_icon) {
    form.video_pause_icon = 'player-pause';
}
if (!Array.isArray(form.video_pause_img)) {
    form.video_pause_img = [];
}
if (!form.video_sound_icon) {
    form.video_sound_icon = 'speaker';
}
if (!Array.isArray(form.video_sound_img)) {
    form.video_sound_img = [];
}
if (!form.video_mute_icon) {
    form.video_mute_icon = 'mute';
}
if (!Array.isArray(form.video_mute_img)) {
    form.video_mute_img = [];
}
form.indicator_position = fit_indicator_position(
    normalize_indicator_position(String(form.indicator_position || ''), String(form.indicator_align || '')),
    form.indicator_direction,
    form.indicator_type,
);

watch(
    () => form.indicator_type,
    (type, old_type) => {
        if (old_type == null || type === old_type) {
            return;
        }
        apply_goods_indicator_type_defaults(form, style_form, String(type || 'dot'), {
            active_color_key: 'accent_color',
            indicator_bottom: 16,
        });
        const next = fit_indicator_position(String(form.indicator_position || ''), form.indicator_direction, form.indicator_type);
        if (next !== form.indicator_position) form.indicator_position = next;
    },
);
watch(
    () => form.indicator_direction,
    () => {
        if (form.indicator_type === 'number' || form.indicator_type === 'media') {
            form.indicator_direction = 'horizontal';
        }
        const next = fit_indicator_position(String(form.indicator_position || ''), form.indicator_direction, form.indicator_type);
        if (next !== form.indicator_position) form.indicator_position = next;
    },
);
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.tips {
    color: #999;
    font-size: 12px;
    line-height: 1.5;
}
</style>
