<template>
    <div class="content">
        <el-form :model="form" label-width="80" class="m-h">
            <card-container class="mb-8">
                <div class="mb-12">选择风格</div>
                <div class="tips mb-12">切换风格会套用该风格默认配色与外形，之后仍可在样式里细调</div>
                <div class="theme-grid">
                    <div
                        v-for="item in theme_list"
                        :key="item.value"
                        class="theme-card"
                        :class="{ active: form.theme === item.value }"
                        @click="theme_change(item.value)"
                    >
                        <div class="theme-preview" :class="'preview-' + item.value">
                            <div class="pv-bar">
                                <div class="pv-icons">
                                    <span></span><span></span><span></span>
                                </div>
                                <div class="pv-btns" :class="{ connected: item.value === '2' }">
                                    <i class="pv-cart"></i>
                                    <i class="pv-buy"></i>
                                </div>
                            </div>
                        </div>
                        <div class="theme-name">{{ item.name }}</div>
                    </div>
                </div>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">内容设置</div>
                <el-form-item label="内容">
                    <el-radio-group v-model="form.content_mode" @change="content_mode_change">
                        <el-radio value="0">默认</el-radio>
                        <el-radio value="1">自定义</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="form.content_mode !== '1'" label="显示内容">
                    <el-checkbox-group v-model="form.field_show">
                        <el-checkbox v-for="item in goods_bottom_icon_fields" :key="item.value" :value="item.value">{{ item.name }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="购物车按钮">
                    <el-radio-group v-model="form.cart_btn_show">
                        <el-radio value="1">显示</el-radio>
                        <el-radio value="0">隐藏</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="加购文案" class="form-label-nowrap">
                    <el-input v-model="form.cart_btn_text" placeholder="加入购物车" clearable maxlength="8"></el-input>
                </el-form-item>
                <el-form-item label="购买文案" class="form-label-nowrap">
                    <el-input v-model="form.buy_btn_text" placeholder="立即购买" clearable maxlength="8"></el-input>
                </el-form-item>
            </card-container>
            <template v-if="form.content_mode === '1'">
                <div class="divider-line"></div>
                <card-container class="mb-8">
                    <div class="mb-12">自定义图标</div>
                    <div class="tips mb-12">可添加多个入口，拖拽左侧圆点调整顺序</div>
                    <div class="nav-list">
                        <drag :data="form.icon_list" type="card" :space-col="20" @remove="remove" @on-sort="on_sort">
                            <template #default="{ row }">
                                <div class="flex-1 flex-col gap-10">
                                    <div class="flex-row align-c jc-c w h is-newline gap-20">
                                        <div class="bottom-upload flex-shrink">
                                            <upload v-model="row.img" v-model:icon-value="row.icon" is-icon :limit="1" size="64"></upload>
                                        </div>
                                        <div class="flex-col flex-1 jc-c gap-20">
                                            <el-form-item label="名称" class="mb-0 form-label-nowrap" label-width="50">
                                                <el-input v-model="row.name" placeholder="请输入名称" maxlength="6" show-word-limit clearable></el-input>
                                            </el-form-item>
                                            <el-form-item label="链接" class="w mb-0 form-label-nowrap" label-width="50">
                                                <url-value v-model="row.link"></url-value>
                                            </el-form-item>
                                        </div>
                                    </div>
                                </div>
                            </template>
                        </drag>
                        <el-button class="mt-20 mb-8 w" @click="add">+添加</el-button>
                    </div>
                </card-container>
            </template>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { get_math } from '@/utils';
import {
    goods_bottom_themes,
    goods_bottom_icon_fields,
    goods_bottom_icon_show,
    create_goods_bottom_icon_item,
    apply_best_goods_bottom_style,
} from '@/config/const/goods-bottom-nav';
import defaultGoodsBottomNav from '@/config/const/goods-bottom-nav';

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
const theme_list = goods_bottom_themes;

if (!['0', '1', '2', '3', '4'].includes(String(form.theme ?? ''))) {
    form.theme = '0';
}
form.theme = String(form.theme);

if (!['0', '1'].includes(String(form.content_mode ?? ''))) {
    form.content_mode = '0';
}
if (!Array.isArray(form.field_show)) {
    form.field_show = [...goods_bottom_icon_show];
}
if (form.cart_btn_show == null || form.cart_btn_show === '') {
    form.cart_btn_show = '1';
}
form.buy_btn_show = '1';
if (!form.cart_btn_text) {
    form.cart_btn_text = '加入购物车';
}
if (!form.buy_btn_text) {
    form.buy_btn_text = '立即购买';
}
if (!Array.isArray(form.icon_list)) {
    form.icon_list = [];
}
form.icon_list = form.icon_list.map((row: any) => {
    const img = Array.isArray(row.img) ? row.img : [];
    const icon = row.icon || (img.length === 0 ? 'setup' : '');
    return {
        ...row,
        id: row.id || get_math(),
        img,
        icon,
        link: row.link && typeof row.link === 'object' ? row.link : {},
    };
});
if (form.icon_list.length === 0) {
    form.icon_list = defaultGoodsBottomNav.content.icon_list.map((i) => ({
        ...i,
        id: get_math(),
        img: [...(i.img || [])],
        link: { ...(i.link as object) },
    }));
}

const theme_change = (val: string | number | boolean | undefined) => {
    const next = String(val ?? '0');
    form.theme = ['0', '1', '2', '3', '4'].includes(next) ? next : '0';
    if (props.styles && typeof props.styles === 'object') {
        apply_best_goods_bottom_style(props.styles as Record<string, any>, form.theme);
    }
};

const content_mode_change = (val: string | number | boolean | undefined) => {
    form.content_mode = String(val ?? '0') === '1' ? '1' : '0';
    if (form.content_mode === '1' && (!Array.isArray(form.icon_list) || form.icon_list.length === 0)) {
        form.icon_list = defaultGoodsBottomNav.content.icon_list.map((i) => ({
            ...i,
            id: get_math(),
            img: [...(i.img || [])],
            link: { ...(i.link as object) },
        }));
    }
};

const remove = (index: number) => {
    form.icon_list.splice(index, 1);
};
const on_sort = (item: any) => {
    form.icon_list = item;
};
const add = () => {
    form.icon_list.push(create_goods_bottom_icon_item());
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
.theme-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}
.theme-card {
    border: 1px solid #e8e8e8;
    border-radius: 8px;
    padding: 8px;
    cursor: pointer;
    background: #fafafa;
    transition: border-color 0.15s, box-shadow 0.15s;
    &:hover {
        border-color: #c0c4cc;
    }
    &.active {
        border-color: var(--el-color-primary, #409eff);
        box-shadow: 0 0 0 1px var(--el-color-primary, #409eff);
        background: #fff;
    }
}
.theme-name {
    margin-top: 6px;
    text-align: center;
    font-size: 12px;
    color: #666;
}
.theme-card.active .theme-name {
    color: var(--el-color-primary, #409eff);
    font-weight: 500;
}
.theme-preview {
    height: 48px;
    border-radius: 6px;
    background: #f0f0f0;
    display: flex;
    align-items: flex-end;
    padding: 4px;
    box-sizing: border-box;
}
.pv-bar {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 4px;
    background: #fff;
    padding: 4px;
    box-sizing: border-box;
}
.pv-icons {
    display: flex;
    gap: 3px;
    flex-shrink: 0;
    span {
        width: 6px;
        height: 10px;
        border-radius: 1px;
        background: #ddd;
    }
}
.pv-btns {
    flex: 1;
    display: flex;
    gap: 3px;
    min-width: 0;
    &.connected {
        gap: 0;
    }
    i {
        flex: 1;
        height: 14px;
        display: block;
    }
}
.pv-cart {
    background: #ffc400;
}
.pv-buy {
    background: #ff6900;
}

/* 0 胶囊悬浮 */
.preview-0 .pv-bar {
    border-radius: 16px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    margin: 0 2px 2px;
}
.preview-0 .pv-cart,
.preview-0 .pv-buy {
    border-radius: 10px;
}

/* 1 贴底通栏 */
.preview-1 {
    padding: 0;
    align-items: stretch;
}
.preview-1 .pv-bar {
    border-radius: 0;
    box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.06);
    height: 100%;
}
.preview-1 .pv-cart {
    background: rgba(255, 77, 79, 0.15);
    border-radius: 10px;
}
.preview-1 .pv-buy {
    background: #ff4d4f;
    border-radius: 10px;
}

/* 2 双色连体 */
.preview-2 .pv-bar {
    border-radius: 14px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    margin: 0 2px 2px;
}
.preview-2 .pv-cart {
    background: #ffc400;
    border-radius: 10px 0 0 10px;
}
.preview-2 .pv-buy {
    background: #ff4d4f;
    border-radius: 0 10px 10px 0;
}

/* 3 线框加购 */
.preview-3 .pv-bar {
    border-radius: 14px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    margin: 0 2px 2px;
}
.preview-3 .pv-cart {
    background: #fff;
    border: 1px solid #ff4d4f;
    border-radius: 10px;
    box-sizing: border-box;
}
.preview-3 .pv-buy {
    background: #ff4d4f;
    border-radius: 10px;
}

/* 4 沉底圆角 */
.preview-4 {
    padding: 0;
    align-items: stretch;
}
.preview-4 .pv-bar {
    border-radius: 10px 10px 0 0;
    box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.08);
    height: 100%;
}
.preview-4 .pv-cart {
    background: #ff8c32;
    border-radius: 6px;
}
.preview-4 .pv-buy {
    background: #ff4d4f;
    border-radius: 6px;
}

.bottom-upload {
    :deep(> .flex-col.h) {
        height: auto;
        justify-content: center;
    }
    :deep(.upload-btn) {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    :deep(.upload-btn .flex-col) {
        gap: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
    }
}
.form-label-nowrap {
    :deep(.el-form-item__label) {
        white-space: nowrap;
        line-height: 32px;
    }
}
</style>
