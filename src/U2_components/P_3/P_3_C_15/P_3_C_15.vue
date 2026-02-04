<template>
  <Text :style="layoutStyle">
    {{ props.name }}
  </Text>
</template>

<script lang="ts" setup>
import Text from './P_3_C_15_U7_utils';
import { IProps } from './P_3_C_15_inside_Obj';
import { layoutStyle } from './P_3_C_15_inside_UI';

const props = defineProps<IProps>();
</script>
