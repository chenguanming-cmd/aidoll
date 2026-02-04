<template>
  <input
    v-if="props.isEditing"
    type="text"
    :style="usernameBoxStyle"
    :value="props.value"
    :placeholder="placeholderText"
    @input="handleInput"
    @blur="handleBlur"
  />
  <div v-else :style="usernameBoxStyle">
    {{ props.value }}
  </div>
</template>

<script lang="ts" setup>
import { IProps } from './P_12_C_2_inside_Obj';
import { useControl } from './P_12_C_2_control';
import { useComponentStyles } from './P_12_C_2_inside_UI';
import { useUsernameDisplay } from './P_12_C_2_inside_utils';

const props = defineProps<IProps>();

const emit = defineEmits(['update:value', 'blur']);

const { handleInput, handleBlur } = useControl(props, emit);
const { usernameBoxStyle } = useComponentStyles(props);
const { placeholderText } = useUsernameDisplay(props);
</script>

