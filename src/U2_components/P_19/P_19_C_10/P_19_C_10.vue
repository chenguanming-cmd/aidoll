<template>
  <button :style="componentStyle" :disabled="isDisabled" @click="handleClick">
    <img :src="iconPath" alt="Twitter" :style="iconStyle" />
    <span :style="textStyle">{{ textContent }}</span>
  </button>
</template>
<script lang="ts" setup>
import { IProps } from './P_19_C_10_inside_Obj';
import { useControl } from './P_19_C_10_control';
import { useComponentStyles } from './P_19_C_10_inside_UI';
import { useButton } from './P_19_C_10_inside_utils';
import { iconPath } from './P_19_C_10_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits(['share']);
const { componentStyle, iconStyle, textStyle, textContent } = useComponentStyles(props);
const { isDisabled } = useButton(props);
const { handleClick } = useControl(props, emit);
</script>
