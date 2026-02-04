<template>
  <div :style="componentStyle">
    <video
      ref="videoElement"
      id="video-player"
      v-if="!state.hasError"
      :style="mediaStyle"
      :src="props.src"
      :poster="props.placeholderImage"
      autoplay
      muted
      loop
      playsinline
      @error="handleError"
    ></video>
    <img
      v-if="state.hasError && props.placeholderImage"
      :src="props.placeholderImage"
      :style="mediaStyle"
      alt="Video failed to load"
    />
  </div>
</template>
<script lang="ts" setup>
import { ref, getCurrentInstance } from 'vue';
import { IProps, IEmits } from './P_0_C_1_inside_Obj';
declare const uni: any;
import { state } from './P_0_C_1_inside_State';
import { useControl } from './P_0_C_1_control';
import { useComponentStyles } from './P_0_C_1_inside_UI';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleError } = useControl(props, emit, state);
const { componentStyle, mediaStyle } = useComponentStyles();
// --- Start of Correction ---
// 1. Create a ref to hold the video element from the template
const videoElement = ref<HTMLVideoElement | null>(null);
// 2. Expose the play and pause methods so the parent component can call them
const instance = getCurrentInstance();
defineExpose({
  play: () => {
    // 尝试使用原生 DOM 方法 (H5)
    if (videoElement.value && typeof videoElement.value.play === 'function') {
      videoElement.value.play();
    } else {
      // 回退到 uni-app 上下文方法
      const videoContext = uni.createVideoContext('video-player', instance);
      videoContext.play();
    }
  },
  pause: () => {
    if (videoElement.value && typeof videoElement.value.pause === 'function') {
      videoElement.value.pause();
    } else {
      const videoContext = uni.createVideoContext('video-player', instance);
      videoContext.pause();
    }
  },
});
// --- End of Correction ---
</script>