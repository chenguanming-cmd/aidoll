import { IProps } from './P_9_C_10_inside_Obj';



type Emit = {

  (e: 'load', event: Event): void;

  (e: 'error', event: Event): void;

  (e: 'switch', index: number): void;

  (e: 'close'): void;

};



export function useControl(props: IProps, emit: Emit) {

  const handleLoad = (event: Event) => {

    emit('load', event);

  };



  const handleError = (event: Event) => {

    emit('error', event);

  };



  const handleSwitch = (index: number) => {

    emit('switch', index);

  };



  const handleClose = () => {

    emit('close');

  };



  return {

    handleLoad,

    handleError,

    handleSwitch,

    handleClose,

  };

}