import { IProps } from './P_19_C_11_inside_Obj';

export function useControl(props: IProps, emit: (event: 'share') => void) {
  const handleClick = () => {
    emit('share');
  };
  return { handleClick };
}