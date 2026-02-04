<template>
  <div :style="containerStyle">
    <div :style="formItemStyle">
      <P_0_C_6
        :model-value="props.code"
        @update:model-value="onInput"
        :disabled="props.codeInputDisabled"
        :is-error="props.isError"
      />
      <P_0_C_7
        @click="onSubmitClick"
        :disabled="props.loginDisabled"
        :loading="props.loginLoading"
      />
    </div>
    <div v-if="props.isError" :style="errorMessageStyle">
      {{ props.errorMessage }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue';
import { IProps, IEmits } from './P_0_C_5_inside_Obj';
import { useControl } from './P_0_C_5_control';
import { useComponentStyles } from './P_0_C_5_inside_UI';
import P_0_C_6 from '../P_0_C_6/P_0_C_6.vue';
import P_0_C_7 from '../P_0_C_7/P_0_C_7.vue';

const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();

const { initAuth, onInput, onSubmitClick } = useControl(props, emit);
const { containerStyle, formItemStyle, errorMessageStyle } = useComponentStyles();

onMounted(() => {
  initAuth();
});
</script>