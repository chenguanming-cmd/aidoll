import { IProps } from './P_6_C_21_inside_Obj';

export function useButton(props: IProps) {
  // CL_9: Button - Logic for a standard clickable button.
  // This could include handling different button states like hover, active, or focus.
  const getButtonState = () => {
    return props.disabled ? 'disabled' : 'default';
  };

  return {
    getButtonState,
  };
}