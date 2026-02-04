import { IProps } from './P_3_C_47_inside_Obj';

type EmitFunction = (event: 'optionSelected', payload: string) => void;

export function useControl(props: IProps, emit: EmitFunction) {
  const handleClick = () => {
    if (props.disabled) {
      return;
    }
    emit('optionSelected', props.optionData.id);
  };
  return {
    handleClick,
  };
}