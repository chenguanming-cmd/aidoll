import { IProps, IAvatarItem } from './P_12_C_11_inside_Obj';

export function useControl(props: IProps, emit: (event: 'select' | 'purchase', payload: IAvatarItem) => void) {

  const handleClick = () => {
    // 修复：
    // 1. 无论是 select 还是 purchase，都抛出完整的 itemData 对象。
    // 这样 P_12 页面在处理购买时，能直接拿到 priceData，在处理选中时能直接拿到 src。
    if (props.itemData.isPurchased) {
      emit('select', props.itemData);
    } else {
      emit('purchase', props.itemData);
    }
  };

  return {
    handleClick,
  };
}