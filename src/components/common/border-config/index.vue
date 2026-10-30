<template>
    <el-form-item :label="switch_label">
        <div class="flex-col w gap-12">
            <el-switch v-model="border_show" active-value="1" inactive-value="0" @change="operation_end" />
            <template v-if="border_show == '1'">
                <el-form-item v-if="typeList.includes('color')" label="颜色" :label-width="36" class="mb-0 w form-item-child-label">
                    <color-picker v-model="border_color" :default-color="defaultColor" @operation_end="operation_end"></color-picker>
                </el-form-item>
                <el-form-item v-if="typeList.includes('style')" label="边框" :label-width="36" class="mb-0 w form-item-child-label">
                    <el-radio-group v-model="border_style" @change="operation_end">
                        <template v-if="type == 'frame'">
                            <el-radio value="dashed"><div class="border-style-item" style="border: 1px dashed #979797"></div></el-radio>
                            <el-radio value="solid"><div class="border-style-item" style="border: 1px solid #979797"></div></el-radio>
                            <el-radio value="dotted"><div class="border-style-item" style="border: 1px dotted #979797"></div></el-radio>
                        </template>
                        <template v-else>
                            <el-radio value="dashed"><icon name="line-point" class="re top-2" size="32"></icon></el-radio>
                            <el-radio value="solid"><icon name="line" class="re top-2" size="32"></icon></el-radio>
                            <el-radio value="dotted"><icon name="line-point" class="re top-2" size="32"></icon></el-radio>
                        </template>
                    </el-radio-group>
                </el-form-item>
                <el-form-item v-if="typeList.includes('size')" label="粗细" :label-width="36" class="mb-0 w form-item-child-label">
                    <padding v-if="type == 'frame'" :value="border_size" :max="thickness_max" @operation_end="operation_end"></padding>
                    <slider v-else v-model="border_line_size" :max="thickness_max" @operation_end="operation_end"></slider>
                </el-form-item>
                <slot></slot>
            </template>
        </div>
    </el-form-item>
</template>

<script setup lang="ts">
interface Props {
    defaultColor?: string;
    typeList?: string[]; // 默认显示3个，传递了之后按照传递的显示
    type?: string;
    /** 开关文案。不传时四边边框叫边框，单线叫边线 */
    label?: string;
    /** 粗细最大值。不传时四边边框 200，单线 100 */
    sizeMax?: number;
}
const props = withDefaults(defineProps<Props>(), {
    defaultColor: '',
    type: 'frame',
    typeList: () => ['color', 'style', 'size'],
    label: '',
    sizeMax: undefined,
});
const border_show = defineModel<string | number>('show', {
    default: '0',
});
watch(border_show, (val) => {
    if (typeof val === 'number') {
        border_show.value = String(val);
    }
}, { immediate: true });
const border_color = defineModel<string>('color', {
    default: '',
});
watch(
    border_color,
    (val) => {
        // 清除时 Element 可能给 null，统一成空串，避免被当成未传又回填默认色
        if (val == null) {
            border_color.value = '';
        }
    },
    { flush: 'sync' }
);
const border_style = defineModel('style', {
    type: String,
    default: 'solid',
});

const border_size = defineModel('size', {
    type: Object,
    default: {
        padding: 0,
        padding_top: 0,
        padding_bottom: 0,
        padding_left: 0,
        padding_right: 0,
    },
});

const border_line_size = defineModel('lineSize', {
    type: Number,
    default: 0,
});
const emit = defineEmits(['operation_end']);
const switch_label = computed(() => props.label || `边${props.type == 'frame' ? '框' : '线'}`);
const thickness_max = computed(() => (props.sizeMax == null ? (props.type == 'frame' ? 200 : 100) : props.sizeMax));
const operation_end = () => {
    emit('operation_end');
};
</script>

<style lang="scss" scoped>
.border-style-item {
    width: 3rem;
    height: 2rem;
}
</style>
