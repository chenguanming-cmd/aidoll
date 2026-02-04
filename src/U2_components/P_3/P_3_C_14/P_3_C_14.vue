<template>
  <Image
    :src="props.src"
    :alt="props.alt"
    :style="layoutStyle"
    fit="cover"
  />
</template>

<script lang="ts" setup>
import Image from './P_3_C_14_U7_utils';
import { IProps } from './P_3_C_14_inside_Obj';
import { layoutStyle } from './P_3_C_14_inside_UI';

const props = defineProps<IProps>();
</script>
