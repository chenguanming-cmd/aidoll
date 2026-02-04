<template>
  <div :style="cardStyle" @click="handleClick">
    <div v-if="props.filterType === 'Card'">
      <P_9_C_6 :image-url="props.itemData.cardImage" />
      <P_9_C_7 :name="props.itemData.name" />
    </div>
    <div v-else-if="props.filterType === 'Script'">
      <P_9_C_8 :image-url="props.itemData.scriptImage" />
      <P_9_C_9 :name="props.itemData.name" />
    </div>
    <div v-else-if="props.filterType === 'Video'">
      <P_9_C_10 :src="props.itemData.videoImage" />
      <P_9_C_11 :name="props.itemData.name" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import type { IProps } from './P_9_C_5_inside_Obj';
import { useControl } from './P_9_C_5_control';
import { useComponentStyles } from './P_9_C_5_inside_UI';
import P_9_C_6 from '../P_9_C_6/P_9_C_6.vue';
import P_9_C_7 from '../P_9_C_7/P_9_C_7.vue';
import P_9_C_8 from '../P_9_C_8/P_9_C_8.vue';
import P_9_C_9 from '../P_9_C_9/P_9_C_9.vue';
import P_9_C_10 from '../P_9_C_10/P_9_C_10.vue';
import P_9_C_11 from '../P_9_C_11/P_9_C_11.vue';
const props = defineProps<IProps>();
const emit = defineEmits(['itemClick']); // Ensure this matches control emission
const { cardStyle } = useComponentStyles(props);
const { handleClick } = useControl(props, emit);
</script>