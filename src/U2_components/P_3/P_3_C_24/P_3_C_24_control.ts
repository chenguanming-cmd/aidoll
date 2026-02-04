import { computed } from 'vue';
import { IProps, IEmits } from './P_3_C_24_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const text = computed(() => props.text);

  const handleSelect = () => {
    emit('select', props.optionId);
  };

  return {
    text,
    handleSelect,
  };
}