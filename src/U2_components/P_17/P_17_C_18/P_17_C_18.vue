<template>
  <div v-if="props.visible" :style="componentStyle.overlay">
    <div :style="componentStyle.container">
      <span :style="titleStyle">Comparison of VIP Benefits</span>
      <img :src="imagePath" alt="权益对比图片" :style="imageStyle" />
      <P_17_C_19 @click="handleConfirm" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_17_C_18_inside_Obj';
import { useControl } from './P_17_C_18_control';
import { useComponentStyles, useImageStyles, useTitleStyles } from './P_17_C_18_inside_UI';
import { imagePath } from './P_17_C_18_U6_assets';
import P_17_C_19 from '../P_17_C_19/P_17_C_19.vue';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleConfirm } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { imageStyle } = useImageStyles(props);
const { titleStyle } = useTitleStyles(props);
</script>