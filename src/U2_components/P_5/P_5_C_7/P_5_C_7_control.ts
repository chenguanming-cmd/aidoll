import { IProps } from './P_5_C_7_inside_Obj';

type Emits = {
  (e: 'load', event: Event): void;
  (e: 'error', event: Event): void;
};

export function useControl(props: IProps, emit: Emits) {
  const handleLoad = (event: Event) => {
    emit('load', event);
  };

  const handleError = (event: Event) => {
    emit('error', event);
  };

  return {
    handleLoad,
    handleError,
  };
}