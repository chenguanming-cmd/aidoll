<template>
  <component :is="tag" :style="[componentStyle, textStyle, !imageSrc && { backgroundColor: 'black' }]" :class="textClasses" @click="handleClick">
    <img
      v-if="imageSrc"
      :src="imageSrc"
      :alt="imageAlt"
      style="width: 100%; height: 100%; object-fit: contain;"
    />
  </component>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_7_C_11_inside_Obj';
import { useControl } from './P_7_C_11_control';
import { useComponentStyles } from './P_7_C_11_inside_UI';
import { useText, useImage } from './P_7_C_11_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(emit);
const { componentStyle } = useComponentStyles(props);
const { tag, textStyle, textClasses } = useText(props);
const { imageSrc, imageAlt } = useImage(props);
</script>