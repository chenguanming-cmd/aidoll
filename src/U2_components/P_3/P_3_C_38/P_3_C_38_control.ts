import { IProps } from './P_3_C_38_inside_Obj';

type EmitFunction = (event: 'optionSelected', payload: { optionId: string }) => void;

export function useControl(props: IProps, emit: EmitFunction) {
  
  // 这个函数现在接收从子组件（P_3_C_40）传来的ID
  const handleOptionSelected = (optionId: string) => {
    // 然后将它包装成约定的格式，再向上（页面）触发
    emit('optionSelected', { optionId });
  };

  return {
    handleOptionSelected,
  };
}