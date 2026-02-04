<template>
  <button :style="componentStyle" :disabled="isDisabled" @click="handleClick">
    <img :src="iconPath" alt="Copy Link" :style="iconStyle" />
    <span :style="textStyle">{{ buttonText }}</span>
  </button>
</template>
<script lang="ts" setup>
import { IProps } from './P_19_C_7_inside_Obj';
import { useControl } from './P_19_C_7_control';
import { useComponentStyles } from './P_19_C_7_inside_UI';
import { useButton } from './P_19_C_7_inside_utils';
import { iconPath } from './P_19_C_7_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits(['copy']); // Emits 'copy' as expected by the parent page
const { componentStyle, iconStyle, textStyle, originalText } = useComponentStyles(props);
const { isDisabled } = useButton(props);
const { handleClick, buttonText } = useControl(props, emit, originalText);
</script>