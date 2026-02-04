<template>
  <i :style="[elementStyle, iconStyle]" @click="handleClick">
    {{ props.title || 'StoryTitle' }}
  </i>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_7_C_12_inside_Obj';
import { useControl } from './P_7_C_12_control';
import { useElementStyles } from './P_7_C_12_inside_UI';
import { useIcon } from './P_7_C_12_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(emit);
const { elementStyle } = useElementStyles();
const { iconStyle } = useIcon(props);
</script>