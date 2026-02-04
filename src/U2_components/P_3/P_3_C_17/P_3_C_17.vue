<template>
  <div
    :style="layoutStyle"
    @click="cycleMode"
    class="autoplay-button"
    role="button"
    aria-label="Autoplay control"
  >
    <img
      :src="currentIcon"
      alt="Autoplay state icon"
      style="width: 100%; height: 100%; object-fit: contain;"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { IProps, IEmits } from './P_3_C_17_inside_Obj';
import { useControl } from './P_3_C_17_control';
import { layoutStyle } from './P_3_C_17_inside_UI';
import { autoplayIcons } from './P_3_C_17_inside_State';

// 定义组件的props和emits
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();

// 引入控制逻辑
const { cycleMode } = useControl(props, emit);

// 根据当前模式计算应显示的图标
const currentIcon = computed(() => autoplayIcons[props.mode]);
</script>

<style scoped>
.autoplay-button {
  cursor: pointer;
  /* 可以添加一些用户反馈效果，例如点击时的缩放 */
  transition: transform 0.1s ease;
}

.autoplay-button:active {
  transform: scale(0.95);
}
</style>
