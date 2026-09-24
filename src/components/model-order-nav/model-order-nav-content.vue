<template>
    <div class="content">
        <el-form :model="form" label-width="80" class="m-h">
            <common-content-top :value="form.content_top"></common-content-top>
            <div class="divider-line"></div>
            <card-container class="mb-8">
                <div class="mb-12">全部入口设置</div>
                <el-form-item label="显示入口">
                    <el-switch v-model="form.view_all_show" active-value="1" inactive-value="0"></el-switch>
                </el-form-item>
                <template v-if="form.view_all_show == '1'">
                    <div class="nav-list">
                        <div class="view-all-card flex-row align-c gap-16 card-background box-shadow-sm">
                            <div class="flex-1 flex-col gap-10">
                                <div class="flex-row align-c jc-c w h is-newline gap-20">
                                    <div class="order-upload flex-shrink">
                                        <upload v-model="form.view_all.img" v-model:icon-value="form.view_all.icon" is-icon :limit="1" size="64"></upload>
                                    </div>
                                    <div class="flex-col flex-1 jc-c gap-20">
                                        <el-form-item label="标题" class="mb-0" label-width="50">
                                            <el-input v-model="form.view_all.title" placeholder="请输入标题" maxlength="8" show-word-limit clearable></el-input>
                                        </el-form-item>
                                        <el-form-item label="链接" class="mb-0" label-width="50">
                                            <url-value v-model="form.view_all.link"></url-value>
                                        </el-form-item>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
            </card-container>
            <div class="divider-line"></div>
            <card-container class="card-container">
                <div class="mb-12">状态入口设置</div>
                <div class="tips mt-10 mb-20 size-12">建议配置 4 个状态，图标尺寸 56*56；角标有数据才显示，样式在「样式」里配置</div>
                <div class="nav-list">
                    <drag :data="form.status_list" type="card" :space-col="27" @remove="remove" @on-sort="on_sort">
                        <template #default="{ row }">
                            <div class="flex-1 flex-col gap-10">
                                <div class="flex-row align-c jc-c w h is-newline gap-20">
                                    <div class="order-upload flex-shrink">
                                        <upload v-model="row.img" v-model:icon-value="row.icon" is-icon :limit="1" size="64"></upload>
                                    </div>
                                    <div class="flex-col flex-1 jc-c gap-20">
                                        <el-form-item label="标题" class="mb-0" label-width="50">
                                            <el-input v-model="row.title" placeholder="请输入标题" maxlength="8" show-word-limit clearable></el-input>
                                        </el-form-item>
                                        <el-form-item label="链接" class="w mb-0" label-width="50">
                                            <url-value v-model="row.link"></url-value>
                                        </el-form-item>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </drag>
                </div>
                <el-button class="mt-20 mb-20 w" @click="add">+添加</el-button>
            </card-container>
        </el-form>
    </div>
</template>
<script setup lang="ts">
import { get_math } from '@/utils';
import { mallStatusDefaults, realstoreStatusDefaults } from '@/config/const/order-nav';

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const form = reactive(props.value);

if (!form.view_all) {
    form.view_all = {
        title: form.order_type === 'realstore' ? '门店订单' : '我的订单',
        img: [],
        icon: form.order_type === 'realstore' ? 'shop-order' : 'order-list',
        link: {},
    };
}
if (!Array.isArray(form.status_list)) {
    form.status_list = form.order_type === 'realstore' ? realstoreStatusDefaults() : mallStatusDefaults();
}
if (form.view_all_show == null) {
    form.view_all_show = '1';
}

/** 旧默认图标对齐 uniapp 订单状态图标 */
const migrate_status_icon = (item: any, order_type: string) => {
    if (!item || (item.img && item.img.length > 0)) {
        return;
    }
    const map: Record<string, string> =
        order_type === 'realstore'
            ? {
                  wallet: 'wait-payment',
                  delivery: 'wait-receive-delivery',
              }
            : {
                  wallet: 'wait-payment',
                  'order-list': 'wait-delivery',
                  delivery: 'wait-receive-delivery',
              };
    if (item.icon && map[item.icon]) {
        item.icon = map[item.icon];
    }
};
if (Array.isArray(form.status_list)) {
    form.status_list.forEach((item: any) => migrate_status_icon(item, form.order_type));
}
if (form.view_all && !(form.view_all.img && form.view_all.img.length > 0)) {
    if (form.order_type === 'realstore' && (!form.view_all.icon || form.view_all.icon === 'order')) {
        form.view_all.icon = 'shop-order';
    }
    if (form.order_type !== 'realstore' && (!form.view_all.icon || form.view_all.icon === 'order')) {
        form.view_all.icon = 'order-list';
    }
}

const remove = (index: number) => {
    form.status_list.splice(index, 1);
};
const on_sort = (item: any) => {
    form.status_list = item;
};
const add = () => {
    form.status_list.push({
        id: get_math(),
        title: '',
        status: '',
        img: [],
        icon: '',
        link: {},
    });
};
</script>
<style lang="scss" scoped>
.content {
    width: 100%;
}
.tips {
    color: #999;
}
.order-upload {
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
.view-all-card {
    background: #fff;
    padding: 2.7rem 2rem 2.7rem 1.6rem;
    border-radius: 4px;
}
</style>
