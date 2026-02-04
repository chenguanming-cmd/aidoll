<template>
  <div :style="layoutStyle">
    {{ props.question }}  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_3_C_31_control';
import { IProps } from './P_3_C_31_inside_Obj';
import { useUI } from './P_3_C_31_inside_UI';
const props = defineProps<IProps>();
const { questionText } = useControl();
const { layoutStyle } = useUI();
</script>