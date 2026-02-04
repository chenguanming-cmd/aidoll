<template>
  <div :style="layoutStyle" class="name-badge" :key="animKey" aria-label="name badge">
    <span
      v-for="(ch, i) in chars"
      :key="i"
      class="char"
      :style="{ '--i': i }"
    >
      {{ ch }}
    </span>
  </div>
</template>
<script lang="ts" setup>
import { useControl } from './P_6_C_2_control';
import { useUI } from './P_6_C_2_inside_UI';
import type { IProps } from './P_6_C_2_inside_Obj';
const props = defineProps<IProps>();
const { name, chars, animKey } = useControl(props);
const { layoutStyle } = useUI();
</script>
<style scoped>
.char {
  display: inline-block;
  /* 级联延迟，逐字入场 */
  animation: riseIn 420ms cubic-bezier(.2,.9,.2,1) both;
  animation-delay: calc(var(--i) * 50ms);
  will-change: transform, opacity;
  /* 白色霓虹光效（纯静态，无动画） */
  text-shadow:
    0 0 6px  rgba(255,255,255,0.95),
    0 0 16px rgba(255,255,255,0.70),
    0 0 28px rgba(255,255,255,0.55),
    0 0 44px rgba(255,255,255,0.40),
    0 0 60px rgba(255,255,255,0.30);
}
@keyframes riseIn {
  from { transform: translateY(12px) scale(.98); opacity: 0; filter: blur(1px); }
  to   { transform: translateY(0)    scale(1);   opacity: 1; filter: blur(0); }
}
</style>
