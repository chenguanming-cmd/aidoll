<template>
  <span :style="componentStyle">{{ formattedDate }}</span>
</template>
<script lang="ts" setup>
import { IProps } from './P_13_C_4_inside_Obj';
import { useComponentStyles } from './P_13_C_4_inside_UI';
import { useFormattedDate } from './P_13_C_4_inside_utils';
// FID_P13_C4_001: date
const props = defineProps<IProps>();
const { componentStyle } = useComponentStyles(props);
// FID_P13_C4_002: formattedDate
const { formattedDate } = useFormattedDate(props);
</script>