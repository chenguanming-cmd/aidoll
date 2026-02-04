<template>
  <div :style="buttonStyle" @click="handleClick">
    {{ textContent }}
  </div>
</template>

<script lang="ts" setup>
import { useUI } from './P_3_C_35_inside_UI';
// 直接定义接口，避免导入混乱
interface IProps {
  disabled?: boolean;
}
const props = defineProps<IProps>();
const emit = defineEmits(['confirm']);

const { buttonStyle, textContent } = useUI(props);

const handleClick = () => {
    if (!props.disabled) {
        emit('confirm');
    }
};
</script>
