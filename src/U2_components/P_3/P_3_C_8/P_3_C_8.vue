<template>
  <div
    v-if="props.visible"
    :style="layoutStyle"
  >
    <P_3_C_9 :src="props.dialogue.imageUrl" />
    <P_3_C_10 :name="props.dialogue.name" />
    <P_3_C_11 :text="props.dialogue.text" />
  </div>
</template>

<script lang="ts" setup>
// import Card from './P_3_C_8_U7_utils'; // No longer needed
import { IProps } from './P_3_C_8_inside_Obj';
import { layoutStyle } from './P_3_C_8_inside_UI';
import P_3_C_9 from '../P_3_C_9/P_3_C_9.vue';
import P_3_C_10 from '../P_3_C_10/P_3_C_10.vue';
import P_3_C_11 from '../P_3_C_11/P_3_C_11.vue';

const props = defineProps<IProps>();
</script>
