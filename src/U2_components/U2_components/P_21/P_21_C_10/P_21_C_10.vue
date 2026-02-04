<template>
  <div
    v-show="noteState !== 'hit'"
    :id="id"
    class="note game-element"
    :class="{ 'missed': noteState === 'missed' }"
    :style="noteStyle"
  />
</template>
<script lang="ts" setup>
import type { IProps } from './P_21_C_10_inside_Obj';
defineProps<IProps>();
</script>
<style scoped>
.note {
  position: absolute;
  top: 10px;
  border-radius: 50%;
  background-color: rgba(251, 95, 202, 1);
  box-shadow: 0 0 20px rgba(251, 95, 202, 1);
  will-change: transform, width, height, opacity;
  transition:
    width 0.1s linear,
    height 0.1s linear,
    opacity 0.06s linear,
    background-color 0.2s ease-out,
    box-shadow 0.2s ease-out;
}
/* 未命中时灰掉 */
.note.missed {
  background-color: rgba(140, 140, 140, 1);
  box-shadow: none;
}
</style>
