<!-- U2_components/P_21/P_21_C_7/P_21_C_7.vue -->
<template>
  <div>
    <canvas ref="canvasRef" id="particleCanvas" class="game-element"></canvas>
    <img
      :src="buttonImageSrc"
      id="P_21_E_5"
      class="game-element"
      :class="{ 'is-active': isActive }"
      alt="Hit Button"
      draggable="false"
      @pointerdown.prevent.stop="handleAction"
      @pointerup="handleVisualRelease"
      @pointerleave="handleVisualRelease"
      @pointercancel="handleVisualRelease"
    />
  </div>
</template>
<script lang="ts" setup>
import { useControl } from './P_21_C_7_control';
import type { IEmits } from './P_21_C_7_inside_Obj';
const props = withDefaults(defineProps<{ isActive?: boolean }>(), { isActive: false });
const { isActive } = props;
const emit = defineEmits<IEmits>();
const {
  canvasRef,
  buttonImageSrc,
  handlePress,
  handleVisualRelease,
  handleAction
} = useControl(emit);
</script>
<style scoped>
#particleCanvas {
  left: 0; top: 0;
  width: 440px; height: 956px;
  z-index: 6;
  pointer-events: none;
}
#P_21_E_5 {
  left: 293px;
  top: 760px;
  width: 100px; height: 100px;
  z-index: 9;
  cursor: pointer;
  user-select: none;
  transition: transform 0.08s ease;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
#P_21_E_5.is-active {
  transform: scale(1.06);
}
</style>
