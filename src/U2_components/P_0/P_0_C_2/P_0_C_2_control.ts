// P_0_C_2_control.ts (保持不变，确认逻辑符合架构)
import { computed, ref } from 'vue';
import { IProps, IEmits } from './P_0_C_2_inside_Obj';
import { IState } from './P_0_C_2_inside_State';
import { validatePhoneNumber } from './P_0_C_2_inside_utils';

export function useControl(props: IProps, emit: IEmits, state: IState) {
  const localError = ref(''); // 本地校验错误

  const onInput = (value: string) => {
    if (localError.value) {
      localError.value = '';
    }
    emit('update:phoneNumber', value);
  };

  const onSendCodeClick = () => {
    const { isValid, message } = validatePhoneNumber(props.phoneNumber);
    state.isLocallyValid = isValid;
    if (isValid) {
      localError.value = '';
      // 触发事件给 Store
      emit('send-code', { phoneNumber: props.phoneNumber });
      // 触发60秒倒计时
      state.countdown = 60;
    } else {
      localError.value = message;
    }
  };

  return { onInput, onSendCodeClick, localError };
}