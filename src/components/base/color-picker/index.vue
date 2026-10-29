<template>
    <div class="flex-row align-c gap-12">
        <el-color-picker v-model="color" clearable :predefine="predefine_colors" @change="blur" />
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

const color = defineModel({ type: String });
/** 清空时 Element Plus 会给 null，统一成空字符串，表示用户已清除 */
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
