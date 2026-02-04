import { IProps } from './P_18_C_5_inside_Obj';



export function useControl(props: IProps, emit: (event: 'update:value', ...args: any[]) => void) {

  const handleInput = (event: Event) => {

    const target = event.target as HTMLTextAreaElement;

    emit('update:value', target.value);

  };



  return {

    handleInput,

  };

}