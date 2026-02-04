import { onMounted, watch } from 'vue';
import { IProps, IEmits } from './P_6_C_17_inside_Obj';
import { IState } from './P_6_C_17_inside_State';
import { useService } from './P_6_C_17_U10_service';

export function useControl(props: IProps, emit: IEmits, state: IState) {
  const { fetchRandomUserAction, sendUserMessage } = useService();

  const fetchAndSetText = async () => {
    const newText = await fetchRandomUserAction();
    state.buttonText = newText;
  };

  const handleClick = async () => {
    if (props.disabled) return; // 禁用时不响应

    // 1) 立刻请求禁用 + 标记已发送（父级可用这些事件更新 UI）
    emit('update-disabled', true);
    emit('update-sent', true);

    // 2) 发送消息（异步）
    await sendUserMessage(state.buttonText);
    emit('click', { text: state.buttonText });

    // 3) 本地兜底文案（父传入 sent 时会覆盖显示）
    state.buttonText = 'Sent☑️';

    // 4) 自动解锁（如需由父级控制，删掉这段 setTimeout 即可）
    window.setTimeout(() => {
      emit('update-disabled', false);
      // 如需同时撤销“已发送”标记，可放开下一行：
      // emit('update-sent', false);
    }, 1000);
  };

  onMounted(() => {
    fetchAndSetText();
  });

  watch(() => props.text, (newVal) => {
    if (newVal && newVal !== '.nan') {
      state.buttonText = newVal;
    }
  });

  return {
    handleClick,
    fetchAndSetText,
  };
}
