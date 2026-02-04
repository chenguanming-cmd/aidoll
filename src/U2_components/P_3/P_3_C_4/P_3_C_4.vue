<template>
  <div
    v-if="props.visible"
    :style="layoutStyle"
  >
    <P_3_C_5 :src="props.dialogue.imageUrl" />
    <P_3_C_6 :name="props.dialogue.name" />
    <P_3_C_7 :text="props.dialogue.text" />
  </div>
</template>

<script lang="ts" setup>
// import Card from './P_3_C_4_U7_utils'; // No longer needed
import { IProps } from './P_3_C_4_inside_Obj';
import { layoutStyle } from './P_3_C_4_inside_UI';
import P_3_C_5 from '../P_3_C_5/P_3_C_5.vue';
import P_3_C_6 from '../P_3_C_6/P_3_C_6.vue';
import P_3_C_7 from '../P_3_C_7/P_3_C_7.vue';

const props = defineProps<IProps>();
</script>
