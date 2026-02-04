<template>
  <div
    :style="componentStyle"
    :class="['text-button', { 'is-selected': props.isSelected, 'is-disabled': props.disabled }]"
    @click="handleClick"
  >
    <span :style="textStyle">{{ textContent }}</span>
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_99_C_3_inside_Obj';
import { useControl } from './P_99_C_3_control';
import { useComponentStyles, useTextStyles } from './P_99_C_3_inside_UI';
import { useState } from './P_99_C_3_inside_State';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { textContent } = useState();
const { componentStyle } = useComponentStyles();
const { textStyle } = useTextStyles(props); // Pass props
const { handleClick } = useControl(props, emit);
</script>
<style scoped>
.text-button {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.is-selected {
  /* Optional: Add styles for the selected state if needed beyond color */
}
.is-disabled {
  pointer-events: none;
  opacity: 0.5;
}
</style>