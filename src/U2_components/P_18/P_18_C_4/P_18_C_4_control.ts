import { IProps } from './P_18_C_4_inside_Obj';



export function useControl(props: IProps, emit: (event: 'update:value', ...args: any[]) => void) {

  const handleInput = (event: Event) => {

    const target = event.target as HTMLInputElement;

    emit('update:value', target.value);

  };



  return {

    handleInput,

  };

}