<template>
  <div class="page-container" :style="pageStyle">
<!--    <h1 class="title">PMV 视频播放页 (P_20)</h1> -->
    <P_20_C_1 />
  </div>
</template>

<script setup lang="ts">
import { CSSProperties } from 'vue';
// 1. Import the responsive scaling utility
import { useViewportScaler } from '../U7_utils/Z_1';
import P_20_C_1 from '../U2_components/P_20/P_20_C_1/P_20_C_1.vue';

// 2. Set the design resolution (e.g., 390x844) and get the dynamic style
const { pageStyle } = useViewportScaler(390, 844);
</script>

<style scoped>
.page-container {
  /* Set the base size to match the scaler's design resolution */
  width: 390px;
  height: 844px;

  /* Use flexbox for easy content centering */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center; /* Center content vertically */
  padding: 20px;
  box-sizing: border-box;

  /* Visual styling */
  font-family: sans-serif;
  text-align: center;
  background: linear-gradient(180deg, #2a2a2a 0%, #121212 100%);
  color: white;
  overflow: hidden; /* Hide anything that might overflow during scaling */
}

.title {
  /* Ensure title doesn't take up too much space and has some margin */
  flex-shrink: 0;
  margin-bottom: 30px;
}
</style>