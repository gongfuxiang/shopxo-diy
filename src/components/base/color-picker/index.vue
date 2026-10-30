<template>
    <div class="flex-row align-c gap-12">
        <!-- 空字符串绑给 el-color-picker 会显示成黑色，清空态用 null -->
        <el-color-picker v-model="picker_color" clearable :predefine="predefine_colors" @change="blur" />
        <icon name="reset" color="primary" size="16" :class="['c-pointer', { disable: color == defaultColor }]" @click="reset_event"></icon>
    </div>
</template>

<script setup lang="ts">
import { isEmpty } from 'lodash';
import { predefine_colors } from '@/utils/common';

interface Props {
    defaultColor?: string;
}
const props = withDefaults(defineProps<Props>(), {
    defaultColor: '',
});

/** 对外仍用字符串：'' 表示已清除 */
const color = defineModel({ type: String, default: '' });

const picker_color = computed<string | null>({
    get: () => {
        const v = color.value;
        return v == null || v === '' ? null : v;
    },
    set: (v) => {
        color.value = v == null || v === '' ? '' : v;
    },
});

watch(
    color,
    (value) => {
        if (value == null) {
            color.value = '';
        }
    },
    { flush: 'sync' }
);

const reset_event = () => {
    if (color.value == props.defaultColor) {
        return;
    } else {
        if (!isEmpty(props.defaultColor)) {
            color.value = props.defaultColor;
        } else {
            color.value = '';
        }
    }
    blur();
};

const emit = defineEmits(['operation_end']);
const blur = () => {
    emit('operation_end');
};
</script>
<style lang="scss" scoped>
.flex-row .disable {
    opacity: 0.5;
    cursor: not-allowed;
}
</style>
