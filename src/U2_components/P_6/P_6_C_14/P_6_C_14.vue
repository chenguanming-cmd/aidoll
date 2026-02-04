<template>
  <div :style="bubbleStyle" :class="{ 'p6-msg-enter': !!props.isNewest && !shouldPop }">
    <span v-if="contentType === 'text'">{{ content }}</span>
    <img
      v-else-if="contentType === 'image' || contentType === 'sticker' || contentType === 'emoji'"
      :src="content"
      alt="User message"
      :style="[imageStyle, contentType === 'emoji' ? { maxWidth: '25%' } : null]"
      :class="{ 'pop-in': shouldPop, 'p6-img-enter': shouldImgEnter }"
      draggable="false"
    />
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { useControl } from './P_6_C_14_control';
import { useUI } from './P_6_C_14_inside_UI';
import { IProps } from './P_6_C_14_inside_Obj';
const props = defineProps<IProps>();
const { contentType, content } = useControl(props, null);
// 读取缩放比例（像素宽 = 340 * scale）
const scale = computed(() => props.message.imageScale ?? 1);
const { bubbleStyle, imageStyle } = useUI(scale.value);
// 仅礼物图/贴纸播放入场动画（需要消息里带 animatePop: true）
const shouldPop = computed(
  () =>
    !!props.message.animatePop &&
    (props.message.contentType === 'image' || props.message.contentType === 'sticker')
);
const shouldImgEnter = computed(() => {
  if (!props.isNewest) return false;
  if (shouldPop.value) return false;
  return contentType.value === 'image' || contentType.value === 'sticker' || contentType.value === 'emoji';
});
</script>
<style scoped>
@keyframes p6-msg-enter {
  0% { transform: translateY(10px); opacity: 0; }
  100% { transform: translateY(0px); opacity: 1; }
}
.p6-msg-enter {
  animation: p6-msg-enter 260ms ease-out both;
  will-change: transform, opacity;
}
@keyframes p6-img-enter {
  0% { transform: scale(0.96); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
.p6-img-enter {
  animation: p6-img-enter 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
  transform-origin: center;
  will-change: transform, opacity;
}
/* 入场弹跳动画：与角色气泡礼物保持一致体验 */
@keyframes gift-pop-in {
  0%   { transform: scale(0.6) rotate(0deg);   opacity: 0; }
  30%  { transform: scale(1.18) rotate(2deg);  opacity: 1; }
  55%  { transform: scale(0.94) rotate(-1.6deg); }
  75%  { transform: scale(1.05) rotate(0.8deg); }
  100% { transform: scale(1) rotate(0deg); }
}
.pop-in {
  animation: gift-pop-in 480ms cubic-bezier(0.22, 1.56, 0.36, 1);
  transform-origin: center;
}
@media (prefers-reduced-motion: reduce) {
  .p6-msg-enter,
  .p6-img-enter,
  .pop-in {
    animation: none !important;
  }
}
</style>
