import { IProps } from './P_19_C_7_inside_Obj';

export function useControl(props: IProps, emit: (event: 'copy') => void) {
  const handleClick = () => {
    emit('copy');
  };
  return { handleClick };
}