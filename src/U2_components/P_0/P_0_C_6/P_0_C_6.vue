<template>
  <input
    :style="inputStyle"
    :class="inputClasses"
    :value="props.modelValue"
    :placeholder="props.placeholder"
    :disabled="props.disabled"
    type="text"
    inputmode="numeric"
    pattern="[0-9]*"
    maxlength="6"
    @input="handleInput"
  />
</template>

<script lang="ts" setup>
import { IProps, IEmits } from './P_0_C_6_inside_Obj';
import { useControl } from './P_0_C_6_control';
import { useComponentStyles, useInputClasses } from './P_0_C_6_inside_UI';

const props = withDefaults(defineProps<IProps>(), {
  placeholder: 'Please enter the verification code',
  isError: false,
  disabled: false,
});

const emit = defineEmits<IEmits>();

const { handleInput } = useControl(emit);
const { inputStyle } = useComponentStyles(props);
const { inputClasses } = useInputClasses(props);
</script>
