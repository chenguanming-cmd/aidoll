// [Fix] 使用 import type
import type { IProps } from './P_9_C_3_inside_Obj';

// [Fix] 移除了 useUserCollectionService 引用
export function useControl(props: IProps, emit: (event: 'click') => void) {
  
  const handleClick = () => {
    emit('click');
    // [Fix] 移除了 callService()。业务逻辑现在由 P_9 (Page) -> S_9_1 (Store) 处理。
  };

  return {
    handleClick,
  };
}