<template>
  <div :style="containerStyle">
    <input
      ref="inputEl"
      :value="innerValue"
      :placeholder="props.placeholder || 'Chat enter here'"
      :disabled="props.disabled"
      :style="inputStyle"
      autocomplete="off"
      autocorrect="off"
      autocapitalize="off"
      spellcheck="false"
      enterkeyhint="send"             
      @input="handleInput"
      @change="handleChange"
      @compositionstart="handleCompositionStart"
      @compositionend="handleCompositionEnd"
      @keydown.enter.prevent="handleEnterDown" 
      @keyup.enter.prevent="handleEnterUp"     
    />
  </div>
</template>
<script lang="ts" setup>
import { computed, ref, onMounted, watch } from 'vue';
import { IProps, IEmits } from './P_6_C_19_inside_Obj';
import { useComponentStyles } from './P_6_C_19_inside_UI';
import { useControl } from './P_6_C_19_control';
const props = withDefaults(defineProps<IProps>(), { modelValue: '' });
const emit = defineEmits<IEmits>();
const { containerStyle, inputStyle } = useComponentStyles(props);
const innerValue = computed(() => props.modelValue ?? '');
const inputEl = ref<HTMLInputElement | null>(null);
const {
  handleInput,
  handleChange,
  handleCompositionStart,
  handleCompositionEnd,
  handleEnterDown,
  handleEnterUp,
} = useControl(props, emit, inputEl);
const focus = () => inputEl.value?.focus();
defineExpose({ focus });
onMounted(() => {
  console.log('[P_6_C_19] mounted, initial modelValue =', JSON.stringify(props.modelValue));
  console.log('[P_6_C_19] inputEl exists =', !!inputEl.value);
});
watch(() => props.modelValue, (nv, ov) => {
  console.log('[P_6_C_19] props.modelValue changed:', JSON.stringify(ov), '->', JSON.stringify(nv));
});
</script>
