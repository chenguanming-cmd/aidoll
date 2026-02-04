<template>
  <!-- 仅在有结果时显示 -->
  <div v-if="result" class="judge-wrap">
    <img :src="imgSrc" alt="judge" class="judge-img" />
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
type JudgeResult = 'perfect' | 'good' | 'miss' | null;
const props = defineProps<{
  /** 命中结果：'perfect' | 'good' | 'miss' | null */
  result: JudgeResult
}>();
/**
 * 资源路径：
 *  - Perfect: /static/ClickReveal/beat/01.png
 *  - Good:    /static/ClickReveal/beat/02.png
 *  - Miss:    /static/ClickReveal/beat/03.png
 *
 * 注意：请确保这些图片已放在构建可访问的 /static 目录下。
 * 若你的项目 public 根目录为 /public，则放在 /public/static/ClickReveal/beat 下即可。音波
 */
const imgSrc = computed(() => {
  if (props.result === 'perfect') return '/static/ClickReveal/beat/01.png';
  if (props.result === 'good')    return '/static/ClickReveal/beat/02.png';
  if (props.result === 'miss')    return '/static/ClickReveal/beat/03.png';
  return '';
});
</script>
<style scoped>
/* 位置大小（像素）：left: 322px; top: 637px; width: 117px; height: 117px; */
.judge-wrap {
  position: absolute;
  right: 30px;
  top: 637px;
  width: 117px;
  height: 117px;
  z-index: 9; /* 在按钮与音符之上、遮罩之下 */
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.judge-img {
  width: 157px;
  height: 157px;
  object-fit: contain;
  /* 小的入场淡入缩放动画更有打击感 */
  animation: pop-in 260ms ease-out;
  will-change: transform, opacity;
}
@keyframes pop-in {
  from { transform: scale(0.75); opacity: 0; }
  to   { transform: scale(1.0);  opacity: 1; }
}
</style>
