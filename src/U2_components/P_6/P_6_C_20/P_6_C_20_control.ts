import { IProps, IEmits } from './P_6_C_20_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  /** ✅ 在“按下阶段”打一条日志，同时阻止按钮抢焦点（事件在 .vue 里已经 prevent+stop） */
  const handlePointerDown = (ev?: Event) => {
    console.log('[P_6_C_20] pointerdown (mousedown/touchstart) blocked to keep input focused', {
      disabled: !!props.disabled,
      currentText: props.currentText ?? '',
      eventType: ev?.type,
    });
  };

  /** ✅ 真正的点击发送 */
  const handleClick = (ev?: Event) => {
    console.log('[P_6_C_20] click fired', {
      disabled: !!props.disabled,
      currentText: props.currentText ?? '',
      eventType: ev?.type,
    });
    if (props.disabled) {
      console.log('[P_6_C_20] click ignored due to disabled');
      return;
    }
    console.log('[P_6_C_20] emitting "click" to parent');
    emit('click');
  };

  return { handleClick, handlePointerDown };
}
