<template>
    <div v-if="rows.length" class="entrance-grid" :style="grid_style">
        <template v-for="(row, row_index) in rows" :key="'row-' + row_index">
            <!-- 行间横线：高度为粗细，左右 margin 压缩可视宽度 -->
            <div v-if="row_index > 0 && h_height > 0" class="divider-h-wrap">
                <div class="divider-h" :style="divider_h_style"></div>
            </div>
            <div class="entrance-row flex-row align-c">
                <template v-for="(item, col_index) in row" :key="item.id || row_index + '-' + col_index">
                    <!-- 列间竖线：宽度为粗细，上下 margin 压缩可视高度 -->
                    <div v-if="col_index > 0 && v_width > 0" class="divider-v-wrap flex-shrink">
                        <div class="divider-v" :style="divider_v_style"></div>
                    </div>
                    <div
                        class="entrance-item flex-row align-c flex-1"
                        :class="iconPosition === 'left' ? 'is-icon-left' : 'is-icon-right'"
                        :style="item_padding_style(row_index, col_index, row.length)"
                    >
                        <div v-if="iconPosition === 'left'" class="entrance-icon flex-shrink">
                            <image-empty v-if="item.img?.length > 0" v-model="item.img[0]" class="icon-img" error-img-style="width:36px;height:36px;"></image-empty>
                            <div v-else-if="item.icon" class="icon-fallback flex-row align-c jc-c">
                                <icon :name="item.icon" size="28" color="EA7E3F"></icon>
                            </div>
                        </div>
                        <div class="flex-col gap-4 oh entrance-text" :class="{ 'flex-1': iconPosition !== 'left' }">
                            <div class="text-line-1" :style="titleStyle">{{ item.title || '入口标题' }}</div>
                            <div class="text-line-1" :style="descStyle">{{ item.desc || '副文案' }} ></div>
                        </div>
                        <div v-if="iconPosition !== 'left'" class="entrance-icon flex-shrink">
                            <image-empty v-if="item.img?.length > 0" v-model="item.img[0]" class="icon-img" error-img-style="width:36px;height:36px;"></image-empty>
                            <div v-else-if="item.icon" class="icon-fallback flex-row align-c jc-c">
                                <icon :name="item.icon" size="28" color="EA7E3F"></icon>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        </template>
    </div>
</template>
<script setup lang="ts">
import { margin_computer } from '@/utils';
import { old_margin } from '@/utils/common';

const props = defineProps({
    list: {
        type: Array as PropType<any[]>,
        default: () => [],
    },
    columns: {
        type: Number,
        default: 2,
    },
    iconPosition: {
        type: String,
        default: 'right',
    },
    titleStyle: {
        type: String,
        default: '',
    },
    descStyle: {
        type: String,
        default: '',
    },
    bgStyle: {
        type: String,
        default: 'background:#fff;',
    },
    padding: {
        type: Object as PropType<paddingStyle>,
        default: () => ({ padding: 12, padding_top: 12, padding_bottom: 12, padding_left: 12, padding_right: 12 }),
    },
    dividerVColor: {
        type: String,
        default: 'rgba(240, 240, 240, 1)',
    },
    /** 竖线宽度(px) = 粗细 */
    dividerVWidth: {
        type: Number,
        default: 1,
    },
    /** 竖线外间距：上下压缩高度；左右为内容到线的间距（0 则贴线） */
    dividerVMargin: {
        type: Object as PropType<marginStyle>,
        default: () => ({ ...old_margin, margin_top: 24, margin_bottom: 24, margin_left: 12, margin_right: 12 }),
    },
    dividerHColor: {
        type: String,
        default: 'rgba(240, 240, 240, 1)',
    },
    /** 横线高度(px) = 粗细 */
    dividerHHeight: {
        type: Number,
        default: 1,
    },
    /** 横线外间距：左右压缩宽度；上下为内容到线的间距（0 则贴线） */
    dividerHMargin: {
        type: Object as PropType<marginStyle>,
        default: () => ({ ...old_margin, margin_top: 12, margin_bottom: 12 }),
    },
});

const display_list = computed(() => (Array.isArray(props.list) ? props.list : []));

const rows = computed(() => {
    const list = display_list.value;
    const cols = props.columns === 1 ? 1 : 2;
    const result: any[][] = [];
    for (let i = 0; i < list.length; i += cols) {
        result.push(list.slice(i, i + cols));
    }
    return result;
});

const grid_style = computed(() => props.bgStyle || 'background:#fff;');

const px = (val: number, fallback = 0) => {
    const n = Number(val);
    return Number.isFinite(n) ? Math.max(0, n) : fallback;
};

const v_width = computed(() => px(props.dividerVWidth, 1));
const h_height = computed(() => px(props.dividerHHeight, 1));

const v_margin = computed(() => ({ ...old_margin, ...(props.dividerVMargin || {}) }));
const h_margin = computed(() => ({ ...old_margin, ...(props.dividerHMargin || {}) }));

/**
 * 贴线侧内边距改由分割线边距控制：边距为 0 时内容贴线；
 * 外侧仍保留固定内边距。
 */
const item_padding_style = (row_index: number, col_index: number, row_len: number) => {
    const has_v = props.columns !== 1 && row_len > 1 && v_width.value > 0;
    const has_h_top = row_index > 0 && h_height.value > 0;
    const has_h_bottom = row_index < rows.value.length - 1 && h_height.value > 0;

    const box = props.padding || {};
    let pt = px(box.padding_top, 12);
    let pr = px(box.padding_right, 12);
    let pb = px(box.padding_bottom, 12);
    let pl = px(box.padding_left, 12);

    if (has_v) {
        if (col_index === 0) {
            // 左格：右边贴竖线，间距 = 竖线左边距
            pr = px(v_margin.value.margin_left, 0);
        } else {
            // 右格：左边贴竖线，间距 = 竖线右边距
            pl = px(v_margin.value.margin_right, 0);
        }
    }
    if (has_h_top) {
        pt = px(h_margin.value.margin_top, 0);
    }
    if (has_h_bottom) {
        pb = px(h_margin.value.margin_bottom, 0);
    }

    return `padding:${pt}px ${pr}px ${pb}px ${pl}px;`;
};

/** 竖线只吃上下 margin 压缩高度；左右间距交给两侧内容 padding */
const divider_v_style = computed(() => {
    const m = {
        ...old_margin,
        margin_top: v_margin.value.margin_top,
        margin_bottom: v_margin.value.margin_bottom,
        margin_left: 0,
        margin_right: 0,
        margin: 0,
    };
    return `width:${v_width.value}px;flex:1;background:${props.dividerVColor || '#f0f0f0'};${margin_computer(m)}`;
});

/** 横线只吃左右 margin 压缩宽度；上下间距交给上下内容 padding */
const divider_h_style = computed(() => {
    const m = {
        ...old_margin,
        margin_left: h_margin.value.margin_left,
        margin_right: h_margin.value.margin_right,
        margin_top: 0,
        margin_bottom: 0,
        margin: 0,
    };
    return `height:${h_height.value}px;flex:1;background:${props.dividerHColor || '#f0f0f0'};${margin_computer(m)}`;
});
</script>
<style lang="scss" scoped>
.entrance-grid {
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
}
.entrance-row {
    width: 100%;
    box-sizing: border-box;
}
.entrance-item {
    box-sizing: border-box;
    gap: 1.6rem;
    min-width: 0;
}
.entrance-item.is-icon-left .entrance-text {
    margin-left: auto;
    max-width: calc(100% - 5.2rem);
}
.divider-v-wrap {
    align-self: stretch;
    display: flex;
    flex-direction: column;
}
.divider-h-wrap {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    box-sizing: border-box;
}
.divider-v,
.divider-h {
    border-radius: 999px;
    flex-shrink: 0;
    box-sizing: border-box;
}
.icon-img,
.icon-fallback {
    width: 3.6rem;
    height: 3.6rem;
    object-fit: contain;
}
.icon-fallback {
    border-radius: 8px;
    background: linear-gradient(145deg, #fff3eb, #ffe4d4);
}
</style>
