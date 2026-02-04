<template>
  <button :style="btnStyle" :disabled="props.disabled" @click="handleClick">
    <span>{{ props.sent ? 'Sent☑️' : state.buttonText }}</span>
  </button>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { useControl } from './P_6_C_17_control';
import { useUI } from './P_6_C_17_inside_UI';
import { IProps, IEmits } from './P_6_C_17_inside_Obj';
import { useState, IState } from './P_6_C_17_inside_State';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { layoutStyle } = useUI();
const state: IState = useState(props);
const { handleClick } = useControl(props, emit, state);
/** 合并禁用态样式（半透明 + 不可点） */
const btnStyle = computed(() => ({
  ...layoutStyle,
  opacity: props.disabled ? 0.6 : 1,
  pointerEvents: props.disabled ? 'none' : 'auto',
  cursor: props.disabled ? 'default' : 'pointer',
}));
</script>
