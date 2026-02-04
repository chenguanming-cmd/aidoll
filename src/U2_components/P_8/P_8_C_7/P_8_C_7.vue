<template>  <div :style="containerStyle" @click="handleClick">    <Space      :alignment="props.alignment"      :direction="props.direction"      :size="props.size"      :spacer="props.spacer"      :wrap="props.wrap"      :fill="props.fill"    >      <img :src="iconPath" :style="iconStyle" alt="好感度icon" />      <P_8_C_9 :value="props.affinityValue" />    </Space>  </div></template><script lang="ts" setup>
import Space from '../../library/Space.vue'; // Assuming a library component path
import P_8_C_9 from '../P_8_C_9/P_8_C_9.vue'; // Assuming child component path
import { IProps } from './P_8_C_7_inside_Obj';
import { useControl } from './P_8_C_7_control';
import { useComponentStyles } from './P_8_C_7_inside_UI';
import { iconPath } from './P_8_C_7_U6_assets';
const props = defineProps<IProps>();
const emit = defineEmits(['onClick']);
// 从 useControl 中解构出 handleClick，使其对模板可用
const { handleClick } = useControl(props, emit); 
const { containerStyle, iconStyle } = useComponentStyles(props);
</script>