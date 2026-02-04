<template>
  <Card>
    <template #header>
      <P_3_C_19 :chapterName="props.chapterName" />
    </template>
    <P_3_C_20 :progress="props.progress" />
  </Card>
</template>

<script lang="ts" setup>
import { IProps } from './P_3_C_18_inside_Obj';
import Card from './P_3_C_18_U7_utils';
import P_3_C_19 from '../P_3_C_19/P_3_C_19.vue';
import P_3_C_20 from '../P_3_C_20/P_3_C_20.vue';

const props = defineProps<IProps>();
</script>
