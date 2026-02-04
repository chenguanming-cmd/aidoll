<template>
  <Progress
    :style="layoutStyle"
    :percentage="progress"
    :stroke-width="3"
    :text-inside="false"
    :show-text="false"
    color="rgba(67,67,67,1)"
  />
</template>

<script lang="ts" setup>
import { IProps } from './P_3_C_20_inside_Obj';
import { useControl } from './P_3_C_20_control';
import { layoutStyle } from './P_3_C_20_inside_UI';
import Progress from './P_3_C_20_U7_utils';

const props = defineProps<IProps>();

const { progress } = useControl(props);
</script>
