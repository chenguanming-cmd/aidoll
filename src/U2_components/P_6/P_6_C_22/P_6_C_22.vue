<template>
  <div :style="containerStyle" @click="handleClick">
    <img
      class="icon"
      :src="iconPath"
      alt="随机按钮"
    />
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_6_C_22_inside_Obj';
import { useComponentStyles } from './P_6_C_22_inside_UI';
import { useControl } from './P_6_C_22_control';
import { useU6Assets } from './P_6_C_22_U6_assets';
// 关闭 attrs 透传，避免父组件误传的 src 等落到根节点导致冲突
defineOptions({ inheritAttrs: false });
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { containerStyle } = useComponentStyles(props);
const { handleClick } = useControl(props, emit);
const { iconPath } = useU6Assets();
</script>
<style scoped>
.icon {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
</style>
