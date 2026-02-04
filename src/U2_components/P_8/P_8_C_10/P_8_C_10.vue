<template>
  <button
    :style="componentStyle"
    :class="buttonClasses"
    :disabled="isDisabled"
    @click="handleClick"
  >
    <div class="button-content">
      <P_8_C_13 v-if="!props.icon" />
      <slot name="icon"></slot>
      <span class="button-text">
        <slot>{{ textContent }}</slot>
      </span>
    </div>
  </button>
</template>
<script lang="ts" setup>
import { IProps } from './P_8_C_10_inside_Obj';
import { useControl } from './P_8_C_10_control';
import { useComponentStyles } from './P_8_C_10_inside_UI';
import { useButton } from './P_8_C_10_inside_utils';
// FIX: Corrected component import path
import P_8_C_13 from '../P_8_C_13/P_8_C_13.vue';
const props = defineProps<IProps>();
const emit = defineEmits(['click']);
const { componentStyle, textContent } = useComponentStyles(props);
const { buttonClasses, isDisabled } = useButton(props);
const { handleClick } = useControl(props, emit);
</script>
<style scoped>
.button-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.button-text {
  flex-grow: 1;
  text-align: center;
}
button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
/* 确保禁用状态不会导致按钮消失 */
.is-disabled {
  opacity: 0.6;
  pointer-events: none;
}
</style>
