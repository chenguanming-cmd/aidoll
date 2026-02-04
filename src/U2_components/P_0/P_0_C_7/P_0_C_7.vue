<template>
  <button :style="buttonStyle" :disabled="isButtonDisabled" @click="handleClick">
    {{ buttonText }}
  </button>
</template>

<script lang="ts" setup>
import { IProps, IEmits } from './P_0_C_7_inside_Obj';
import { useControl } from './P_0_C_7_control';
import { useComponentStyles } from './P_0_C_7_inside_UI';

const props = withDefaults(defineProps<IProps>(), {
  disabled: true,
  loading: false,
});

const emit = defineEmits<IEmits>();
const { handleClick, buttonText, isButtonDisabled } = useControl(props, emit);
const { buttonStyle } = useComponentStyles(isButtonDisabled);
</script>
