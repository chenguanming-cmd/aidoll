import { navigateToUserPage } from './P_13_C_2_U5_router';
// 修正：向上三级 ../../../ 回到根目录/src目录
import { useMessageStore } from '../../../U4_stores/S_105/S_13_1';
import { IProps, IEmits } from './P_13_C_2_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  
  const store = useMessageStore();

  const handleClick = () => {
    // 触发事件
    emit('select', props.messageData.id);
    
    // Store 交互：标记为已读
    store.openMessage(props.messageData.id);

    // 跳转逻辑
    navigateToUserPage();
  };

  return {
    handleClick,
  };
}
