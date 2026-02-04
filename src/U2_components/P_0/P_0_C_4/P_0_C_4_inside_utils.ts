import { watch, onUnmounted } from 'vue';

import { IProps, IEmits } from './P_0_C_4_inside_Obj';

import { IState } from './P_0_C_4_inside_State';



export function useCountdown(props: IProps, emit: IEmits, state: IState) {

  let timer: ReturnType<typeof setInterval> | null = null;



  const stopCountdown = () => {

    if (timer) {

      clearInterval(timer);

      timer = null;

      state.isCountingDown = false;

      emit('countdown-end');

    }

  };



  watch(

    () => props.countdown,

    (newCountdown) => {

      stopCountdown(); 

      if (newCountdown > 0) {

        state.isCountingDown = true;

        state.currentSeconds = newCountdown;

        timer = setInterval(() => {

          state.currentSeconds -= 1;

          if (state.currentSeconds <= 0) {

            stopCountdown();

          }

        }, 1000);

      }

    },

    { immediate: true }

  );



  onUnmounted(() => {

    stopCountdown();

  });

}