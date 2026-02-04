<template>
  <el-button
    :style="uiState.style"
    :disabled="!props.unlocked"
    v-bind="utilProps"
    @click="handleClick"
  >
    {{ uiState.textContent }}
  </el-button>
</template>
<script setup lang="ts">
import { ElButton } from 'element-plus';
import { useControl } from './P_1_C_23_control';
import { useStore } from './P_1_C_23_U4_store';
import { useUtil } from './P_1_C_23_U7_utils';
import type { UtilProps } from './P_1_C_23_U7_utils';
import { useUI } from './P_1_C_23_inside_UI';
// Using interface inheritance to combine props types
interface Props extends UtilProps {
  unlocked: boolean;
}
// Using withDefaults to set default values for props defined with types
const props = withDefaults(defineProps<Props>(), {
  unlocked: false,
});
const emit = defineEmits(['click']);
const { uiState } = useUI(props);
const { utilProps } = useUtil(props);
// FIX: The component itself doesn't use the store directly,
// but we get the store functions to pass them to the control hook.
const store = useStore();
const { handleClick } = useControl(props, emit, store);
</script>