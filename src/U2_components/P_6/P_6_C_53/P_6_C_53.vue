<!-- /U2_components/P_6/P_6_C_53/P_6_C_53.vue -->
<template>
  <div v-if="props.visible" :style="containerStyle" class="neon-rectangle"></div>
</template>
<script lang="ts" setup>
import { IProps } from './P_6_C_53_inside_Obj';
import { useComponentStyles } from './P_6_C_53_inside_UI';
const props = withDefaults(defineProps<IProps>(), {
  visible: true,
  width: '365px',
  height: '53px',
  left: '15px',
  top: '50px',
  borderRadius: '50px',
});
const { containerStyle } = useComponentStyles(props);
</script>
<style scoped>
@keyframes rotate-glow {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}
.neon-rectangle {
  position: absolute;
  z-index: 5; /* 确保在按钮之上 */
  pointer-events: none; /* 允许点击穿透到下层按钮 */
  overflow: hidden;
  border-radius: inherit; /* 从 style 继承圆角 */
}
.neon-rectangle::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 200%;
  padding-bottom: 200%;
  z-index: -1;
  background: conic-gradient(
    from 0deg,
    transparent 0%,
    transparent 70%,
    #fff 95%,
    transparent 100%
  );
  animation: rotate-glow 3s linear infinite;
}
</style>
