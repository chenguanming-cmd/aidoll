<template>
  <div v-if="props.isSelected" :style="componentStyle">
    <img
      :src="gifPath"
      alt="金卡gif"
      style="width: 100%; height: 100%; object-fit: cover; filter: hue-rotate(50deg) brightness(1.2);"
    />
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_17_C_7_inside_Obj';
import { useControl } from './P_17_C_7_control';
import { useComponentStyles } from './P_17_C_7_inside_UI';
import { gifPath } from './P_17_C_7_U6_assets';
const props = defineProps<IProps>();
useControl(props);
const { componentStyle } = useComponentStyles(props);
</script>