<template>
  <div class="media-container">
    <img
      v-for="image in images"
      :key="image.id"
      :src="image.src"
      :alt="props.alt"
      :class="{ visible: image.visible }"
      class="background-media"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import { IProps } from './P_3_C_25_inside_Obj';

const props = defineProps<IProps>();

// 使用两个图片对象来管理新旧图片的过渡
const images = ref([
  { id: 0, src: props.src, visible: true },
  { id: 1, src: '', visible: false },
]);

let activeImageIndex = 0;

// ✨ 关键：监听 src prop 的变化
watch(() => props.src, (newSrc, oldSrc) => {
  if (newSrc && newSrc !== oldSrc) {
    // 确定哪个图片元素是下一个要显示的
    const nextImageIndex = 1 - activeImageIndex;

    // 更新下一个图片元素的 src
    images.value[nextImageIndex].src = newSrc;
    
    // 延迟一帧以确保 src 已更新，然后开始过渡动画
    requestAnimationFrame(() => {
      // 显示新图片
      images.value[nextImageIndex].visible = true;
      // 隐藏旧图片
      images.value[activeImageIndex].visible = false;
      // 更新当前激活的图片索引
      activeImageIndex = nextImageIndex;
    });
  }
});
</script>

<style scoped>
.media-container {
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.background-media {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* ✨ 平滑过渡效果 */
  transition: opacity 0.75s ease-in-out;
  opacity: 0;
}

.background-media.visible {
  opacity: 1;
}
</style>