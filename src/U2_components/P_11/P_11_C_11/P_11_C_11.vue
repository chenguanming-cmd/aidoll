<template>
  <component :is="tag" :style="[componentStyle, textStyle]" :class="textClasses">
    {{ props.name }}
  </component>
</template>

<script lang="ts" setup>
import { IProps } from './P_11_C_11_inside_Obj';
import { useControl } from './P_11_C_11_control';
import { useComponentStyles } from './P_11_C_11_inside_UI';
import { useText } from './P_11_C_11_inside_utils';

const props = withDefaults(defineProps<IProps>(), {
  name: 'CharacterName',
});

useControl(props);
const { componentStyle } = useComponentStyles(props);
const { tag, textStyle, textClasses } = useText(props);
</script>
