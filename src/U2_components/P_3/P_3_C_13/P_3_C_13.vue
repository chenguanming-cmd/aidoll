<template>
  <div
    v-if="props.visible"
    :style="layoutStyle"
  >
    <P_3_C_14 :src="props.dialogue.imageUrl" />
    <P_3_C_15 :name="props.dialogue.name" />
    <P_3_C_16 :text="props.dialogue.text" />
  </div>
</template>

<script lang="ts" setup>
// import Card from './P_3_C_13_U7_utils'; // No longer needed
import { IProps } from './P_3_C_13_inside_Obj';
import { layoutStyle } from './P_3_C_13_inside_UI';
import P_3_C_14 from '../P_3_C_14/P_3_C_14.vue';
import P_3_C_15 from '../P_3_C_15/P_3_C_15.vue';
import P_3_C_16 from '../P_3_C_16/P_3_C_16.vue';

const props = defineProps<IProps>();
</script>
