<template>
    <!-- mode=rows：按行 flex + 可选竖线（横向入口）；mode=grid：CSS 宫格（我的服务样式一） -->
    <div v-if="mode === 'rows'" class="entry-nav-grid flex-col" :style="rowsGapStyle">
        <div v-for="(row, r_index) in row_list" :key="r_index" class="entry-nav-row flex-row align-c">
            <template v-for="(item, index) in row" :key="item.id || `${r_index}-${index}`">
                <div v-if="index > 0 && showDivider" class="divider-v-wrap flex-shrink">
                    <div class="divider-v" :style="dividerStyle"></div>
                </div>
                <div class="nav-item flex-1 flex-row align-c jc-c" :class="{ 'is-top': layout === 'top' }" :style="itemBoxStyle">
                    <div
                        v-if="item.img?.length > 0 || item.icon || fallbackIcon"
                        class="nav-icon flex-shrink flex-row align-c jc-c"
                        :style="iconBoxStyle"
                    >
                        <image-empty
                            v-if="item.img?.length > 0"
                            v-model="item.img[0]"
                            :error-img-style="`width:${iconSize}px;height:${iconSize}px;`"
                        ></image-empty>
                        <icon v-else :name="item.icon || fallbackIcon" :size="String(iconSize)" :color="iconColor"></icon>
                    </div>
                    <div v-if="item.title || fallbackTitle" class="text-line-1" :class="{ tc: layout === 'top', w: layout === 'top' }" :style="itemStyle">
                        {{ item.title || fallbackTitle }}
                    </div>
                </div>
            </template>
        </div>
    </div>
    <div v-else class="entry-nav-grid-css" :style="gridStyle">
        <div
            v-for="(item, index) in list"
            :key="item.id || index"
            class="nav-item flex-col align-c gap-8"
            :style="itemBoxStyle"
        >
            <div class="nav-icon flex-row align-c jc-c" :style="iconBoxStyle">
                <image-empty
                    v-if="item.img?.length > 0"
                    v-model="item.img[0]"
                    class="nav-img"
                    :error-img-style="`width:${iconSize}px;height:${iconSize}px;`"
                ></image-empty>
                <icon v-else :name="item.icon || fallbackIcon || 'setup'" :size="String(iconSize)" :color="iconColor"></icon>
            </div>
            <div class="text-line-1 tc w" :style="itemStyle">{{ item.title || fallbackTitle || '服务' }}</div>
        </div>
    </div>
</template>
<script setup lang="ts">
/**
 * 入口宫格公共预览：横向入口 / 我的服务样式一 共用
 */
const props = withDefaults(
    defineProps<{
        list?: any[];
        column?: number;
        /** left 图标左 | top 图标上 */
        layout?: string;
        /** rows 分行+竖线 | grid CSS 宫格 */
        mode?: 'rows' | 'grid';
        showDivider?: boolean;
        dividerStyle?: string;
        itemStyle?: string;
        itemBoxStyle?: string;
        iconBoxStyle?: string;
        iconSize?: number;
        iconColor?: string;
        rowsGapStyle?: string;
        gridStyle?: string;
        fallbackTitle?: string;
        fallbackIcon?: string;
    }>(),
    {
        list: () => [],
        column: 4,
        layout: 'top',
        mode: 'grid',
        showDivider: false,
        dividerStyle: '',
        itemStyle: '',
        itemBoxStyle: '',
        iconBoxStyle: '',
        iconSize: 28,
        iconColor: 'rgba(51, 51, 51, 1)',
        rowsGapStyle: '',
        gridStyle: '',
        fallbackTitle: '',
        fallbackIcon: '',
    }
);

const row_list = computed(() => {
    const list = props.list || [];
    const col = Math.max(Number(props.column) || 2, 1);
    const rows: any[][] = [];
    for (let i = 0; i < list.length; i += col) {
        rows.push(list.slice(i, i + col));
    }
    return rows;
});
</script>
<style lang="scss" scoped>
.entry-nav-grid,
.entry-nav-grid-css {
    width: 100%;
    min-height: 36px;
}
.entry-nav-grid-css {
    display: grid;
}
.entry-nav-row {
    width: 100%;
    min-width: 0;
}
.nav-item {
    min-width: 0;
    box-sizing: border-box;
}
.nav-item.is-top {
    flex-direction: column;
}
.nav-icon {
    flex-shrink: 0;
}
.nav-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}
.divider-v-wrap {
    align-self: stretch;
    display: flex;
    flex-direction: column;
}
.divider-v {
    box-sizing: border-box;
}
</style>
