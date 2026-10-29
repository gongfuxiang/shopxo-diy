<template>
    <div class="content">
        <el-form :model="form" label-width="70" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">售价、规格、标签等由后台下发，此处仅选择展示风格；主图始终显示</div>
                <el-form-item label="风格">
                    <el-radio-group v-model="form.theme" @change="theme_change">
                        <el-radio v-for="item in theme_list" :key="item.value" :value="item.value">{{ item.name }}</el-radio>
                    </el-radio-group>
                </el-form-item>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">展示设置</div>
                <el-form-item label="是否显示">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in field_list" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item v-if="Array.isArray(form.field_show) && form.field_show.includes('tags')" label="标签位置">
                    <el-radio-group v-model="form.tag_position">
                        <el-radio value="before">标题前面</el-radio>
                        <el-radio value="row">独立行</el-radio>
                    </el-radio-group>
                </el-form-item>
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
                <el-form-item label="分割线">
                    <el-switch v-model="form.divider_show"></el-switch>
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
            <template v-if="is_wholesale">
                <div class="divider-line"></div>
                <card-container class="mb-8">
                    <div class="mb-12">分享与收藏</div>
                    <el-form-item label="分享文字">
                        <el-input v-model="form.share_text" maxlength="6" placeholder="分享"></el-input>
                    </el-form-item>
                    <el-form-item label="分享图标">
                        <upload v-model="form.share_img" v-model:icon-value="form.share_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                    <el-form-item label="收藏文字">
                        <el-input v-model="form.collect_text" maxlength="6" placeholder="收藏"></el-input>
                    </el-form-item>
                    <el-form-item label="收藏图标">
                        <upload v-model="form.collect_img" v-model:icon-value="form.collect_icon" is-icon :limit="1" size="50"></upload>
                    </el-form-item>
                </card-container>
            </template>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import {
    goods_info_retail_fields,
    goods_info_wholesale_fields,
    goods_info_retail_field_show,
    goods_info_wholesale_field_show,
    goods_info_indicator_types,
    goods_info_indicator_positions,
    goods_info_indicator_directions,
    goods_info_scroll_directions,
} from '@/config/const/goods-detail-info';
import { apply_goods_indicator_type_defaults } from '@/config/const/goods-detail-photo';

const indicator_position_values = goods_info_indicator_positions.map((item) => item.value);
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

const theme_list = [
    { name: '样式一', value: '0' },
    { name: '样式二', value: '1' },
    { name: '样式三', value: '2' },
    { name: '样式四', value: '3' },
    { name: '样式五', value: '4' },
];

const is_wholesale = computed(() => String(form.theme) === '4');
const field_list = computed(() => (is_wholesale.value ? goods_info_wholesale_fields : goods_info_retail_fields));
const indicator_types = goods_info_indicator_types;
const indicator_directions = goods_info_indicator_directions;
const scroll_directions = goods_info_scroll_directions;
const indicator_positions = computed(() => {
    if (form.indicator_type !== 'line') return goods_info_indicator_positions;
    const allow = form.indicator_direction === 'vertical' ? ['left-center', 'right-center'] : ['center-top', 'center-bottom'];
    return goods_info_indicator_positions.filter((item) => allow.includes(item.value));
});

if (form.theme == null) {
    form.theme = '0';
}
const allowed_fields = () =>
    new Set((String(form.theme) === '4' ? goods_info_wholesale_fields : goods_info_retail_fields).map((i) => i.value));
const default_fields = () =>
    String(form.theme) === '4' ? [...goods_info_wholesale_field_show] : [...goods_info_retail_field_show];

// 仅未初始化时给默认全选；空数组表示全部不显示
// 若已存字段与当前风格完全不匹配（如零售字段+批发风格），回退为当前风格默认
if (!Array.isArray(form.field_show)) {
    form.field_show = default_fields();
} else if (form.field_show.length > 0) {
    const allow = allowed_fields();
    const had_coupons = form.field_show.map(String).includes('coupons');
    const had_actions = form.field_show.map(String).includes('actions');
    const had_price = form.field_show.map(String).includes('price');
    const filtered = form.field_show
        .map(String)
        .map((k) => (k === 'origin_price' ? 'views' : k === 'tiers' ? 'title' : k === 'coupons' ? 'sku' : k))
        .filter((k) => allow.has(k));
    if (String(form.theme) === '4' && had_coupons && !filtered.includes('tags')) {
        filtered.push('tags');
    }
    if (String(form.theme) === '4' && had_actions) {
        if (!filtered.includes('share')) filtered.push('share');
        if (!filtered.includes('collect')) filtered.push('collect');
        if (had_price && !filtered.includes('price_label')) filtered.push('price_label');
    }
    if (String(form.theme) === '4' && form.wholesale_meta_ready !== true && !['views', 'stock', 'sales'].some((k) => filtered.includes(k))) {
        filtered.push('views', 'stock', 'sales');
    }
    if (String(form.theme) === '4') {
        form.wholesale_meta_ready = true;
    }
    const keep = filtered.length > 0 || form.field_show.every((k) => allow.has(String(k)) || ['tiers', 'coupons', 'actions'].includes(String(k)));
    form.field_show = [...new Set(keep ? filtered : default_fields())];
}
if (form.brief_ready !== '1') {
    if (Array.isArray(form.field_show) && form.field_show.length > 0 && !form.field_show.map(String).includes('brief')) {
        form.field_show.push('brief');
    }
    form.brief_ready = '1';
}
if (form.indicator_show == null) {
    form.indicator_show = true;
}
if (form.tag_position !== 'before' && form.tag_position !== 'row') {
    form.tag_position = 'before';
}
if (form.divider_show == null) {
    form.divider_show = true;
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
if (form.share_text == null) {
    form.share_text = '分享';
}
if (form.share_icon === 'share' && form.share_icon_ready !== '1') {
    form.share_icon = 'share-circle';
}
if (!form.share_icon) {
    form.share_icon = 'share-circle';
}
if (form.share_icon_ready !== '1') {
    form.share_icon_ready = '1';
}
if (!Array.isArray(form.share_img)) {
    form.share_img = [];
}
if (form.collect_text == null) {
    form.collect_text = '收藏';
}
if (!form.collect_icon) {
    form.collect_icon = 'collect';
}
if (!Array.isArray(form.collect_img)) {
    form.collect_img = [];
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
        apply_goods_indicator_type_defaults(form, props.styles, String(type || 'dot'), {
            active_color_key: 'indicator_active_color',
            indicator_bottom: 20,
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

/** v-model 先于 @change 更新，需单独记录上一风格 */
const last_theme = ref(String(form.theme ?? '0'));

const theme_change = (val: string | number | boolean | undefined) => {
    const prev = last_theme.value;
    const next = String(val ?? '0');
    form.theme = next;
    last_theme.value = next;
    form.field_show = next === '4' ? [...goods_info_wholesale_field_show] : [...goods_info_retail_field_show];
    if (!(props.styles && typeof props.styles === 'object')) {
        return;
    }
    const s = props.styles as any;
    // 仅零售↔批发切换时重置主题色，同组风格切换保留用户已配颜色
    const crossed = (prev === '4') !== (next === '4');
    if (crossed) {
        if (next === '4') {
            Object.assign(s, {
                accent_color: 'rgba(255, 77, 79, 1)',
                indicator_active_color: 'rgba(255, 77, 79, 1)',
                price_color: 'rgba(255, 77, 79, 1)',
                discount_color: 'rgba(255, 77, 79, 1)',
                member_tag_bg: 'rgba(255, 77, 79, 1)',
                coupon_bg: 'rgba(255, 77, 79, 1)',
            });
        } else {
            Object.assign(s, {
                accent_color: 'rgba(255, 77, 79, 1)',
                indicator_active_color: 'rgba(255, 77, 79, 1)',
                price_label_color: 'rgba(255, 77, 79, 1)',
                price_color: 'rgba(255, 77, 79, 1)',
                tag_color: 'rgba(255, 77, 79, 1)',
                tag_border_color: 'rgba(255, 77, 79, 1)',
                sku_active_color: 'rgba(255, 77, 79, 1)',
                sku_count_color: 'rgba(255, 77, 79, 1)',
            });
        }
    }
    if (next === '1' && s.sku_bg_color == null) {
        s.sku_bg_color = 'rgba(245, 245, 245, 1)';
    }
};
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.tips {
    color: #bbb;
    font-size: 11px;
    line-height: 1.5;
}
</style>
