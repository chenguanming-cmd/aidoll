import { IProps, IEmits } from './P_99_C_16_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClose = () => {
    emit('update:visible', false);
    emit('close');
  };

  const handleAction = () => {
    // The payload could be more complex, but for now, we use the button text as the action type.
    emit('action', { type: props.buttonText });
    handleClose(); // Typically, an action button also closes the dialog.
  };

  return {
    handleAction,
    handleClose,
  };
}