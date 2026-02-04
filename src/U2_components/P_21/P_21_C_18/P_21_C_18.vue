<template>
  <!-- 一块 198×198 的局部画布（在拍击按钮下方一层） -->
  <canvas
    ref="canvasRef"
    id="P_21_E_18"
    class="game-element"
    :style="{ zIndex: String(zIndex) }"
  ></canvas>
</template>
<script lang="ts" setup>
import { useControl } from './P_21_C_18_control';
import type { IProps } from './P_21_C_18_inside_Obj';
const props = withDefaults(defineProps<IProps>(), {
  anchorElId: 'P_21_E_5',   // 预留，不依赖定位（本组件固定框）
  zIndex: 8,                // 比按钮（9）低一层
});
const { canvasRef } = useControl(props);
</script>
<style scoped>
#P_21_E_18 {
  position: absolute;
  /* ✅ 固定位置与尺寸（你要求的范围） */
  left: 242px;
  top: 709px;
  width: 198px;
  height: 198px;
  pointer-events: none;
  background: transparent;
}
</style>
