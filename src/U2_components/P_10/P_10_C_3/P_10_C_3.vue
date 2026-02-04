<template>
  <div :style="componentStyle">
    {{ props.characterName }}
  </div>
</template>

<script lang="ts" setup>
import { IProps } from './P_10_C_3_inside_Obj';
import { useControl } from './P_10_C_3_control';
import { useComponentStyles } from './P_10_C_3_inside_UI';

const props = withDefaults(defineProps<IProps>(), {
  characterName: 'CharacterName',
});

const { componentStyle } = useComponentStyles(props);
useControl(props);
</script>
