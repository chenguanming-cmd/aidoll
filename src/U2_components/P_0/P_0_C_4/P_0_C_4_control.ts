import { computed } from 'vue';

import { IProps, IEmits } from './P_0_C_4_inside_Obj';

import { IState } from './P_0_C_4_inside_State';



export function useControl(props: IProps, state: IState, emit: IEmits) {

  const isButtonDisabled = computed(

    () => props.disabled || props.loading || state.isCountingDown

  );



  const buttonText = computed(() => {

    if (props.loading) {

      return 'Sending...';

    }

    if (state.isCountingDown) {

      return `${state.currentSeconds}s`;

    }

    return 'Send code';

  });



  const handleClick = (event: MouseEvent) => {

    if (isButtonDisabled.value) {

      return;

    }

    emit('click', event);

  };



  return {

    handleClick,

    buttonText,

    isButtonDisabled,

  };

}