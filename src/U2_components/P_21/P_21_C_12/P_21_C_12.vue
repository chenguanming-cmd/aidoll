<template>
  <div id="P_21_E_9_container" class="game-element">
    <div id="P_21_E_9" :style="{ width: `${progress * 100}%` }"></div>
  </div>
</template>
<script lang="ts" setup>
// `defineProps` import has been removed as it is a compiler macro.
import type { IProps } from './P_21_C_12_inside_Obj';
defineProps<IProps>();
</script>
<style scoped>
/* P_21_E_9: 音乐进度条 */
#P_21_E_9_container {
  left: 10px;
  top: 880px;
  width: 418px;
  height: 3px;
  background-color: rgba(0,0,0,0.5);
  z-index: 6;
}
#P_21_E_9 {
  width: 0%;
  height: 100%;
  background: linear-gradient(69.65deg, rgba(110,0,74,1) 17.22%,rgba(251,95,202,1) 99.54%);
  transition: width 0.1s linear;
}
</style>