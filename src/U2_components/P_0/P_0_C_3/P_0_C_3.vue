<template>
  <input
    :style="inputStyle"
    :class="inputClasses"
    :value="props.modelValue"
    :placeholder="props.placeholder"
    :disabled="props.disabled"
    type="tel"
    @input="handleInput"
  />
</template>

<script lang="ts" setup>
import { IProps, IEmits } from './P_0_C_3_inside_Obj';
import { useControl } from './P_0_C_3_control';
import { useComponentStyles, useInputClasses } from './P_0_C_3_inside_UI';

const props = withDefaults(defineProps<IProps>(), {
  placeholder: 'Please enter your mobile phone number',
  isError: false,
  disabled: false,
});

const emit = defineEmits<IEmits>();
const { handleInput } = useControl(emit);
const { inputStyle } = useComponentStyles(props);
const { inputClasses } = useInputClasses(props);
</script>
