<template>
  <div class="player-container" :style="{ backgroundColor: uiStyles.containerBackgroundColor }">
    <div v-if="componentState.isLoading" class="loading-overlay">
      <p :style="{ color: uiStyles.loadingTextColor }">视频生成中...</p>
    </div>
    <div class="layers-wrapper">
      <!-- 背景层：模糊 + 覆盖 -->
      <P_20_C_4
        :visible="componentState.layers.P03.visible"
        :src="componentState.layers.P03.src"
        :style-object="{ /* 占位，不再依赖 class 动画 */ }"
        :has-blur="true"
      />
      <!-- 中间层 -->
      <P_20_C_3
        :visible="componentState.layers.P02.visible"
        :src="componentState.layers.P02.src"
        :style-object="{ }"
      />
      <!-- 前景层 -->
      <P_20_C_2
        :visible="componentState.layers.P01.visible"
        :src="componentState.layers.P01.src"
        :style-object="{ }"
      />
    </div>
    <button @click="handleStart" :disabled="componentState.isLoading || componentState.isPlaying">
      {{ componentState.isPlaying ? '播放中...' : '开始播放' }}
    </button>
  </div>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import P_20_C_2 from '../P_20_C_2/P_20_C_2.vue';
import P_20_C_3 from '../P_20_C_3/P_20_C_3.vue';
import P_20_C_4 from '../P_20_C_4/P_20_C_4.vue';
import { setupWatchers, startEngine, cleanup } from './P_20_C_1_control';
import { componentState } from './P_20_C_1_inside_State';
import { uiStyles } from './P_20_C_1_inside_UI';
onMounted(() => {
  setupWatchers();
});
const handleStart = () => {
  if (!componentState.isPlaying) startEngine();
};
onUnmounted(() => {
  cleanup();
});
</script>
<style>
@keyframes enter-parallax {
  from { opacity: 0; transform: translateY(-30px) scale(1.1); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes exit-fadeout {
  from { opacity: 1; }
  to { opacity: 0; transform: scale(0.95); }
}
@keyframes dynamic-subtle-move {
  0% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(2px, 3px) scale(1.01); }
  50% { transform: translate(-2px, -3px) scale(1); }
  75% { transform: translate(2px, -3px) scale(1.01); }
  100% { transform: translate(0, 0) scale(1); }
}
</style>
<style scoped>
.player-container {
  position: relative;
  width: 100%;
  height: 100%;
  margin: 20px auto;
  border: 2px solid #000;
  overflow: hidden;
  background: #000;
}
.layers-wrapper {
  position: absolute;
  inset: 0;
}
.loading-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
  font-size: 1.5em;
}
button {
  margin-top: 20px;
  padding: 0px 20px;
  font-size: 1em;  background: rgba(0,0,0,0.8);  color: aliceblue;
  cursor: pointer;
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
}
</style>
