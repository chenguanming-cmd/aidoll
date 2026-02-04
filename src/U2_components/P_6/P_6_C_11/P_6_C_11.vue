<template>
  <Transition name="float-up-scale" appear>
    <div v-if="isVisible" :style="textStyle" :key="displayValue">
      {{ displayValue }}
    </div>
  </Transition>
</template>
<script lang="ts" setup>
import { useControl } from './P_6_C_11_control';
import { useUI } from './P_6_C_11_inside_UI';
import { IProps } from './P_6_C_11_inside_Obj';
const props = defineProps<IProps>();
const emit = defineEmits([]);
const { textStyle } = useUI();
const { isVisible, displayValue } = useControl(props, emit);
</script>
<style scoped>
.float-up-scale-enter-active {
  animation: floatUpScale 380ms cubic-bezier(.2,.8,.2,1) both;
}
.float-up-scale-leave-active {
  transition: opacity 180ms ease;
}
.float-up-scale-leave-to {
  opacity: 0;
}
@keyframes floatUpScale {
  from {
    opacity: 0;
    transform: translateY(12px) scale(1);
    transform-origin: center bottom;
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(2);
    transform-origin: center bottom;
  }
}
</style>
