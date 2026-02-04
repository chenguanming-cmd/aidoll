import { computed } from 'vue';
import { IProps, IEmits } from './P_0_C_7_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const isButtonDisabled = computed(() => props.disabled || props.loading);

  const buttonText = computed(() => {
    if (props.loading) {
      return 'Loading...';
    }
    return 'Start';
  });

  const handleClick = (event: MouseEvent) => {
    if (isButtonDisabled.value) {
      return;
    }

    // 阻止原生事件冒泡，防止父组件同时收到 emit 事件和原生 click 事件
    event.stopPropagation();

    emit('click', event);
  };

  return {
    handleClick,
    buttonText,
    isButtonDisabled,
  };
}