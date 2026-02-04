import { IProps, IEmits } from './P_3_C_21_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleChoice = (optionId: string | number) => {
    emit('choice', optionId);
  };

  return {
    handleChoice,
  };
}