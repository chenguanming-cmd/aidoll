<template>
  <div id="P_21_E_10" class="game-element">{{ musicName }}</div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useGameStore } from '@/U4_stores/S_108';
const gameStore = useGameStore();
const { beatmap } = storeToRefs(gameStore);
// 从完整的 audioPath 中提取文件名作为音乐名称
const musicName = computed(() => {
    if (!beatmap.value?.audioPath) return 'Music Name';
    const parts = beatmap.value.audioPath.split('/');
    return parts[parts.length - 1].replace('.mp3', '') || 'Music Name';
});
</script>
<style scoped>
/* P_21_E_10: 音乐名称 */
#P_21_E_10 {
  left: 11px;
  top: 854px;
  width: 200px; /* 增加宽度以防文字换行 */
  height: 17px;
  line-height: 17px;
  color: rgba(188,188,188,1);
  font-size: 12px;
  text-align: left;
  z-index: 6;
}
</style>