<template>
  <div :style="layoutStyle">
    <span class="typewriter-box">
      <div>
        {{ props.text }}
      </div>
    </span>
  </div>
</template>

<script setup lang="ts">
import { IProps } from './P_3_C_7_inside_Obj';
import { layoutStyle } from './P_3_C_7_inside_UI';

const props = defineProps<IProps>();
</script>

<style scoped>
/* 保留了外层容器的布局样式 */
.typewriter-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}
</style>
