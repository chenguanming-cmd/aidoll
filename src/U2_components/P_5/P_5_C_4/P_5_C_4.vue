<template>
  <div
    v-if="props.visible"
    class="halo-container"
    :style="componentStyle"
    :class="{ 'is-active': props.active }"
  >
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_5_C_4_inside_Obj';
import { useControl } from './P_5_C_4_control';
import { useComponentStyles } from './P_5_C_4_inside_UI';
// 使用 withDefaults 来设置 props 的默认值，使组件更健壮
const props = withDefaults(defineProps<IProps>(), {
  active: true,
  visible: true,
});
useControl(props);
const { componentStyle } = useComponentStyles(props);
</script>
<style scoped>
/* 动画的 class 名称 'is-active' 与模板中的 :class 绑定保持一致 */
.halo-container.is-active {
  animation: halo-blink 2s infinite ease-in-out;
}
@keyframes halo-blink {
  0% {
    opacity: 0.8;
    box-shadow: 0px 0px 20px 0px rgba(210, 185, 150,0.5);
  }
  50% {
    opacity: 1;
    box-shadow: 0px 0px 30px 8px rgba(210, 185, 150, 0.5);
  }
  100% {
    opacity: 0.8;
    box-shadow: 0px 0px 20px 0px rgba(210, 185, 150, 0.5);
  }
}
</style>
