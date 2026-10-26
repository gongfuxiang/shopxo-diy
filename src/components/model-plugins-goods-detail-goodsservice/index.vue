<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <div v-if="show_bar" class="goods-tips" :class="'theme' + theme" :style="card_style">
                <div class="list" :style="list_style">
                    <div v-for="(item, index) in list" :key="index" class="tip-item">
                        <image-empty
                            v-if="is_show('icon')"
                            :model-value="item.images || ''"
                            fit="contain"
                            class="tip-img flex-shrink"
                            :style="img_style"
                        ></image-empty>
                        <span v-if="is_show('text')" class="name text-line-1" :style="text_style">{{ item.name }}</span>
                    </div>
                </div>
                <icon
                    v-if="theme === '0' && is_show('arrow')"
                    class="arrow flex-shrink"
                    name="arrow-right"
                    :size="String(arrow_size)"
                    :color="arrow_color_css"
                ></icon>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, radius_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { goods_tips_field_show, normalize_goods_tips_content } from '@/config/const/plugins-goods-detail-goodsservice';
import PluginsGoodsDetailGoodsserviceAPI from '@/api/plugins-goods-detail-goodsservice';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

/** 接口没有数据时的占位，避免预览空白 */
const mock_list = [{ name: '正品保障' }, { name: '退换无忧' }, { name: '极速发货' }, { name: '售后无退' }, { name: '运费险' }, { name: '七天包退' }];
type service_item = { name: string; images?: string; describe?: string };
const list = ref<service_item[]>(mock_list);

const get_list = () => {
    const content = props.value?.content || {};
    PluginsGoodsDetailGoodsserviceAPI.getAutoList({
        keywords: content.keywords || '',
        number: Number(content.number) > 0 ? Number(content.number) : 10,
    })
        .then((res: any) => {
            list.value = Array.isArray(res?.data) && res.data.length > 0 ? res.data : mock_list;
        })
        .catch(() => {
            list.value = mock_list;
        });
};

onMounted(() => {
    const saved = props.value?.content?.data_auto_list;
    if (Array.isArray(saved) && saved.length > 0) {
        list.value = saved;
    }
    get_list();
});

watch(
    () => [props.value?.content?.keywords, props.value?.content?.number],
    () => {
        get_list();
    }
);

const theme = ref('0');
const field_show = ref<string[]>([...goods_tips_field_show]);
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const list_style = ref('');
const text_style = ref('');
const img_style = ref('');
const icon_size = ref(14);
const arrow_color_css = ref('rgba(204, 204, 204, 1)');
const arrow_size = ref(12);

const is_show = (key: string) => field_show.value.includes(key);
const show_bar = computed(() => is_show('icon') || is_show('text') || (theme.value === '0' && is_show('arrow')));

watch(
    () => props.value,
    (newVal) => {
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            normalize_goods_tips_content(content);
            const t = String(content.theme ?? '0');
            theme.value = t === '3' ? '2' : ['0', '1', '2'].includes(t) ? t : '0';
            if (Array.isArray(content.field_show)) {
                const allow = new Set(goods_tips_field_show.map(String));
                const raw = content.field_show.map(String);
                const filtered = raw.filter((k: string) => allow.has(k));
                field_show.value = raw.length > 0 && filtered.length === 0 ? [...goods_tips_field_show] : filtered;
            } else {
                field_show.value = [...goods_tips_field_show];
            }
        }
        if (style) {
            const common_view = ensure_module_outer_padding(style.common_style, 10);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            fill_corner_radius(style, 'content_radius', 10);
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : {
                          ...old_padding,
                          padding: 10,
                          padding_top: 10,
                          padding_bottom: 10,
                          padding_left: 12,
                          padding_right: 10,
                      };
            const color_list = style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const bg = has_bg
                ? gradient_computer({
                      color_list,
                      direction: style.content_direction || '90deg',
                  })
                : '';
            const bg_img = background_computer({
                background_img: style.content_background_img || [],
                background_img_style: style.content_background_img_style || '2',
            });
            card_style.value = `${bg}${bg_img}${radius_computer(style.content_radius)}overflow:hidden;${padding_computer(pad)}`;

            const gap = Number(style.item_gap) || 14;
            const col = [2, 3, 4].includes(Number(content?.column)) ? Number(content.column) : theme.value === '2' ? 2 : 3;
            list_style.value = theme.value === '1' || theme.value === '2' ? `gap:${gap}px;grid-template-columns:repeat(${col}, minmax(0, 1fr));` : `gap:${gap}px;`;
            text_style.value = `color:${style.text_color || '#333'};font-size:${style.text_size || 12}px;`;
            icon_size.value = Number(style.icon_size) || 14;
            img_style.value = `width:${icon_size.value}px;height:${icon_size.value}px;`;
            arrow_color_css.value = style.arrow_color || 'rgba(204,204,204,1)';
            arrow_size.value = Number(style.arrow_size) || 12;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-tips {
    width: 100%;
    box-sizing: border-box;
    min-height: 36px;
}
.theme0 {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 6px;
}
.theme0 .list {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    overflow: hidden;
}
.theme0 .tip-item {
    flex-direction: row;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
    white-space: nowrap;
}
.theme1 .list,
.theme2 .list {
    display: grid;
    width: 100%;
}
.theme1 .tip-item {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    text-align: center;
}
.theme2 .tip-item {
    flex-direction: row;
    align-items: center;
    gap: 6px;
}
.tip-img {
    display: block;
}
.tip-item {
    display: flex;
    min-width: 0;
    line-height: 1.3;
}
.name {
    min-width: 0;
}
.arrow {
    margin-left: 2px;
}
</style>
