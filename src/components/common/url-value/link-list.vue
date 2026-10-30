<template>
    <!-- 商城 -->
    <div class="container">
        <div class="flex-row jc-e mb-20 align-c">
            <div class="search">
                <el-input v-model="search_value" placeholder="请输入搜索内容" class="" @change="handle_search">
                    <template #suffix>
                        <icon name="search" size="16" color="9" class="c-pointer" @click="handle_search"></icon>
                    </template>
                </el-input>
            </div>
        </div>
        <div class="content">
            <el-scrollbar height="480px">
                <div class="flex-col gap-30">
                    <template v-if="new_base_data.length > 0">
                        <div v-for="item in new_base_data" :key="item.type">
                            <div class="fw-b mb-15">{{ item.name }}</div>
                            <div class="flex-row flex-wrap gap-15">
                                <div v-for="(child, index) in item.data" :key="index" class="item" :class="[menu_active == child.page ? 'active' : '', String(child.page || '').indexOf('goods-detail://') === 0 ? 'item-wide' : '']" @click="menu_link_event(child)">
                                    {{ child.name }}
                                </div>
                            </div>
                        </div>
                    </template>
                    <template v-else>
                        <no-data height="480px"></no-data>
                    </template>
                </div>
            </el-scrollbar>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { useRoute } from 'vue-router';
import { commonStore } from '@/store';
import { goods_detail_action_links } from '@/config/const/goods-detail-buy-nav';
const common_store = commonStore();
const route = useRoute();
const props = defineProps({
    // 类型
    type: {
        type: String,
        default: () => '',
    },
    // 重置
    reset: {
        type: Boolean,
        default: () => false,
    },
    loadStamp: {
        type: Number,
        default: 0,
    },
    /** 显式开启；商品详情 DIY 页也会自动展示收藏、客服、分享操作 */
    goodsDetailAction: {
        type: Boolean,
        default: false,
    },

});
const modelValue = defineModel({ type: Array, default: [] });
const search_value = ref('');
const base_data = ref<pageLinkList[]>([]);
const new_base_data = ref<pageLinkList[]>([]);
const menu_active = ref('');
/** 购买导航传参，或当前就是商品详情装修页 */
const enable_goods_detail_actions = computed(() => {
    if (props.goodsDetailAction) {
        return true;
    }
    if (route.meta?.pageType === 'goods-detail' || route.path === '/goods-detail') {
        return true;
    }
    try {
        return new URLSearchParams(window.location.search).get('page') === 'goods-detail';
    } catch {
        return false;
    }
});
const resetFields = () => {
    menu_active.value = '';
    search_value.value = '';
    // 过滤common_store.common.page_link_list中的type为shop的data的数据，只保留data数组
    base_data.value = common_store.common.page_link_list.filter((item: any) => {
        if (item.type == props.type && item.is_show == '1') {
            return item.data;
        }
    });
    if (base_data.value.length > 0) {
        new_base_data.value = with_goods_detail_actions(base_data.value[0].data || []);
    } else {
        new_base_data.value = with_goods_detail_actions([]);
    }
};
const with_goods_detail_actions = (groups: any[]) => {
    if (!enable_goods_detail_actions.value || props.type !== 'shop') {
        return groups;
    }
    const action = {
        name: '商品详情操作',
        type: 'goods-detail-action',
        data: goods_detail_action_links.map((item) => ({ name: item.name, page: item.page })),
    };
    const list = (Array.isArray(groups) ? groups : []).filter((item) => item?.type !== 'goods-detail-action' && item?.name !== '商品详情操作');
    const index = list.findIndex((item) => item?.name === '基础链接');
    if (index === -1) {
        return [...list, action];
    }
    list.splice(index + 1, 0, action);
    return list;
};
watch(
    () => props.loadStamp,
    (val, oldVal) => {
        if (!val || val === oldVal) return;
        resetFields();
    },
    { immediate: true },
);
watch(
    () => props.reset,
    () => {
        resetFields();
    },
);

const handle_search = () => {
    // 根据关键词过滤new_base_data数据,如果==父级 显示父级和父级下的所有子级数据，
    if (search_value.value) {
        new_base_data.value = filterData(search_value.value, with_goods_detail_actions(base_data.value[0].data || []));
    } else {
        new_base_data.value = with_goods_detail_actions(base_data.value[0].data || []);
    }
};
const filterData = (input: string, data: pageLinkList[]) => {
    let result = [];
    // 遍历数组
    for (let item of data) {
        // 检查当前项的name是否匹配
        if (item.name && item.name.includes(input)) {
            result.push(item);
        } else {
            if (item.data) {
                // 否则，‌检查当前项的data属性中的子项
                let subResult = item.data.filter((subItem) => subItem.name && subItem.name.includes(input));
                // 如果找到匹配的子项，‌将当前项（‌父级）‌添加到结果中
                if (subResult.length > 0) {
                    result.push({ ...item, data: subResult });
                }
            }
        }
    }

    return result;
};

const emit = defineEmits(['update:link']);
const menu_link_event = (item: any) => {
    if (item.page == menu_active.value) {
        menu_active.value = '';
        modelValue.value = [];
    } else {
        menu_active.value = item.page;
        modelValue.value = [item];
    }
};
</script>
<style lang="scss" scoped>
.container {
    search {
        width: 22.5rem;
    }
    .content {
        .item {
            width: 10.3rem;
            padding: 0 0.5rem;
            height: 3.6rem;
            line-height: 3.6rem;
            background-color: #f9f9f9;
            border-radius: 0.2rem;
            font-size: 1.2rem;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s linear;
            &:hover {
                background-color: #edf4ff;
                color: $cr-primary;
            }
            &.active {
                background: #edf4ff;
                color: $cr-primary;
            }
            &.item-wide {
                width: auto;
                padding: 0 1.2rem;
                white-space: nowrap;
            }
        }
    }
}
</style>
