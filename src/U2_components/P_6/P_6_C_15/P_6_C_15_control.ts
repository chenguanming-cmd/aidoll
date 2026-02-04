import { computed } from 'vue';
import { IProps } from './P_6_C_15_inside_Obj';

export function useControl(props: IProps, emit: any) {
  const options = computed(() => props.options);

  const handleOptionClick = (optionText: string) => {
    console.log('[P_6_C_15] click option =', optionText, 'locked =', props.locked);
    if (props.locked) {
      console.warn('[P_6_C_15] blocked by locked state');
      return;
    }
    emit('select-option', optionText);
  };

  return { options, handleOptionClick };
}
