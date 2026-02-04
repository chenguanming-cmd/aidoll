<template>
  <Card :style="layoutStyle" shadow="never">
    {{ props.text }}
  </Card>
</template>

<script lang="ts" setup>
import Card from './P_3_C_16_U7_utils';
import { IProps } from './P_3_C_16_inside_Obj';
import { layoutStyle } from './P_3_C_16_inside_UI';

const props = defineProps<IProps>();
</script>
