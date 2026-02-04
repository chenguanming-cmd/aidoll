import { IProps, IEmits } from './P_12_C_9_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    if (props.itemData) {
      // 修改：抛出整个 itemData 对象，以便上层获取 src 等信息
      emit('select', props.itemData);
    }
  };

  return {
    handleClick,
  };
}