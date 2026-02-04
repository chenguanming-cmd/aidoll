import { IProps, IEmits } from './P_14_C_7_inside_Obj';
// 修正：向上三级 ../../../ 回到 src 目录
import { useMessageDetailsStore } from '../../../U4_stores/S_105/S_14_1';

export function useControl(props: IProps, emit: IEmits) {
  
  const store = useMessageDetailsStore();

  const handleClick = () => {
    emit('click', { destination: props.destination });
    
    // Store 交互: 触发跳转 (S_14_1 gotoLinkedPage)
    // FID_P14_C7_003
    store.gotoLinkedPage(props.destination);
  };

  return {
    handleClick,
  };
}