<template>
  <span :style="valueTextStyle">{{ props.value }}</span>
</template>
<script lang="ts" setup>
import { IProps } from './P_12_C_13_inside_Obj';
import { useComponentStyles } from './P_12_C_13_inside_UI';
const props = defineProps<IProps>();
const { valueTextStyle } = useComponentStyles(props);
</script>