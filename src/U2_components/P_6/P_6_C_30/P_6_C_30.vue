<template>
  <button
    :style="containerStyle"
    :disabled="props.disabled"
    @click="handleClick"
    class="p6c30-btn"
    :class="{ 'neon-active': props.rolling }"
  >
    <span class="roller-viewport">
      <span class="roller-line" :class="{ rolling: props.rolling }">
        {{ props.rolling && props.displayText ? props.displayText : props.text }}
      </span>
    </span>
  </button>
</template>
<script lang="ts" setup>
import { IProps as IBase, IEmits } from './P_6_C_30_inside_Obj';
import { useComponentStyles } from './P_6_C_30_inside_UI';
import { useControl } from './P_6_C_30_control';
type IProps = IBase & {
  rolling?: boolean;
  displayText?: string;
};
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { containerStyle } = useComponentStyles(props);
const { handleClick } = useControl(props as any, emit);
</script>
<style scoped>
.p6c30-btn { 
  position: relative; 
}
.p6c30-btn.neon-active {
  animation: neon-pulse 0.2s ease-in-out infinite alternate;
}
/* 定义动画关键帧 */
@keyframes neon-pulse {
  /* 动画起始状态 (暗) */
  /* 这个值应该和你 useComponentStyles.ts 中的基础值保持一致 */
  from {
    box-shadow: 
      0 0 4px rgba(255, 182, 226, 0.3),
      0 0 8px rgba(255, 182, 226, 0.2),
      0 0 15px rgba(255, 182, 226, 0.1),
      0 0 25px rgba(255, 182, 226, 0.0);
  }
  /* 动画结束状态 (亮) */
  to {
    box-shadow: 
      0 0 6px rgba(255, 182, 226, 1.0),
      0 0 12px rgba(255, 182, 226, 0.8),
      0 0 20px rgba(255, 182, 226, 0.6),
      0 0 35px rgba(255, 182, 226, 0.4);
  }
}
/* --- 动画逻辑 结束 --- */
.roller-viewport {
  display: inline-block; overflow: hidden; max-width: 380px; vertical-align: middle;
}
.roller-line {
  display: inline-block; white-space: nowrap;
  transform: translateY(0); transition: transform 120ms ease;
}
.roller-line.rolling { transform: translateY(-1px); }
</style>