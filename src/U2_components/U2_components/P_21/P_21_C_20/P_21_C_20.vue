<template>
  <div class="p21-c20-radial-rect game-element"></div>
</template>
<script lang="ts" setup>
// 这是一个纯粹的 UI 组件，不需要任何脚本逻辑。
</script>
<style scoped>
.p21-c20-radial-rect {
  left: -120px;
  top: 783px;
  width: 440px;
  height: 50px;
  /* ✅ 将 0.5% 0.5% 修改为 50% 50%，让渐变可见 */
  background: radial-gradient(50% 35% at 80% 50%, rgba(110, 0, 74, 0.5) 0%, rgba(0, 0, 0, 0) 100%);
  z-index: 5;
  pointer-events: none;
}
</style>