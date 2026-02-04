<template>
  <Text :style="layoutStyle">
    {{ props.name }}
  </Text>
</template>

<script lang="ts" setup>
import Text from './P_3_C_10_U7_utils';
import { IProps } from './P_3_C_10_inside_Obj';
import { layoutStyle } from './P_3_C_10_inside_UI';

const props = defineProps<IProps>();
</script>
