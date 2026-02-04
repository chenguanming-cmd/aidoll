<template>
  <Card v-if="props.visible" :style="layoutStyle" shadow="never">
    {{ props.text }}
  </Card>
</template>

<script lang="ts" setup>
import Card from './P_3_C_12_U7_utils';
import { IProps } from './P_3_C_12_inside_Obj';
import { layoutStyle } from './P_3_C_12_inside_UI';

const props = defineProps<IProps>();
</script>
