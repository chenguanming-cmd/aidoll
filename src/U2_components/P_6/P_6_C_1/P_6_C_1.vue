<template>
  <div :style="layoutStyle">
    <P_6_C_2 :name="props.characterData.name" />
    <P_6_C_3 :level="props.characterData.level" />
  </div>
</template>
<script lang="ts" setup>
import P_6_C_2 from '../P_6_C_2/P_6_C_2.vue';
import P_6_C_3 from '../P_6_C_3/P_6_C_3.vue';
import { useControl } from './P_6_C_1_control';
import { useUI } from './P_6_C_1_inside_UI';
import type { IProps } from './P_6_C_1_inside_Obj';
const props = defineProps<IProps>();
// UI：取消位移逻辑，固定在 (0,0)，忽略 topPosition / transitionMs
const { layoutStyle } = useUI(props);
// 占位控制逻辑（当前无副作用）
useControl(props);
</script>
