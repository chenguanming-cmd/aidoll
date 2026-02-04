<template>
  <component :is="tag" :style="textStyle">
    {{ props.text }}
  </component>
</template>

<script lang="ts" setup>
// 说明：defineProps 为编译器宏，无需从 vue 显式导入
import { IProps, ITextProps } from './P_3_C_39_inside_Obj';
import { useText } from './P_3_C_39_inside_utils';
import { useTextStyles } from './P_3_C_39_inside_UI';

const props = defineProps<IProps>();

const textImplProps: ITextProps = {
  tag: 'div'
};

const { tag } = useText(textImplProps);
const { textStyle } = useTextStyles();

</script>
