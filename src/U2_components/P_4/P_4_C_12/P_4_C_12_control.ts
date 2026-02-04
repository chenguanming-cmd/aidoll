import { IProps, Emits } from './P_4_C_12_inside_Obj';

// [Refactor] 移除 navigateToUserPage 引用，跳转逻辑上移至 Store
export function useControl(props: IProps, emit: Emits) {
  const handleClick = (event: MouseEvent) => {
    if (props.disabled) return;
    
    // [FID_P4_C12_002] 触发点
    // 组件只负责通知父组件“我被点了”，具体去哪里由父组件(连接Store)决定
    emit('click', event);
  };

  return {
    handleClick,
  };
}