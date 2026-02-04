<template>
  <div :style="containerStyle">
    <div :style="titleTextStyle">{{ titleContent }}</div>
    <div class="content-area">
      <slot></slot>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_19_C_5_inside_Obj';
import { useComponentStyles } from './P_19_C_5_inside_UI';
// 移除 useControl，因为不再需要内部处理逻辑
const props = defineProps<IProps>();
const { containerStyle, titleTextStyle, titleContent } = useComponentStyles(props);
</script>
<style scoped>
.content-area {
  display: flex;
  justify-content: center;
  gap: 30px;
  align-items: center;
  width: 100%;
}
</style>