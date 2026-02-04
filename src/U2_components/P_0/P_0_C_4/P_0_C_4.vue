<template>
  <button :style="buttonStyle" :disabled="isButtonDisabled" @click="handleClick">
    {{ buttonText }}
  </button>
</template>

<script lang="ts" setup>
import { IProps, IEmits } from './P_0_C_4_inside_Obj';
import { state } from './P_0_C_4_inside_State';
import { useCountdown } from './P_0_C_4_inside_utils';
import { useControl } from './P_0_C_4_control';
import { useComponentStyles } from './P_0_C_4_inside_UI';

const props = withDefaults(defineProps<IProps>(), {
  disabled: true,
  loading: false,
  countdown: 0,
});

const emit = defineEmits<IEmits>();
useCountdown(props, emit, state);
const { handleClick, buttonText, isButtonDisabled } = useControl(props, state, emit);
const { buttonStyle } = useComponentStyles(props, isButtonDisabled);
</script>
