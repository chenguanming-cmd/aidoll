import { IProps } from './P_9_C_1_inside_Obj';

export function useControl(props: IProps, emit: (event: 'click') => void) {
  const handleClick = () => {
    emit('click');
    // Removed internal API call
  };

  return {
    handleClick,
  };
}